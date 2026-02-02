"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const player_service_1 = __importDefault(require("../services/player.service"));
const player_interface_1 = require("../utils/player.interface");
class PlayerController {
    constructor() {
        this.createPlayer = async (req, res) => {
            try {
                const { name, age, country, role, battingAverage, bowlingAverage, matchesPlayed, runs, wickets } = req.body;
                if (!name || typeof name !== "string") {
                    return res.status(400).json({ message: "Name is required and must be a string" });
                }
                if (age === undefined || typeof age !== "number" || age < 0) {
                    return res.status(400).json({ message: "Age is required and must be a positive number" });
                }
                if (!country || typeof country !== "string") {
                    return res.status(400).json({ message: "Country is required and must be a string" });
                }
                if (!role || !Object.values(player_interface_1.PlayerRole).includes(role)) {
                    return res.status(400).json({
                        message: `Role is required and must be one of: ${Object.values(player_interface_1.PlayerRole).join(", ")}`
                    });
                }
                if (matchesPlayed === undefined || typeof matchesPlayed !== "number" || matchesPlayed < 0) {
                    return res.status(400).json({ message: "matchesPlayed is required and must be a positive number" });
                }
                if (runs === undefined || typeof runs !== "number" || runs < 0) {
                    return res.status(400).json({ message: "runs is required and must be a positive number" });
                }
                if (wickets === undefined || typeof wickets !== "number" || wickets < 0) {
                    return res.status(400).json({ message: "wickets is required and must be a positive number" });
                }
                const playerData = {
                    name,
                    age,
                    country,
                    role,
                    battingAverage,
                    bowlingAverage,
                    matchesPlayed,
                    runs,
                    wickets
                };
                const player = this.playerService.create(playerData);
                return res.status(201).json({
                    message: "Player created successfully",
                    data: player
                });
            }
            catch (error) {
                console.error("Error creating player:", error);
                return res.status(500).json({ message: "Failed to create player" });
            }
        };
        this.getPlayerById = async (req, res) => {
            try {
                const { id } = req.params;
                if (!id) {
                    return res.status(400).json({ message: "Player ID is required" });
                }
                const player = this.playerService.findById(id);
                if (!player) {
                    return res.status(404).json({ message: "Player not found" });
                }
                return res.status(200).json({
                    message: "Player retrieved successfully",
                    data: player
                });
            }
            catch (error) {
                console.error("Error getting player:", error);
                return res.status(500).json({ message: "Failed to get player" });
            }
        };
        this.getAllPlayers = async (req, res) => {
            try {
                const players = this.playerService.findAll();
                return res.status(200).json({
                    message: "Players retrieved successfully",
                    data: players,
                    count: players.length
                });
            }
            catch (error) {
                console.error("Error getting players:", error);
                return res.status(500).json({ message: "Failed to get players" });
            }
        };
        this.updatePlayer = async (req, res) => {
            try {
                const { id } = req.params;
                const updateData = req.body;
                if (!id) {
                    return res.status(400).json({ message: "Player ID is required" });
                }
                if (updateData.role && !Object.values(player_interface_1.PlayerRole).includes(updateData.role)) {
                    return res.status(400).json({
                        message: `Role must be one of: ${Object.values(player_interface_1.PlayerRole).join(", ")}`
                    });
                }
                const player = this.playerService.update(id, updateData);
                if (!player) {
                    return res.status(404).json({ message: "Player not found" });
                }
                return res.status(200).json({
                    message: "Player updated successfully",
                    data: player
                });
            }
            catch (error) {
                console.error("Error updating player:", error);
                return res.status(500).json({ message: "Failed to update player" });
            }
        };
        this.deletePlayer = async (req, res) => {
            try {
                const { id } = req.params;
                if (!id) {
                    return res.status(400).json({ message: "Player ID is required" });
                }
                const deleted = this.playerService.delete(id);
                if (!deleted) {
                    return res.status(404).json({ message: "Player not found" });
                }
                return res.status(200).json({
                    message: "Player deleted successfully"
                });
            }
            catch (error) {
                console.error("Error deleting player:", error);
                return res.status(500).json({ message: "Failed to delete player" });
            }
        };
        this.playerService = new player_service_1.default();
    }
}
exports.default = PlayerController;
//# sourceMappingURL=player.controller.js.map