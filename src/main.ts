import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // console.log(`DB_USER: ${dbUser}`);
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*',
  });
  const port = process.env.PORT ?? 3000;

  await app.listen(port, '::');
  return port;
}
bootstrap()
  .then((port) => console.log(`App successfully started on port ${port} !`))
  .catch((err) => console.log('Somethin went wrong', err));
