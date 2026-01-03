import { Container, Graphics, Text } from 'pixi.js';

export class PlayButton extends Container {
    private background: Graphics;
    private buttonLabel: Text;

    constructor() {
        super();
        this.interactive = true;
        this.cursor = 'pointer';

        this.background = new Graphics();
        this.drawButton(true);
        this.addChild(this.background);

        this.buttonLabel = new Text({
            text: 'PLAY',
            style: {
                fontFamily: 'Arial',
                fontSize: 24,
                fill: 0xffffff,
                align: 'center',
            }
        });
        this.buttonLabel.anchor.set(0.5);
        this.addChild(this.buttonLabel);
    }

    private drawButton(enabled: boolean) {
        this.background.clear();
        const color = enabled ? 0x28a745 : 0x6c757d;
        this.background.rect(-60, -25, 120, 50);
        this.background.fill(color);
        this.background.stroke({ width: 2, color: 0xffffff });
    }

    public setEnabled(enabled: boolean) {
        this.interactive = enabled;
        this.cursor = enabled ? 'pointer' : 'default';
        this.drawButton(enabled);
        this.alpha = enabled ? 1 : 0.6;
    }
}
