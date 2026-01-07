import { BaseEntity } from "./base-entity";

/**
 * Tipos de feedback posibles
 */
export type FeedbackType = 'Positivo' | 'Constructivo' | 'Negativo' | string;

/**
 * Estados posibles del accionable
 */
export type ActionableStatus = 'Pendiente' | 'En Progreso' | 'Completado' | 'Cancelado' | string;

/**
 * Responsable del plan de acción
 */
export type ActionResponsible = 'CL' | 'FP' | 'PO' | 'AC' | 'OTHER' | string;

/**
 * Seniority del team member
 */
export type Seniority = 'Junior' | 'Semi-Senior' | 'Senior' | 'Lead' | 'Architect' | string;

/**
 * Tipo de empresa
 */
export type CompanyType = 'BCP' | 'Proveedor' | string;

/**
 * Calificación general
 */
export type GeneralRating = 'Excelente' | 'Muy Bueno' | 'Bueno' | 'Regular' | 'Necesita Mejorar' | string;

/**
 * Nivel de desempeño
 */
export type PerformanceLevel = 'Supera Expectativas' | 'Cumple Expectativas' | 'Por Debajo de Expectativas' | string;

/**
 * Detalles del feedback estructurado (SBI - Situation, Behavior, Impact)
 */
export interface FeedbackDetails {
    situation: string;
    behavior: string;
    impact: string;
}

/**
 * Plan de acción asociado al feedback
 */
export interface ActionPlan {
    actionable: string;
    responsible: ActionResponsible;
    commitmentDate: Date | string;
    status: ActionableStatus;
    details: string;
}

/**
 * Entidad para gestionar evaluaciones y feedback de team members
 */
export class FeedbackEntity extends BaseEntity {
    number: number;
    registration: string;
    teamMember: string;
    company: CompanyType;
    seniority: Seniority;
    squad: string;
    productOwner: string;
    focalPoint: string;
    poclacDate: Date | string;
    feedbackProvider: string;
    
    // Calificación general
    generalRating: GeneralRating;
    
    // Desempeño
    performanceWhat: PerformanceLevel; // ¿Cumple con la entrega del backlog?
    performanceHow: PerformanceLevel; // ¿Vive los principios Samay?
    performanceAchievements: PerformanceLevel; // Logros y resultados
    performanceDetails: string;

    // Feedback
    feedbackType: FeedbackType;
    feedbackDetails: FeedbackDetails;
    
    // Expectativas
    userExpectations: string;
    
    // Plan de acción
    actionPlan: ActionPlan[];

    /**
     * Crea una nueva instancia a partir de un objeto de inicialización parcial.
     */
    constructor(init: Partial<FeedbackEntity> = {}) {
        super((init as any).id ?? (init as any)._id ?? undefined);
        
        this.number = init.number ?? 0;
        this.registration = init.registration ?? '';
        this.teamMember = init.teamMember ?? '';
        this.company = init.company ?? 'BCP';
        this.seniority = init.seniority ?? 'Junior';
        this.squad = init.squad ?? '';
        this.productOwner = init.productOwner ?? '';
        this.focalPoint = init.focalPoint ?? '';
        this.poclacDate = init.poclacDate ?? new Date();
        this.feedbackProvider = init.feedbackProvider ?? '';
        
        this.generalRating = init.generalRating ?? 'Bueno';
        
        this.performanceWhat = init.performanceWhat ?? 'Cumple Expectativas';
        this.performanceHow = init.performanceHow ?? 'Cumple Expectativas';
        this.performanceAchievements = init.performanceAchievements ?? '';
        this.performanceDetails = init.performanceDetails ?? '';

        this.feedbackType = init.feedbackType ?? 'Positivo';
        this.feedbackDetails = init.feedbackDetails ?? {
            situation: '',
            behavior: '',
            impact: '',
        };
        
        this.userExpectations = init.userExpectations ?? '';    
        this.actionPlan = init.actionPlan ?? [];
    }

}
