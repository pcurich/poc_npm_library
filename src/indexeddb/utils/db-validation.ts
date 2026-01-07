import { DBInitOptions } from './inspect-db-structure';

/**
 * Valida si existe una base de datos con el store especificado
 * @param config Configuración de la base de datos a validar
 * @returns true si existe la base de datos y el store[0], false en caso contrario
 */
export async function databaseExists(config: DBInitOptions): Promise<boolean> {
  try {
    // Verificar si la base de datos existe
    const databases = await indexedDB.databases();
    const dbExists = databases.some(db => db.name === config.dbName);
    
    if (!dbExists) {
      return Promise.resolve(false);
    }

    // Verificar si el store existe
    return new Promise<boolean>((resolve) => {
      const request = indexedDB.open(config.dbName);
      
      request.onsuccess = () => {
        const db = request.result;
        const storeName = config.stores[0]?.name;
        const storeExists = storeName ? db.objectStoreNames.contains(storeName) : false;
        db.close();
        resolve(storeExists);
      };
      
      request.onerror = () => {
        resolve(false);
      };
    });
  } catch {
    return Promise.resolve(false);
  }
}
