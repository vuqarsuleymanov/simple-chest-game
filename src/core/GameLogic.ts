export class GameLogic {
    public static isWinner(): boolean {
        return Math.random() < 0.5;
    }

    public static isBonus(): boolean {
        return Math.random() < 0.1;
    }

    public static getWinAmount(): number {
        return Math.floor(Math.random() * 9 + 1) * 10;
    }

    public static getBonusAmount(): number {
        return Math.floor(Math.random() * 5 + 1) * 1000;
    }
}
