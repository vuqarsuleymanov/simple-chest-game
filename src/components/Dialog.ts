import { Container, NineSliceSprite, Texture } from 'pixi.js';
import gsap from 'gsap';

export class Dialog extends Container {
    private bg: NineSliceSprite;
    private contentContainer: Container;

    constructor(width: number, height: number, texture: Texture) {
        super();
        this.visible = false;
        this.alpha = 0;

        this.bg = new NineSliceSprite({
            texture: texture,
            leftWidth: 40,
            topHeight: 40,
            rightWidth: 40,
            bottomHeight: 40,
        });
        this.bg.width = width;
        this.bg.height = height;

        this.bg.x = -width / 2;
        this.bg.y = -height / 2;
        this.addChild(this.bg);

        this.contentContainer = new Container();
        this.addChild(this.contentContainer);
    }

    public addContent(child: any) {
        this.contentContainer.addChild(child);
    }

    public show() {
        this.visible = true;
        this.scale.set(0.5);
        this.alpha = 0;

        gsap.to(this, {
            alpha: 1,
            pixi: { scale: 1 },
            duration: 0.5,
            ease: 'back.out(1.7)',
            onUpdate: () => {
            }
        });

        gsap.to(this.scale, {
            x: 1,
            y: 1,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    }

    public hide(onComplete?: () => void) {
        gsap.to(this, {
            alpha: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                this.visible = false;
                if (onComplete) onComplete();
            }
        });

        gsap.to(this.scale, {
            x: 0.8,
            y: 0.8,
            duration: 0.3,
            ease: 'power2.in'
        });
    }
}
