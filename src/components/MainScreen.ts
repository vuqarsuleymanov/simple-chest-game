import { Container } from 'pixi.js';
import { Chest } from './Chest';
import { PlayButton } from './PlayButton';
import { BonusScreen } from './BonusScreen';
import { GameLogic } from '../core/GameLogic';

export class MainScreen extends Container {
    public chests: Chest[] = [];
    public playButton!: PlayButton;
    private bonusScreen: BonusScreen;
    private openedChestsCount: number = 0;

    constructor(bonusScreen: BonusScreen) {
        super();
        this.bonusScreen = bonusScreen;
        this.createPlayButton();
        this.createChests();

        this.resetGame();
    }

    private createChests() {
        for (let i = 0; i < 6; i++) {
            const chest = new Chest(i);
            chest.on('pointerdown', () => this.handleChestClick(chest));
            this.addChild(chest);
            this.chests.push(chest);
        }
    }

    private createPlayButton() {
        this.playButton = new PlayButton();
        this.playButton.on('pointerdown', () => this.handlePlayClick());
        this.addChild(this.playButton);
    }

    public resize(width: number, height: number) {
        const availableWidth = width * 0.9;
        const availableHeight = height * 0.7;

        const cols = 3;
        const rows = 2;

        const cellWidth = availableWidth / cols;
        const cellHeight = availableHeight / rows;

        const scale = Math.min(cellWidth, cellHeight) / 300;

        const totalGridWidth = cellWidth * cols;
        // const totalGridHeight = cellHeight * rows;

        const startX = (width - totalGridWidth) / 2 + cellWidth / 2;
        const startY = (height * 0.1) + cellHeight / 2;

        this.chests.forEach((chest, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);

            chest.x = startX + col * cellWidth;
            chest.y = startY + row * cellHeight;
            chest.scale.set(scale);
        });

        this.playButton.x = width / 2;
        this.playButton.y = height * 0.9;
        this.playButton.scale.set(Math.min(width, height) / 800);
    }

    private handlePlayClick() {
        if (!this.playButton.interactive) return;

        this.playButton.setEnabled(false);
        this.enableUnopenedChests();
        this.openedChestsCount = 0;
        this.resetChests();
        this.enableUnopenedChests();
    }

    private resetChests() {
        this.chests.forEach(c => c.reset());
        this.openedChestsCount = 0;
    }

    private enableUnopenedChests() {
        this.chests.forEach(c => {
            if (!c.isOpen) {
                c.setInteractive(true);
            }
        });
    }

    private disableAllInteractions() {
        this.playButton.setEnabled(false);
        this.chests.forEach(c => c.setInteractive(false));
    }

    private handleChestClick(chest: Chest) {
        if (chest.isOpen || !chest.interactive) return;

        this.disableAllInteractions();
        this.openedChestsCount++;

        const isWinner = GameLogic.isWinner();

        if (isWinner) {
            const isBonus = GameLogic.isBonus();
            if (isBonus) {
                const amount = GameLogic.getBonusAmount();
                chest.open('diamond', `BONUS`);
                setTimeout(() => {
                    this.bonusScreen.show(amount);
                    setTimeout(() => {
                        this.checkGameState();
                    }, 3100);
                }, 500);
            } else {
                const amount = GameLogic.getWinAmount();
                chest.open('coin', `$${amount}`);
                setTimeout(() => {
                    this.checkGameState();
                }, 1000);
            }
        } else {
            chest.open('empty', 'EMPTY');
            setTimeout(() => {
                this.checkGameState();
            }, 1000);
        }
    }

    private checkGameState() {
        const allOpened = this.chests.every(c => c.isOpen);

        if (allOpened) {
            this.playButton.setEnabled(true);
        } else {
            this.enableUnopenedChests();
        }
    }

    private resetGame() {
        this.playButton.setEnabled(true);
        this.chests.forEach(c => {
            c.reset();
            c.setInteractive(false);
        });
    }
}
