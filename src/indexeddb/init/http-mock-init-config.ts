import { DBInitOptions, StoreConfig } from '../utils/inspect-db-structure';

export const HTTP_MOCK_STORE_CONFIG: StoreConfig = {
  name: 'httpMocks',
  keyPath: 'id',
  autoIncrement: true,
  indexes: [
    { name: 'by_url', keyPath: 'url', options: { unique: false } },
    { name: 'by_url_method', keyPath: ['url', 'method'], options: { unique: false } },
    { name: 'serviceCode', keyPath: 'serviceCode', options: { unique: false } }
  ]
};

export const HTTP_MOCK_DB_CONFIG: DBInitOptions = {
  dbName: 'httpMocksDB',
  version: 1,
  stores: [HTTP_MOCK_STORE_CONFIG]
};
