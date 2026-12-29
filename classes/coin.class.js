/**
 * An animated coin the character can collect.
 * @class
 * @extends Collectible
 */
class Coin extends Collectible {

    imagesCoin = [
        "img/4. Marcadores/1. Coins/1.png",
        "img/4. Marcadores/1. Coins/2.png",
        "img/4. Marcadores/1. Coins/3.png",
        "img/4. Marcadores/1. Coins/4.png"
    ];

    /**
     * Creates a coin and starts its animation.
     * @param {number} x - Horizontal position in world coordinates.
     * @param {number} y - Vertical position.
     */
    constructor(x, y) {
        super(x, y);
        this.loadImages(this.imagesCoin);
        this.loadImage(this.imagesCoin[0]);
        this.width = 50;    // placeholder
        this.height = 50;   // placeholder
        this.startAnimation();
    }

    /**
     * Plays the coin animation 5 times per second.
     */
    startAnimation() {
        this.animationInterval = setInterval(() => {
            this.playAnimation(this.imagesCoin);
        }, 1000 / 5);
    }

    /**
     * Stops the animation interval.
     */
    stop() {
        clearInterval(this.animationInterval);
    }
}