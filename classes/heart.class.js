/**
 * A heart that heals the character. It pulses by scaling around its center.
 * @class
 * @extends Collectible
 */
class Heart extends Collectible {

    healAmount = 20;
    baseSize = 100;
    pulseSpeed = 4;
    pulseAmount = 0.25;

    /**
     * Creates a heart and starts its pulse animation.
     * @param {number} x - Horizontal position in world coordinates.
     * @param {number} y - Vertical position.
     */
    constructor(x, y) {
        super(x, y);
        this.loadImage("img/4. Marcadores/green/100_  copia 3.png");
        this.width = this.baseSize;
        this.height = this.baseSize;
        this.centerX = x + this.baseSize / 2;
        this.centerY = y + this.baseSize / 2;
        this.startAnimation();
    }

    /**
     * Starts the pulse animation, updated 60 times per second.
     */
    startAnimation() {
        this.animationInterval = setInterval(() => {
            this.pulse();
        }, 1000 / 60);
    }

    /**
     * Calculates the current scale factor of the pulse.
     * @returns {number} A value between 1 - pulseAmount and 1.
     */
    getPulseScale() {
        return 1 - this.pulseAmount *
            (1 - Math.cos(Date.now() / 1000 * this.pulseSpeed)) / 2;
    }

    /**
     * Scales the heart and keeps it centered on its original position.
     */
    pulse() {
        let scale = this.getPulseScale();
        this.width = this.baseSize * scale;
        this.height = this.baseSize * scale;
        this.x = this.centerX - this.width / 2;
        this.y = this.centerY - this.height / 2;
    }

    /**
     * Stops the pulse animation.
     */
    stop() {
        clearInterval(this.animationInterval);
    }
}