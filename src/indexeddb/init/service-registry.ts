import { DbContext } from '../context/db-context';
import { HttpMockService } from '../services/http-mock-service';
import { FeedbackService } from '../services/feedback-service';
import { HTTP_MOCK_DB_CONFIG } from './http-mock-init-config';
import { FEEDBACK_DB_CONFIG } from './feedback-init-config';

/**
 * Factory para crear instancias de servicios
 */
export type ServiceFactory = (ctx: DbContext, storeName: string, keyPath: any) => any;

/**
 * Registro de factories de servicios
 */
class ServiceRegistry {
  private factories = new Map<string, { factory: ServiceFactory; serviceName: string }>();

  register(storeName: string, serviceName: string, factory: ServiceFactory) {
    this.factories.set(storeName, { factory, serviceName });
  }

  create(storeName: string, ctx: DbContext, keyPath: any) {
    const entry = this.factories.get(storeName);
    return entry ? { serviceName: entry.serviceName, service: entry.factory(ctx, storeName, keyPath) } : null;
  }

  has(storeName: string): boolean {
    return this.factories.has(storeName);
  }
}

/**
 * Registro global de servicios
 */
export const serviceRegistry = new ServiceRegistry();

/**
 * Registra las factories de servicios disponibles
 */
serviceRegistry.register(HTTP_MOCK_DB_CONFIG.stores[0].name, 'httpMockService', (ctx, store, keyPath) => 
  new HttpMockService(ctx, store, keyPath)
);

serviceRegistry.register(FEEDBACK_DB_CONFIG.stores[0].name, 'feedbackService', (ctx, store, keyPath) => 
  new FeedbackService(ctx, store, keyPath)
);

/**
 * Permite registrar nuevos servicios desde fuera del módulo
 */
export function registerService(storeName: string, serviceName: string, factory: ServiceFactory) {
  serviceRegistry.register(storeName, serviceName, factory);
}
