import { setDbConfig } from '../config';
import { DbContext } from '../context/db-context';
import { DBInitOptions, inspectDbStructure } from '../utils/inspect-db-structure';
import { databaseExists } from '../utils/db-validation';
import { makeMigration } from '../utils/migration-builder';
import { DUMMY_DB_CONFIG } from './dummy-init-config';
import { serviceRegistry } from './service-registry';

const DEFAULT_DB_INIT_OPTIONS: DBInitOptions = DUMMY_DB_CONFIG;

/**
 * Cache de instancias de DbContext por nombre de base de datos
 */
const dbContextCache = new Map<string, DbContext>();

/**
 * Obtiene la configuración real de la base de datos (metadata).
 */
export async function getIndexedDbConfig(): Promise<DBInitOptions> {
  return inspectDbStructure();
}

/**
 * Crea la base de datos IndexedDB usando una configuración inicial o el valor por defecto.
 * @param cfg Configuración inicial opcional (DBInitOptions)
 * @returns Instancia de DbContext ya abierta
 */
export async function createIndexedDbServices(cfg?: DBInitOptions): Promise<Record<string, any>> {
  let resolvedCfg: DBInitOptions | undefined = cfg;

  if (!resolvedCfg) {
    // Intenta obtener la configuración real de la base de datos existente
    try {
      resolvedCfg = await getIndexedDbConfig();
    } catch {
      // Si no existe, usa la configuración por defecto
      resolvedCfg = DEFAULT_DB_INIT_OPTIONS;
    }
  }

  setDbConfig(resolvedCfg);

  // Verificar si ya existe una instancia en caché
  if (dbContextCache.has(resolvedCfg.dbName)) {
    const cachedCtx = dbContextCache.get(resolvedCfg.dbName)!;
    return buildServicesFromContext(cachedCtx, resolvedCfg);
  }

  // Validar si la base de datos ya existe
  const exists = await databaseExists(resolvedCfg);
  
  // Crea (o abre) la base de datos con la configuración resuelta
  const ctx = exists 
    ? await openExistingIndexedDb(resolvedCfg)
    : await createDefaultIndexedDb(resolvedCfg);

  // Guardar en caché
  dbContextCache.set(resolvedCfg.dbName, ctx);

  return buildServicesFromContext(ctx, resolvedCfg);
}

/**
 * Construye el objeto de servicios a partir de un DbContext
 */
function buildServicesFromContext(ctx: DbContext, cfg: DBInitOptions): Record<string, any> {
  // Instancia todos los servicios disponibles usando el registry
  const services: Record<string, any> = {
    dbContext: ctx
  };

  // Crea servicios automáticamente desde el registry
  for (const store of cfg.stores) {
    const result = serviceRegistry.create(store.name, ctx, store.keyPath);
    if (result) {
      services[result.serviceName] = result.service;
    }
  }

  return services;
}

/**
 * Abre una base de datos IndexedDB existente sin ejecutar migraciones
 * @param cfg Configuración de la base de datos
 * @returns Instancia de DbContext ya abierta
 */
export async function openExistingIndexedDb(cfg: DBInitOptions): Promise<DbContext> {
  const ctx = new DbContext(cfg.dbName, cfg.version, []);
  await ctx.open();
  return ctx;
}

/**
 * Crea la base de datos IndexedDB usando una configuración inicial o el valor por defecto.
 * @param cfg Configuración inicial opcional (DBInitOptions)
 * @returns Instancia de DbContext ya abierta
 */
export async function createDefaultIndexedDb(cfg?: DBInitOptions): Promise<DbContext> {
  const config: DBInitOptions = cfg ?? DEFAULT_DB_INIT_OPTIONS;
  const migrations = makeMigration(config.stores);
  const ctx = new DbContext(config.dbName, config.version, [migrations]);
  await ctx.open();
  return ctx;
}

/**
 * Elimina una base de datos de IndexedDB
 * @param config Configuración de la base de datos a eliminar
 * @returns true si la base de datos fue eliminada exitosamente, false en caso contrario
 */
export async function deleteDatabase(config: DBInitOptions): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    const request = indexedDB.deleteDatabase(config.dbName);

    request.onsuccess = () => {
      resolve(true);
    };

    request.onerror = () => {
      resolve(false);
    };

    request.onblocked = () => {
      // La base de datos está bloqueada por otra conexión
      resolve(false);
    };
  });
}
