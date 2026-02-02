import { Router } from "express";
import { Routes } from "../utils/routes.interface";
import PlayerController from "../controllers/player.controller";

class PlayerRoutes implements Routes {
    public path: string = "/players";
    public router: Router = Router();
    private playerController: PlayerController;

    constructor() {
        this.playerController = new PlayerController();
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.post(this.path, this.playerController.createPlayer);
        this.router.get(this.path, this.playerController.getAllPlayers);
        this.router.get(`${this.path}/:id`, this.playerController.getPlayerById);
        this.router.put(`${this.path}/:id`, this.playerController.updatePlayer);
        this.router.delete(`${this.path}/:id`, this.playerController.deletePlayer);
    }
}

export default PlayerRoutes;
