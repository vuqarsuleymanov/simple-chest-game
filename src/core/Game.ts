import { Application, Assets } from 'pixi.js';
import { MainScreen } from '../components/MainScreen';
import { BonusScreen } from '../components/BonusScreen';

export class Game {
    private app: Application;

    constructor() {
        this.app = new Application();
    }

    public async init(): Promise<void> {
        await this.app.init({
            width: 800,
            height: 600,
            backgroundColor: 0x1099bb,
            resizeTo: window,
        });

        document.body.appendChild(this.app.canvas);

        await Assets.load([
            '/assets/chest/closed.png',
            '/assets/chest/open-empty.png',
            '/assets/chest/open-coin.png',
            '/assets/chest/open-diamond.png',
            '/assets/window_bg.png',
        ]);

        console.log('Game Initialized');

        const bonusScreen = new BonusScreen();
        const mainScreen = new MainScreen(bonusScreen);

        this.app.stage.addChild(mainScreen);
        this.app.stage.addChild(bonusScreen);

        const onResize = () => {
            const { width, height } = this.app.renderer.screen;
            mainScreen.resize(width, height);
            bonusScreen.resize(width, height);
        };

        this.app.renderer.on('resize', onResize);

        onResize();
    }

    public get stage() {
        return this.app.stage;
    }
}
