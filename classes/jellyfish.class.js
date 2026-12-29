/**
 * A jellyfish enemy. Floats in place, gets alert when the character is near,
 * and floats up after it has died. Immune to poison.
 * @class
 * @extends MovableObject
 */
class Jellyfish extends MovableObject {

    colorVariants = {
        yellow: {
            idleImages: [
                'img/2.Enemy/2 Jelly fish/Regular damage/Yellow 1.png',
                'img/2.Enemy/2 Jelly fish/Regular damage/Yellow 2.png',
                'img/2.Enemy/2 Jelly fish/Regular damage/Yellow 3.png',
                'img/2.Enemy/2 Jelly fish/Regular damage/Yellow 4.png'
            ],
            alertImages: [
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Green 1.png',
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Green 2.png',
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Green 3.png',
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Green 4.png'
            ],
            deathImages: [
                'img/2.Enemy/2 Jelly fish/Dead/Yellow/y1.png',
                'img/2.Enemy/2 Jelly fish/Dead/Yellow/y2.png',
                'img/2.Enemy/2 Jelly fish/Dead/Yellow/y3.png',
                'img/2.Enemy/2 Jelly fish/Dead/Yellow/y4.png'
            ]
        },
        lila: {
            idleImages: [
                'img/2.Enemy/2 Jelly fish/Regular damage/Lila 1.png',
                'img/2.Enemy/2 Jelly fish/Regular damage/Lila 2.png',
                'img/2.Enemy/2 Jelly fish/Regular damage/Lila 3.png',
                'img/2.Enemy/2 Jelly fish/Regular damage/Lila 4.png'
            ],
            alertImages: [
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Pink 1.png',
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Pink 2.png',
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Pink 3.png',
                'img/2.Enemy/2 Jelly fish/Súper dangerous/Pink 4.png'
            ],
            deathImages: [
                'img/2.Enemy/2 Jelly fish/Dead/Lila/L1.png',
                'img/2.Enemy/2 Jelly fish/Dead/Lila/L2.png',
                'img/2.Enemy/2 Jelly fish/Dead/Lila/L3.png',
                'img/2.Enemy/2 Jelly fish/Dead/Lila/L4.png'
            ]
        }
    };

    offset = { top: 0, bottom: 0, left: 0, right: 0 };
    hasFrame = true;
    nearby = false;
    alertRange = 400;

    /**
     * Creates a jellyfish with a color, loads its images and starts it.
     * @param {number} x - Horizontal start position in world coordinates.
     * @param {number} y - Vertical start position.
     * @param {string} [color] - One of yellow, lila. Random if missing.
     */
    constructor(x, y, color) {
        super();
        this.applyColorSet(color);
        this.loadAllImages();
        this.initState(x, y);
        this.startAnimation();
        this.startMovement();
    }

    /**
     * Picks a random color name from the available color variants.
     * @returns {string} The color name.
     */
    pickRandomColor() {
        let colors = Object.keys(this.colorVariants);
        return colors[Math.floor(Math.random() * colors.length)];
    }

    /**
     * Takes the image lists of the given color.
     * @param {string} [color] - One of yellow, lila. Random if missing.
     */
    applyColorSet(color) {
        let set = this.colorVariants[color || this.pickRandomColor()];
        this.idleImages = set.idleImages;
        this.alertImages = set.alertImages;
        this.deathImages = set.deathImages;
    }

    /**
     * Preloads all images into the image cache.
     */
    loadAllImages() {
        this.loadImage(this.idleImages[0]);
        this.loadImages(this.idleImages);
        this.loadImages(this.alertImages);
        this.loadImages(this.deathImages);
    }

    /**
     * Sets the start position, size, health and state values.
     * @param {number} x - Horizontal start position in world coordinates.
     * @param {number} y - Vertical start position.
     */
    initState(x, y) {
        this.deathAnimationDone = false;
        this.x = x;
        this.y = y;
        this.width = 150;
        this.height = 150;
        this.currentState = '';
        this.health = 50;          // 2 bubbles at 25 damage each
        this.floatSpeed = 4;
        this.poisonImmune = true;  // jellyfish are immune to poison
    }

    /**
     * Updates state and animation 8 times per second.
     */
    startAnimation() {
        this.animationInterval = setInterval(() => this.updateAnimation(), 1000 / 8);
    }

    /**
     * Runs one animation tick: plays the death animation or the animation
     * of the current state (alert if the character is near, otherwise idle).
     */
    updateAnimation() {
        if (this.isDead()) {
            this.animateDeath();
            return;
        }
        let state = this.nearby ? 'alert' : 'idle';
        if (state !== this.currentState) this.changeState(state);
        if (state === 'alert') this.playAnimation(this.alertImages);
        if (state === 'idle') this.playAnimation(this.idleImages);
    }

    /**
     * Plays the death animation and marks it as done at the end.
     */
    animateDeath() {
        if (this.currentState !== 'dead') this.changeState('dead');
        this.playAnimation(this.deathImages);
        if (this.currentImage >= this.deathImages.length) this.deathAnimationDone = true;
    }

    /**
     * Switches to a new state and restarts its animation.
     * @param {string} state - The new state.
     */
    changeState(state) {
        this.currentState = state;
        this.currentImage = 0;
    }

    /**
     * Updates the position 60 times per second.
     */
    startMovement() {
        this.moveInterval = setInterval(() => this.updatePosition(), 1000 / 60);
    }

    /**
     * Applies knockback. After death and knockback it floats upwards.
     */
    updatePosition() {
        this.applyKnockback();
        if (this.deathAnimationDone && this.knockbackX === 0 && this.knockbackY === 0) {
            this.y -= this.floatSpeed;
        }
    }

    /**
     * Reduces the health. A kill pushes the jellyfish away from the attacker.
     * @param {number} amount - The damage amount.
     * @param {number} direction - Knockback direction: 1 for right, -1 for left.
     */
    takeDamage(amount, direction) {
        if (this.isDead()) return;
        this.health -= amount;
        if (this.isDead()) {
            this.knockbackX = direction * 12;
        }
    }

    /**
     * Stops the animation and movement intervals.
     */
    stop() {
        clearInterval(this.animationInterval);
        clearInterval(this.moveInterval);
    }
}