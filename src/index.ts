export { HttpMockRepository } from './indexeddb/repositories/http-mock-repository';
export { FeedbackRepository } from './indexeddb/repositories/feedback-repository';

export { HttpMockService } from './indexeddb/services/http-mock-service';
export { IHttpMockService } from './indexeddb/services/i-http-mock-service';

export { FeedbackService } from './indexeddb/services/feedback-service';
export { IFeedbackService } from './indexeddb/services/i-feedback-service';

export { BaseEntity } from './indexeddb/entities/base-entity';

export { HttpMockEntity } from './indexeddb/entities/http-mock-entity';
export { FeedbackEntity, FeedbackDetails, ActionPlan, FeedbackType, ActionableStatus, ActionResponsible, Seniority, CompanyType, GeneralRating, PerformanceLevel } from './indexeddb/entities/feedback-entity';

export { createIndexedDbServices, getIndexedDbConfig, createDefaultIndexedDb, openExistingIndexedDb, deleteDatabase } from './indexeddb/init/indexeddb-init';

export { databaseExists } from './indexeddb/utils/db-validation';
export { makeMigration } from './indexeddb/utils/migration-builder';
export { injectHttpMockManagerInline, injectHttpMockManagerFromUrl } from './indexeddb/utils/inject-http-mock-manager';
export { registerService } from './indexeddb/init/service-registry';

export { HTTP_MOCK_MANAGER_SCRIPT } from './indexeddb/utils/http-mock-manager-script';
export { FEEDBACK_DB_CONFIG } from './indexeddb/init/feedback-init-config';
export { HTTP_MOCK_DB_CONFIG } from './indexeddb/init/http-mock-init-config';
export { DUMMY_DB_CONFIG } from './indexeddb/init/dummy-init-config';

export { DbContext } from './indexeddb/context/db-context';