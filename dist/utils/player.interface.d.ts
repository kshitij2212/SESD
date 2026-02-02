export declare enum PlayerRole {
    Batsman = "Batsman",
    Bowler = "Bowler",
    AllRounder = "AllRounder",
    WicketKeeper = "WicketKeeper"
}
export interface Player {
    id: string;
    name: string;
    age: number;
    country: string;
    role: PlayerRole;
    battingAverage?: number;
    bowlingAverage?: number;
    matchesPlayed: number;
    runs: number;
    wickets: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
export interface CreatePlayerDTO {
    name: string;
    age: number;
    country: string;
    role: PlayerRole;
    battingAverage?: number;
    bowlingAverage?: number;
    matchesPlayed: number;
    runs: number;
    wickets: number;
}
export interface UpdatePlayerDTO {
    name?: string;
    age?: number;
    country?: string;
    role?: PlayerRole;
    battingAverage?: number;
    bowlingAverage?: number;
    matchesPlayed?: number;
    runs?: number;
    wickets?: number;
}
//# sourceMappingURL=player.interface.d.ts.map