import Express from 'express';
import { Response, Request } from 'express';
import { mainframeRouter } from './routers/mainframe.router';
import { errorMiddleware } from './middleware/error.middleware';

export const initApp = (host: string, port: number): void => {
  const app = Express();

  app.use(Express.json());

  app.use('/api/mainframe', mainframeRouter);

  app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'API is running...' });
  });

  app.use(errorMiddleware);

  app.listen(port, host, () => {
    console.log(`Server running!`);
  });

  return;
}