import { Migration } from '../context/db-context';
import { DBInitOptions, StoreConfig } from './inspect-db-structure';

/**
 * Genera una función de migración a partir de la configuración de stores.
 */
export function makeMigration(stores: DBInitOptions['stores']): Migration {
  function createIndexes(store: IDBObjectStore, indexes?: StoreConfig['indexes']) {
    if (!indexes) return;
    for (const idx of indexes) {
      if (!store.indexNames.contains(idx.name)) {
        store.createIndex(idx.name, idx.keyPath as any, idx.options ?? {});
      }
    }
  }

  return (db: IDBDatabase) => {
    for (const s of stores) {
      if (db.objectStoreNames.contains(s.name)) continue;
      const store = db.createObjectStore(s.name, { keyPath: s.keyPath, autoIncrement: !!s.autoIncrement });
      createIndexes(store, s.indexes);
    }
  };
}
