/**
 * An animated poison symbol that is shown above a poisoned object.
 * @class
 * @extends DrawableObject
 */
class PoisonIndicator extends DrawableObject {
    images = [
        'img/4. Marcadores/Posión/Animada/1.png',
        'img/4. Marcadores/Posión/Animada/2.png',
        'img/4. Marcadores/Posión/Animada/3.png',
        'img/4. Marcadores/Posión/Animada/4.png',
        'img/4. Marcadores/Posión/Animada/5.png',
        'img/4. Marcadores/Posión/Animada/6.png',
        'img/4. Marcadores/Posión/Animada/7.png',
        'img/4. Marcadores/Posión/Animada/8.png'
    ];

    /**
     * Creates the indicator and loads its images.
     */
    constructor() {
        super();
        this.loadImages(this.images);
        this.loadImage(this.images[0]);
        this.width = 60;    // placeholder
        this.height = 60;   // placeholder
    }

    /**
     * Places the indicator above a target and advances its animation.
     * @param {DrawableObject} target - The poisoned object.
     */
    showAbove(target) {
        this.positionAbove(target);
        this.updateFrame();
    }

    /**
     * Centers the indicator horizontally above the hitbox of the target.
     * @param {DrawableObject} target - The poisoned object.
     */
    positionAbove(target) {
        let box = target.getHitbox();
        this.x = box.x + box.width / 2 - this.width / 2;
        this.y = box.y - this.height - 5;
    }

    /**
     * Selects the current image, changing every 100 milliseconds.
     */
    updateFrame() {
        let frame = Math.floor(Date.now() / 100) % this.images.length;
        this.img = this.imgCache[this.images[frame]];
    }
}