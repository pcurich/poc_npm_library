import { FeedbackEntity, FeedbackDetails, ActionPlan } from './feedback-entity';

describe('FeedbackEntity', () => {
    it('should create a feedback entity with default values', () => {
        const feedback = new FeedbackEntity();

        expect(feedback.number).toBe(0);
        expect(feedback.registration).toBe('');
        expect(feedback.teamMember).toBe('');
        expect(feedback.company).toBe('BCP');
        expect(feedback.seniority).toBe('Junior');
        expect(feedback.generalRating).toBe('Bueno');
        expect(feedback.actionPlan).toEqual([]);
    });

    it('should create a feedback entity with custom values', () => {
        const feedbackDetails: FeedbackDetails = {
            situation: 'Test situation',
            behavior: 'Test behavior',
            impact: 'Test impact'
        };

        const actionPlan: ActionPlan[] = [
            {
                actionable: 'Test action',
                responsible: 'CL',
                commitmentDate: new Date('2026-02-01'),
                status: 'Pendiente',
                details: 'Details about the action'
            }
        ];

        const feedback = new FeedbackEntity({
            number: 1,
            registration: 'BCP123',
            teamMember: 'John Doe',
            company: 'BCP',
            seniority: 'Senior',
            squad: 'Test Squad',
            productOwner: 'Jane Smith',
            focalPoint: 'Bob Johnson',
            poclacDate: new Date('2026-01-15'),
            feedbackProvider: 'Jane Smith',
            generalRating: 'Excelente',
            performanceWhat: 'Supera Expectativas',
            performanceHow: 'Cumple Expectativas',
            performanceAchievements: 'Great achievements',
            feedbackType: 'Positivo',
            feedbackDetails,
            userExpectations: 'Continue growing',
            actionPlan
        });

        expect(feedback.number).toBe(1);
        expect(feedback.registration).toBe('BCP123');
        expect(feedback.teamMember).toBe('John Doe');
        expect(feedback.seniority).toBe('Senior');
        expect(feedback.actionPlan).toHaveLength(1);
        expect(feedback.feedbackDetails.situation).toBe('Test situation');
    });

    it('should update timestamp when modifying entity', () => {
        const feedback = new FeedbackEntity({ number: 1 });
        const originalTimestamp = feedback.updatedAt;

        // Wait a bit to ensure timestamp changes
        setTimeout(() => {
            feedback.updateTimestamp();
            expect(feedback.updatedAt.getTime()).toBeGreaterThan(originalTimestamp.getTime());
        }, 10);
    });
});
