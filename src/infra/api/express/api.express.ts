import { Api } from '../api';
import express, { Express } from 'express';
import { Route } from './routes/routes';

export class ApiExpress implements Api {
  private app: Express;

  private constructor(routes: Route[]) {
    this.app = express();
    this.app.use(express.json());
    this.addRoutes(routes);
  }

  public static create(routes: Route[]) {
    return new ApiExpress(routes);
  }

  private addRoutes(routes: Route[]) {
    routes.forEach(route => {
      const path = route.getPath();
      const method = route.getMethod();
      const handler = route.getHandler();

      this.app[method](path, handler);
    });
  }

  public start(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
      this.listRoutes();
    });
  }

  private listRoutes(): void {
    const router = (this.app as any)._router;
    if (!router || !router.stack) {
      console.log('Nenhuma rota registrada ainda');
      return;
    }

    const routes = router.stack
      .filter((layer: any) => layer.route)
      .map((layer: any) => {
        return {
          path: layer.route?.path,
          method: layer.route?.stack[0]?.method?.toUpperCase(),
        };
      });

    console.log('Rotas registradas:', routes);
  }
}
