import { Router } from "express";
import { Routes } from "../utils/routes.interface";
declare class PlayerRoutes implements Routes {
    path: string;
    router: Router;
    private playerController;
    constructor();
    private initializeRoutes;
}
export default PlayerRoutes;
//# sourceMappingURL=player.routes.d.ts.map