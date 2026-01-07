import { DbContext } from "../context/db-context";
import { FeedbackEntity } from "../entities/feedback-entity";
import BaseRepository from "./base-repository";
import { IRepository } from "./i-repository";
import { getDbConfig } from "../config";

export class FeedbackRepository extends BaseRepository<FeedbackEntity> implements IRepository<FeedbackEntity> {
    private storeCfg?: { name: string; keyPath?: string; indexes?: Array<{ name: string; keyPath: string | string[] }> };

    constructor(db: DbContext, storeName?: string, keyPath?: string) {

        const cfg = getDbConfig();
        const resolvedStore = storeName ?? cfg.stores[0]?.name;
        if (!resolvedStore) {
            throw new Error('FeedbackRepository: no storeName provided and no stores configured');
        }

        const found = cfg.stores.find(s => s.name === resolvedStore) ?? cfg.stores[0];

        const resolvedKeyPath = keyPath ?? found?.keyPath;
        if (!resolvedKeyPath) {
            throw new Error(`FeedbackRepository: keyPath not defined for store "${resolvedStore}". Provide keyPath or configure it in DBInitOptions.`);
        }

        super(db, resolvedStore, resolvedKeyPath);
        this.storeCfg = found;
    }

    private resolveIndexName(indexName?: string, expectedKeyPath?: string | string[]) {
        if (indexName) return indexName;

        const indexes = this.storeCfg?.indexes;
        if (!indexes || indexes.length === 0) {
            throw new Error(`FeedbackRepository: no index specified and no indexes configured for store "${this.storeName}"`);
        }

        if (expectedKeyPath !== undefined) {
            const normalize = (kp: any) => (Array.isArray(kp) ? kp : kp);
            const expectedJson = JSON.stringify(Array.isArray(expectedKeyPath) ? expectedKeyPath : expectedKeyPath);
            const match = indexes.find(i => {
                const actual = normalize(i.keyPath);
                return JSON.stringify(actual) === expectedJson;
            });
            if (match) return match.name;
        }
        // fallback to first configured index name
        return indexes[0].name;
    }

    /**
     * Busca feedback por matrícula del team member
     */
    async findByRegistration(registration: string, indexName?: string): Promise<FeedbackEntity[]> {
        const idx = this.resolveIndexName(indexName, 'registration');
        return await this.findByIndex(idx, registration);
    }


    /**
     * Busca feedback por squad
     */
    async findBySquad(squad: string, indexName?: string): Promise<FeedbackEntity[]> {
        const idx = this.resolveIndexName(indexName, 'squad');
        return await this.findByIndex(idx, squad);
    }

    /**
     * Busca feedback por Product Owner
     */
    async findByProductOwner(productOwner: string, indexName?: string): Promise<FeedbackEntity[]> {
        const idx = this.resolveIndexName(indexName, 'productOwner');
        return await this.findByIndex(idx, productOwner);
    }

    /**
     * Busca feedback por Focal Point
     */
    async findByFocalPoint(focalPoint: string, indexName?: string): Promise<FeedbackEntity[]> {
        const idx = this.resolveIndexName(indexName, 'focalPoint');
        return await this.findByIndex(idx, focalPoint);
    }

    /**
     * Busca feedback por empresa
     */
    async findByCompany(company: string, indexName?: string): Promise<FeedbackEntity[]> {
        const idx = this.resolveIndexName(indexName, 'company');
        return await this.findByIndex(idx, company);
    }

    /**
     * Busca feedback por seniority
     */
    async findBySeniority(seniority: string, indexName?: string): Promise<FeedbackEntity[]> {
        const idx = this.resolveIndexName(indexName, 'seniority');
        return await this.findByIndex(idx, seniority);
    }

    /**
     * Busca feedback por rango de fechas de POCLAC
     */
    async findByDateRange(startDate: Date, endDate: Date): Promise<FeedbackEntity[]> {
        const allFeedback = await this.findAll();
        return allFeedback.filter(feedback => {
            const poclacDate = new Date(feedback.poclacDate);
            return poclacDate >= startDate && poclacDate <= endDate;
        });
    }

    /**
     * Busca feedback con accionables que tengan un estado específico
     */
    async findByActionStatus(status: string): Promise<FeedbackEntity[]> {
        const allFeedback = await this.findAll();
        return allFeedback.filter(feedback =>
            feedback.actionPlan.some(action => action.status === status)
        );
    }


    /**
    * Buscar codigo del servicio por un índice configurable.
    * @param value valor o keyRange para la búsqueda (ej: serviceCode o IDBKeyRange)
    * @param indexName nombre del índice (opcional — se resuelve desde la configuración)
    * @param expectedKeyPath opcional: keyPath esperado para el índice (ej: 'serviceCode' o ['a','b'])
    */
    async findByIndex(
        value: IDBValidKey | IDBKeyRange,
        indexName?: string,
        expectedKeyPath?: string | string[]
    ): Promise<FeedbackEntity[]> {
        const idxName = this.resolveIndexName(indexName, expectedKeyPath);

        return this.dbContext.runTransaction<FeedbackEntity[]>(this.storeName, 'readonly', (store) => {
            if (!store.indexNames.contains(idxName)) {
                throw new Error(`Índice "${idxName}" no existe en el store "${this.storeName}"`);
            }

            const idx = store.index(idxName);

            if (expectedKeyPath !== undefined) {
                const actual = idx.keyPath;
                const normalize = (kp: any) => (Array.isArray(kp) ? kp : kp);
                const actualJson = JSON.stringify(normalize(actual));
                const expectedJson = JSON.stringify(Array.isArray(expectedKeyPath) ? expectedKeyPath : expectedKeyPath);
                if (actualJson !== expectedJson) {
                    throw new Error(
                        `KeyPath del índice "${idxName}" no coincide. Esperado: ${expectedJson}, actual: ${actualJson}`
                    );
                }
            }

            return idx.getAll(value as any);
        });
    }
}
