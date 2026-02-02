"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const player_controller_1 = __importDefault(require("../controllers/player.controller"));
class PlayerRoutes {
    constructor() {
        this.path = "/players";
        this.router = (0, express_1.Router)();
        this.playerController = new player_controller_1.default();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.post(this.path, this.playerController.createPlayer);
        this.router.get(this.path, this.playerController.getAllPlayers);
        this.router.get(`${this.path}/:id`, this.playerController.getPlayerById);
        this.router.put(`${this.path}/:id`, this.playerController.updatePlayer);
        this.router.delete(`${this.path}/:id`, this.playerController.deletePlayer);
    }
}
exports.default = PlayerRoutes;
//# sourceMappingURL=player.routes.js.map