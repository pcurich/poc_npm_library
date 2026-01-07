import { FeedbackDetails, ActionPlan, FeedbackEntity } from '../indexeddb/entities/feedback-entity';
import { FeedbackService } from '../indexeddb/services/feedback-service';
import { createIndexedDbServices } from '../indexeddb/init/indexeddb-init';

/**
 * Ejemplo de uso del contexto de Feedback para gestionar evaluaciones de team members
 */

// 1. Configuración de la base de datos para feedback
const FEEDBACK_DB_CONFIG = {
    dbName: 'FeedbackDB',
    version: 1,
    stores: [
        {
            name: 'feedbacks',
            keyPath: 'id',
            autoIncrement: true,
            indexes: [
                { name: 'idx_registration', keyPath: 'registration', options: { unique: false } },
                { name: 'idx_squad', keyPath: 'squad', options: { unique: false } },
                { name: 'idx_productOwner', keyPath: 'productOwner', options: { unique: false } },
                { name: 'idx_focalPoint', keyPath: 'focalPoint', options: { unique: false } },
                { name: 'idx_company', keyPath: 'company', options: { unique: false } },
                { name: 'idx_seniority', keyPath: 'seniority', options: { unique: false } }
            ]
        }
    ]
};

// 2. Crear una instancia del servicio usando createIndexedDbServices
export async function createFeedbackService(): Promise<FeedbackService> {
    const { dbContext } = await createIndexedDbServices(FEEDBACK_DB_CONFIG);
    return new FeedbackService(dbContext, 'feedbacks', 'id');
}

// 3. Ejemplo de creación de feedback
export async function exampleCreateFeedback() {
    const service = await createFeedbackService();

    const feedbackDetails: FeedbackDetails = {
        situation: 'Durante el sprint 23, en la revisión de código del feature de pagos',
        behavior: 'El TM mostró proactividad al sugerir mejoras en la arquitectura y ayudó a otros miembros del equipo',
        impact: 'Se redujo el tiempo de revisión en un 30% y se mejoró la calidad del código entregado'
    };

    const actionPlan: ActionPlan[] = [
        {
            actionable: 'Liderar la próxima sesión de code review del squad',
            responsible: 'CL',
            commitmentDate: new Date('2026-02-01'),
            status: 'Pendiente',
            details: 'Preparar material y guías para la sesión'
        },
        {
            actionable: 'Completar curso de arquitectura de microservicios',
            responsible: 'FP',
            commitmentDate: new Date('2026-03-15'),
            status: 'En Progreso',
            details: 'Inscribirse y avanzar en el curso online'
        }
    ];

    const feedback = await service.createFeedback({
        number: 1,
        registration: 'BCP123456',
        teamMember: 'Juan Pérez',
        company: 'BCP',
        seniority: 'Semi-Senior',
        squad: 'Pagos Digital',
        productOwner: 'María González',
        focalPoint: 'Carlos Rodríguez',
        poclacDate: new Date('2026-01-15'),
        feedbackProvider: 'María González',
        generalRating: 'Muy Bueno',
        performanceWhat: 'Supera Expectativas',
        performanceHow: 'Cumple Expectativas',
        performanceAchievements: 'Implementó exitosamente 3 features críticos del backlog con alta calidad',
        feedbackType: 'Positivo',
        feedbackDetails,
        userExpectations: 'Continuar mejorando habilidades de liderazgo técnico',
        actionPlan
    } as Partial<FeedbackEntity>);

    console.log('Feedback creado:', feedback);
    return feedback;
}

// 4. Ejemplo de búsqueda por squad
export async function exampleFindBySquad() {
    const service = await createFeedbackService();
    const feedbacks = await service.findBySquad('Pagos Digital');
    console.log(`Feedbacks del squad "Pagos Digital":`, feedbacks);
    return feedbacks;
}

// 5. Ejemplo de búsqueda por rango de fechas
export async function exampleFindByDateRange() {
    const service = await createFeedbackService();
    const startDate = new Date('2026-01-01');
    const endDate = new Date('2026-01-31');
    const feedbacks = await service.findByDateRange(startDate, endDate);
    console.log(`Feedbacks entre ${startDate.toISOString()} y ${endDate.toISOString()}:`, feedbacks);
    return feedbacks;
}

// 6. Ejemplo de buscar feedback con accionables pendientes
export async function exampleFindPendingActions() {
    const service = await createFeedbackService();
    const feedbacks = await service.findByActionStatus('Pendiente');
    console.log('Feedbacks con accionables pendientes:', feedbacks);
    return feedbacks;
}



// 10. Ejemplo de búsqueda por múltiples criterios
export async function exampleMultipleCriteria() {
    const service = await createFeedbackService();
    
    // Buscar todos los feedback de BCP, seniority Senior, del Q1 2026
    const bcpFeedbacks = await service.findByCompany('BCP');
    const startDate = new Date('2026-01-01');
    const endDate = new Date('2026-03-31');
    
    const filtered = bcpFeedbacks.filter(f => 
        f.seniority === 'Senior' && 
        new Date(f.poclacDate) >= startDate && 
        new Date(f.poclacDate) <= endDate
    );
    
    console.log('Feedbacks de Senior BCP en Q1 2026:', filtered);
    return filtered; 
}
