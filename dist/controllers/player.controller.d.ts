import { Request, Response } from "express";
declare class PlayerController {
    private playerService;
    constructor();
    createPlayer: (req: Request, res: Response) => Promise<Response>;
    getPlayerById: (req: Request, res: Response) => Promise<Response>;
    getAllPlayers: (req: Request, res: Response) => Promise<Response>;
    updatePlayer: (req: Request, res: Response) => Promise<Response>;
    deletePlayer: (req: Request, res: Response) => Promise<Response>;
}
export default PlayerController;
//# sourceMappingURL=player.controller.d.ts.map