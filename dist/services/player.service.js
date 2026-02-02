"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const uuid_1 = require("uuid");
const fileStorage_service_1 = __importDefault(require("./fileStorage.service"));
class PlayerService {
    constructor() {
        this.storage = new fileStorage_service_1.default("players.json");
    }
    create(playerData) {
        const players = this.storage.read();
        const newPlayer = {
            id: (0, uuid_1.v4)(),
            ...playerData,
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        players.push(newPlayer);
        this.storage.write(players);
        return newPlayer;
    }
    findById(id) {
        const players = this.storage.read();
        const player = players.find((p) => p.id === id && p.isActive);
        return player || null;
    }
    findAll() {
        const players = this.storage.read();
        return players.filter((p) => p.isActive);
    }
    update(id, updateData) {
        const players = this.storage.read();
        const playerIndex = players.findIndex((p) => p.id === id && p.isActive);
        if (playerIndex === -1) {
            return null;
        }
        const updatedPlayer = {
            ...players[playerIndex],
            ...updateData,
            updatedAt: new Date().toISOString()
        };
        players[playerIndex] = updatedPlayer;
        this.storage.write(players);
        return updatedPlayer;
    }
    delete(id) {
        const players = this.storage.read();
        const playerIndex = players.findIndex((p) => p.id === id && p.isActive);
        if (playerIndex === -1) {
            return false;
        }
        players[playerIndex].isActive = false;
        players[playerIndex].updatedAt = new Date().toISOString();
        this.storage.write(players);
        return true;
    }
}
exports.default = PlayerService;
//# sourceMappingURL=player.service.js.map