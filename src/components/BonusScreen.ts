import { Container, Graphics, Text, Texture } from 'pixi.js';
import { Dialog } from './Dialog';

export class BonusScreen extends Container {
    private overlay: Graphics;
    private dialog: Dialog;
    private message: Text;
    private amountText: Text;

    constructor() {
        super();
        this.visible = false;

        this.overlay = new Graphics();
        this.overlay.rect(0, 0, 800, 600);
        this.overlay.fill({ color: 0x000000, alpha: 0.5 });
        this.addChild(this.overlay);

        const bgTexture = Texture.from('/assets/window_bg.png');

        this.dialog = new Dialog(500, 300, bgTexture);
        this.dialog.x = 400;
        this.dialog.y = 300;
        this.addChild(this.dialog);

        const content = new Container();

        this.message = new Text({
            text: 'BONUS WIN!',
            style: {
                fontFamily: 'Arial',
                fontSize: 40,
                fontWeight: 'bold',
                fill: 0xFFD700,
                align: 'center',
                dropShadow: {
                    color: '#000000',
                    blur: 4,
                    distance: 4,
                    angle: Math.PI / 6,
                }
            }
        });
        this.message.anchor.set(0.5);
        this.message.y = -50;
        content.addChild(this.message);

        this.amountText = new Text({
            text: '',
            style: {
                fontFamily: 'Arial',
                fontSize: 60,
                fontWeight: 'bold',
                fill: 0xffffff,
                align: 'center',
                stroke: { color: 0x00000, width: 4 }
            }
        });
        this.amountText.anchor.set(0.5);
        this.amountText.y = 50;
        content.addChild(this.amountText);

        this.dialog.addContent(content);
    }

    public show(amount: number) {
        this.amountText.text = `$${amount}`;
        this.visible = true;
        this.overlay.alpha = 0;

        let ticker = 0;
        const fade = () => {
            if (!this.visible) return;
            ticker += 0.1;
            this.overlay.alpha = Math.min(ticker, 0.5);
            if (ticker < 0.5) {
                requestAnimationFrame(fade);
            }
        };
        fade();

        this.dialog.show();

        setTimeout(() => {
            this.hide();
        }, 3000);
    }

    public hide() {
        this.dialog.hide(() => {
            this.visible = false;
        });
    }

    public resize(width: number, height: number) {
        this.overlay.width = width;
        this.overlay.height = height;
        this.dialog.x = width / 2;
        this.dialog.y = height / 2;
    }
}
