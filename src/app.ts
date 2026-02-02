import express from "express";
import { Routes } from "./utils/routes.interface";

class App {
    public app: express.Application;
    public port: string | number;

    constructor(routes: Routes[]) {
        this.app = express();
        this.port = process.env.PORT || 8080;
        this.initializeMiddlewares();
        this.initializeRoutes(routes);
    }

    public startServer(): void {
        this.app.listen(this.port, () => {

            console.log(`Server listening on http://localhost:${this.port}`);
        });
    }

    private initializeMiddlewares(): void {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    private initializeRoutes(routes: Routes[]): void {
        routes.forEach((route) => {
            this.app.use("/", route.router);
        });
    }
}

export default App;
