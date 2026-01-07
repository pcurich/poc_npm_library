import { DBInitOptions, StoreConfig } from '../utils/inspect-db-structure';

export const DUMMY_STORE_CONFIG: StoreConfig = {
  name: 'dummies',
  keyPath: 'id',
  autoIncrement: true,
  indexes: [
    { name: 'idx_name', keyPath: 'name', options: { unique: false } },
    { name: 'idx_code', keyPath: 'code', options: { unique: true } },
    { name: 'idx_category', keyPath: 'category', options: { unique: false } },
    { name: 'idx_status', keyPath: 'status', options: { unique: false } }
  ]
};

export const DUMMY_DB_CONFIG: DBInitOptions = {
  dbName: 'DummyDB',
  version: 1,
  stores: [DUMMY_STORE_CONFIG]
};
