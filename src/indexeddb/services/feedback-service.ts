import { DbContext } from "../context/db-context";
import { FeedbackEntity } from "../entities/feedback-entity";
import { FeedbackRepository } from "../repositories/feedback-repository";
import { IFeedbackService } from "./i-feedback-service";
import { getDbConfig } from "../config";

export class FeedbackService implements IFeedbackService {
    private repos = new Map<string, FeedbackRepository>();
    private defaultStore: string;
    private dbContext: DbContext;

    constructor(dbContext: DbContext, storeName?: string, keyPath?: string) {
        this.dbContext = dbContext;
        const cfg = getDbConfig();

        if (storeName) {
            this.defaultStore = storeName;
            const storeCfg = cfg.stores.find(s => s.name === storeName);
            const kp = keyPath ?? storeCfg?.keyPath;
            this.repos.set(storeName, new FeedbackRepository(this.dbContext, storeName, kp));
        } else {
            this.defaultStore = cfg.stores[0].name;
            for (const s of cfg.stores) {
                const kp = s.keyPath;
                this.repos.set(s.name, new FeedbackRepository(dbContext, s.name, kp));
            }
        }
    }

    private getRepo(storeName?: string): FeedbackRepository {
        const name = storeName ?? this.defaultStore;
        const repo = this.repos.get(name);
        if (!repo) throw new Error(`FeedbackService: repository for store "${name}" is not registered`);
        return repo;
    }

    async createFeedback(data: Partial<FeedbackEntity>, storeName?: string): Promise<FeedbackEntity> {
        const repo = this.getRepo(storeName);
        const entity = { ...(data as Partial<FeedbackEntity>) } as FeedbackEntity;
        return await repo.create(entity);
    }

    async getFeedbackById(id: IDBValidKey, storeName?: string): Promise<FeedbackEntity | null> {
        return await this.getRepo(storeName).read(id);
    }

    async updateFeedback(entity: FeedbackEntity, storeName?: string): Promise<FeedbackEntity> {
        const repo = this.getRepo(storeName);
        entity.updateTimestamp();
        return await repo.update(entity);
    }

    async deleteFeedback(id: IDBValidKey, storeName?: string): Promise<void> {
        await this.getRepo(storeName).delete(id);
    }

    async getAllFeedbacks(storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findAll();
    }

    async findByRegistration(registration: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByRegistration(registration);
    }

    async findBySquad(squad: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findBySquad(squad);
    }

    async findByPO(po: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByProductOwner(po);
    }

    async findByFocalPoint(focalPoint: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByFocalPoint(focalPoint);
    }

    async findByCompany(company: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByCompany(company);
    }

    async findBySeniority(seniority: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findBySeniority(seniority);
    }

    async findByDateRange(startDate: Date, endDate: Date, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByDateRange(startDate, endDate);
    }

    async findByActionStatus(status: string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByActionStatus(status);
    }

    async findWithPendingActions(status:string, storeName?: string): Promise<FeedbackEntity[]> {
        return await this.getRepo(storeName).findByActionStatus(status);
    }
}
