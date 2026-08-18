import 'tsconfig-paths/register';
import { createApp } from './app';
import { env } from '@config/env';

const app = createApp();

app.listen(env.port, () => {
  console.log(`🚀 K-Manager API corriendo en http://localhost:${env.port}`);
  console.log(`   Entorno: ${env.nodeEnv}`);
});
