import express from "express";
import { Routes } from "./utils/routes.interface";
declare class App {
    app: express.Application;
    port: string | number;
    constructor(routes: Routes[]);
    startServer(): void;
    private initializeMiddlewares;
    private initializeRoutes;
}
export default App;
//# sourceMappingURL=app.d.ts.map