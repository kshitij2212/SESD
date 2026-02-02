import { Player, CreatePlayerDTO, UpdatePlayerDTO } from "../utils/player.interface";
declare class PlayerService {
    private storage;
    constructor();
    create(playerData: CreatePlayerDTO): Player;
    findById(id: string): Player | null;
    findAll(): Player[];
    update(id: string, updateData: UpdatePlayerDTO): Player | null;
    delete(id: string): boolean;
}
export default PlayerService;
//# sourceMappingURL=player.service.d.ts.map