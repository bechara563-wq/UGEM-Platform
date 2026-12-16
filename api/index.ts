import type { Request, Response } from 'express';
import { getServerlessApp } from '../server.ts';

export default async function handler(req: Request, res: Response) {
  try {
    const app = await getServerlessApp();
    return app(req, res);
  } catch (error) {
    console.error('Vercel API initialization failed:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'تعذر تشغيل خدمات المنصة حالياً.' });
    }
  }
}
