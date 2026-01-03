import { Container, Sprite, Text, Texture } from 'pixi.js';

export class Chest extends Container {
    private sprite: Sprite;
    private idText: Text;
    public id: number;
    public isOpen: boolean = false;

    constructor(id: number) {
        super();
        this.id = id;
        this.interactive = true;
        this.cursor = 'pointer';

        this.sprite = new Sprite(Texture.from('/assets/chest/closed.png'));
        this.sprite.anchor.set(0.5);
        this.sprite.scale.set(0.5);
        this.addChild(this.sprite);

        this.idText = new Text({
            text: '',
            style: {
                fontFamily: 'Arial',
                fontSize: 24,
                fill: 0xffffff,
                align: 'center',
                stroke: { color: 0x000000, width: 4 }
            }
        });
        this.idText.anchor.set(0.5);
        this.idText.y = -50;
        this.addChild(this.idText);
    }

    public setInteractive(val: boolean) {
        this.interactive = val;
        this.cursor = val ? 'pointer' : 'default';
        this.alpha = val ? 1 : 0.7;
    }

    public open(type: 'empty' | 'coin' | 'diamond', message: string = '') {
        this.isOpen = true;

        let texturePath = '';
        switch (type) {
            case 'empty': texturePath = '/assets/chest/open-empty.png'; break;
            case 'coin': texturePath = '/assets/chest/open-coin.png'; break;
            case 'diamond': texturePath = '/assets/chest/open-diamond.png'; break;
        }

        this.sprite.texture = Texture.from(texturePath);
        this.idText.text = message;

    }

    public reset() {
        this.isOpen = false;
        this.sprite.texture = Texture.from('/assets/chest/closed.png');
        this.idText.text = '';
        this.setInteractive(false);
    }
}
