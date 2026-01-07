import { DBInitOptions, StoreConfig } from '../utils/inspect-db-structure';

export const FEEDBACK_STORE_CONFIG: StoreConfig = {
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
};

export const FEEDBACK_DB_CONFIG: DBInitOptions = {
  dbName: 'FeedbackDB',
  version: 1,
  stores: [FEEDBACK_STORE_CONFIG]
};
