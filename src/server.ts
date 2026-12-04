import { http } from 'msw';
import { type SetupServer, setupServer } from 'msw/node';
import { handlers } from './serverHandlers';

const server: SetupServer = setupServer(...handlers);

export { http, server };
