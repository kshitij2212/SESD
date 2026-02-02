import { v4 as uuidv4 } from "uuid";
import FileStorageService from "./fileStorage.service";
import { Player, CreatePlayerDTO, UpdatePlayerDTO } from "../utils/player.interface";

class PlayerService {
    private storage: FileStorageService;

    constructor() {
        this.storage = new FileStorageService("players.json");
    }

    public create(playerData: CreatePlayerDTO): Player {
        const players = this.storage.read<Player>();

        const newPlayer: Player = {
            id: uuidv4(),
            ...playerData,
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        players.push(newPlayer);
        this.storage.write(players);

        return newPlayer;
    }

    public findById(id: string): Player | null {
        const players = this.storage.read<Player>();
        const player = players.find((p) => p.id === id && p.isActive);
        return player || null;
    }

    public findAll(): Player[] {
        const players = this.storage.read<Player>();
        return players.filter((p) => p.isActive);
    }

    public update(id: string, updateData: UpdatePlayerDTO): Player | null {
        const players = this.storage.read<Player>();
        const playerIndex = players.findIndex((p) => p.id === id && p.isActive);

        if (playerIndex === -1) {
            return null;
        }

        const updatedPlayer: Player = {
            ...players[playerIndex],
            ...updateData,
            updatedAt: new Date().toISOString()
        };

        players[playerIndex] = updatedPlayer;
        this.storage.write(players);

        return updatedPlayer;
    }

    public delete(id: string): boolean {
        const players = this.storage.read<Player>();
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

export default PlayerService;
