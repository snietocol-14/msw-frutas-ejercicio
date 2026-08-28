import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';
// Configurar el worker con los handlers
export const worker = setupWorker(...handlers);

