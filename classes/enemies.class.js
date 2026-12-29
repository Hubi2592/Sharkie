/**
 * A puffer fish enemy. Swims to the left, gets angry when the character is
 * near, and sinks to the floor when it dies.
 * @class
 * @extends MovableObject
 */
class Enemy extends MovableObject {

    colorVariants = {
        green: {
            swimImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/1.swim1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/1.swim2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/1.swim3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/1.swim4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/1.swim5.png'
            ],
            alertImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/1.bubbleswim1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/1.bubbleswim2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/1.bubbleswim3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/1.bubbleswim4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/1.bubbleswim5.png'
            ],
            transitionImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/1.transition1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/1.transition2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/1.transition3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/1.transition4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/1.transition5.png'
            ],
            deathImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/1.Dead 1 (can animate by going up).png',
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/1.Dead 2 (can animate by going down to the floor after the Fin Slap attack).png',
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/1.Dead 3 (can animate by going down to the floor after the Fin Slap attack).png'
            ]
        },
        orange: {
            swimImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/2.swim1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/2.swim2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/2.swim3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/2.swim4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/2.swim5.png'
            ],
            alertImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/2.bubbleswim1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/2.bubbleswim2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/2.bubbleswim3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/2.bubbleswim4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/2.bubbleswim5.png'
            ],
            transitionImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/2.transition1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/2.transition2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/2.transition3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/2.transition4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/2.transition5.png'
            ],
            deathImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/2.3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/2.2.png'
            ]
        },
        red: {
            swimImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/3.swim1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/3.swim2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/3.swim3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/3.swim4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/1.Swim/3.swim5.png'
            ],
            alertImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/3.bubbleswim1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/3.bubbleswim2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/3.bubbleswim3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/3.bubbleswim4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/3.Bubbleeswim/3.bubbleswim5.png'
            ],
            transitionImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/3.transition1.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/3.transition2.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/3.transition3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/3.transition4.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/2.transition/3.transition5.png'
            ],
            deathImages: [
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/3.3.png',
                'img/2.Enemy/1.Puffer fish (3 color options)/4.DIE/3.2.png'
            ]
        }
    };

    nearby = false;
    alertRange = 300;
    alertDuration = 2000;
    coolDownDuration = 3000;
    alertStartTime = 0;
    coolDownUntil = 0;
    offset = { top: 10, bottom: 40, left: 5, right: 10 };
    hasFrame = true;
    lootDropped = false;

    /**
     * Creates an enemy with a color, loads its images and starts it.
     * @param {number} [x=1750] - Horizontal start position in world coordinates.
     * @param {string} [color] - One of green, orange, red. Random if missing.
     */
    constructor(x = 1750, color) {
        super();
        this.applyColorSet(color);
        this.loadAllImages();
        this.initState(x);
        this.startMovement();
        this.startAnimation();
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
     * @param {string} [color] - One of green, orange, red. Random if missing.
     */
    applyColorSet(color) {
        let set = this.colorVariants[color || this.pickRandomColor()];
        this.swimImages = set.swimImages;
        this.transitionImages = set.transitionImages;
        this.alertImages = set.alertImages;
        this.deathImages = set.deathImages;
    }

    /**
     * Preloads all images and prepares the reversed transition images.
     */
    loadAllImages() {
        this.loadImage(this.swimImages[0]);
        this.loadImages(this.swimImages);
        this.loadImages(this.transitionImages);
        this.loadImages(this.alertImages);
        this.loadImages(this.deathImages);
        this.transitionImagesReversed = [...this.transitionImages].reverse();
    }

    /**
     * Sets the start position, size, speed and state values.
     * @param {number} x - Horizontal start position in world coordinates.
     */
    initState(x) {
        this.x = x;
        this.height = 150;
        this.width = 150;
        this.y = 50 + Math.random() * (900 - this.height - 100);
        this.speed = 1 + Math.random() * 3;
        this.currentState = 'swim';
        this.deathAnimationDone = false;
        this.deathSinkSpeed = 3;
    }

    /**
     * Updates the position 60 times per second.
     */
    startMovement() {
        this.moveInterval = setInterval(() => this.updatePosition(), 1000 / 60);
    }

    /**
     * Applies knockback, then swims left or sinks after the death animation.
     */
    updatePosition() {
        this.applyKnockback();
        if (!this.isDead()) {
            this.moveLeft();
        } else if (this.deathAnimationDone) {
            this.y += this.deathSinkSpeed;
        }
    }

    /**
     * Updates state and animation 10 times per second.
     */
    startAnimation() {
        this.animationInterval = setInterval(() => this.updateAnimation(), 1000 / 10);
    }

    /**
     * Runs one animation tick: plays the death animation or updates the state
     * and plays the animation of the current state.
     */
    updateAnimation() {
        if (this.isDead()) {
            this.animateDeath();
            return;
        }
        let now = Date.now();
        let state = this.getNextState(now);
        if (state !== this.currentState) this.changeState(state, now);
        this.playStateAnimation(state);
    }

    /**
     * Plays the death animation and marks it as done at the end.
     */
    animateDeath() {
        if (this.currentState !== 'dead') {
            this.currentState = 'dead';
            this.currentImage = 0;
        }
        this.playAnimationEndStop(this.deathImages);
        if (this.currentImage >= this.deathImages.length) this.deathAnimationDone = true;
    }

    /**
     * Determines the state for the next tick.
     * @param {number} now - The current time in milliseconds.
     * @returns {string} One of swim, transition, alert, calming.
     */
    getNextState(now) {
        let state = this.currentState;
        if (state === 'swim' && this.nearby && now >= this.coolDownUntil) return 'transition';
        if (state === 'transition' && this.currentImage >= this.transitionImages.length) return 'alert';
        if (state === 'alert' && now - this.alertStartTime >= this.alertDuration) return 'calming';
        if (state === 'calming') return this.nextAfterCalming(now);
        return state;
    }

    /**
     * Returns to swimming when the calming animation has finished and starts the cooldown.
     * @param {number} now - The current time in milliseconds.
     * @returns {string} The next state.
     */
    nextAfterCalming(now) {
        if (this.currentImage >= this.transitionImages.length) {
            this.coolDownUntil = now + this.coolDownDuration;
            return 'swim';
        }
        return 'calming';
    }

    /**
     * Switches to a new state and restarts its animation.
     * @param {string} state - The new state.
     * @param {number} now - The current time in milliseconds.
     */
    changeState(state, now) {
        this.currentState = state;
        this.currentImage = 0;
        if (state === 'alert') this.alertStartTime = now;
    }

    /**
     * Plays the next frame of the animation that belongs to the state.
     * @param {string} state - The current state.
     */
    playStateAnimation(state) {
        if (state === 'swim') this.playAnimation(this.swimImages);
        if (state === 'transition') this.playAnimationEndStop(this.transitionImages);
        if (state === 'alert') this.playAnimation(this.alertImages);
        if (state === 'calming') this.playAnimationEndStop(this.transitionImagesReversed);
    }

    /**
     * Reduces the health and applies knockback. A kill gets a stronger knockback.
     * @param {number} amount - The damage amount.
     * @param {DrawableObject} source - The object that caused the damage.
     * @param {number} [push=0] - Knockback strength for a non-lethal hit.
     */
    takeDamage(amount, source, push = 0) {
        if (this.isDead()) return;
        this.health -= amount;
        if (this.isDead()) {
            this.knockback(source, 25, 6);
        } else if (push > 0) {
            this.knockback(source, push, push / 3);
        }
    }

    /**
     * Stops the movement and animation intervals.
     */
    stop() {
        clearInterval(this.moveInterval);
        clearInterval(this.animationInterval);
    }
}