import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { AppModule } from './app.module';

const expressApp = express();

let app: any;

async function createApp() {
  if (!app) {
    const nestApp = await NestFactory.create(AppModule, new ExpressAdapter(expressApp));

    nestApp.enableCors({
      origin: [process.env.FRONTEND_URL],
      credentials: true,
      allowedHeaders: 'Authorization, Content-Type',
    });

    await nestApp.init();
    app = nestApp;
  }
  return expressApp;
}

// For local development
async function bootstrap() {
  const nestApp = await NestFactory.create(AppModule);

  // Increase body size limit for base64 images
  nestApp.use(express.json({ limit: '50mb' }));
  nestApp.use(express.urlencoded({ limit: '50mb', extended: true }));

  nestApp.enableCors({
    origin: [process.env.FRONTEND_URL],
    credentials: true,
    allowedHeaders: 'Authorization, Content-Type',
  });

  await nestApp.listen(process.env.PORT ?? 3000);
}

// Export for Vercel serverless
export default async (req: any, res: any) => {
  const server = await createApp();
  server(req, res);
};

// Only run bootstrap in non-Vercel environment
if (process.env.VERCEL !== '1') {
  void bootstrap();
}
