import { once } from 'node:events';

export default async function setup() {
  process.env.PORT = '4176';
  const { server } = await import('../scripts/serve.mjs');
  if (!server.listening) await once(server, 'listening');
  return async () => {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  };
}
