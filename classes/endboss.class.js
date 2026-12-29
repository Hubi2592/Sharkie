/**
 * The final boss. Introduces itself, floats, chases the character and attacks.
 * @class
 * @extends MovableObject
 */
class Endboss extends MovableObject {

    introductionImages = [
        'img/2.Enemy/3 Final Enemy/1.Introduce/1.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/2.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/3.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/4.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/5.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/6.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/7.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/8.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/9.png',
        'img/2.Enemy/3 Final Enemy/1.Introduce/10.png'
    ];

    floatImages = [
        'img/2.Enemy/3 Final Enemy/2.floating/1.png',
        'img/2.Enemy/3 Final Enemy/2.floating/2.png',
        'img/2.Enemy/3 Final Enemy/2.floating/3.png',
        'img/2.Enemy/3 Final Enemy/2.floating/4.png',
        'img/2.Enemy/3 Final Enemy/2.floating/5.png',
        'img/2.Enemy/3 Final Enemy/2.floating/6.png',
        'img/2.Enemy/3 Final Enemy/2.floating/7.png',
        'img/2.Enemy/3 Final Enemy/2.floating/8.png',
        'img/2.Enemy/3 Final Enemy/2.floating/9.png',
        'img/2.Enemy/3 Final Enemy/2.floating/10.png',
        'img/2.Enemy/3 Final Enemy/2.floating/11.png',
        'img/2.Enemy/3 Final Enemy/2.floating/12.png',
        'img/2.Enemy/3 Final Enemy/2.floating/13.png'
    ];

    attackImages = [
        'img/2.Enemy/3 Final Enemy/Attack/1.png',
        'img/2.Enemy/3 Final Enemy/Attack/2.png',
        'img/2.Enemy/3 Final Enemy/Attack/3.png',
        'img/2.Enemy/3 Final Enemy/Attack/4.png',
        'img/2.Enemy/3 Final Enemy/Attack/5.png',
        'img/2.Enemy/3 Final Enemy/Attack/6.png'
    ];

    hurtImages = [
        'img/2.Enemy/3 Final Enemy/Hurt/1.png',
        'img/2.Enemy/3 Final Enemy/Hurt/2.png',
        'img/2.Enemy/3 Final Enemy/Hurt/3.png',
        'img/2.Enemy/3 Final Enemy/Hurt/4.png'
    ];

    deathImages = [
        'img/2.Enemy/3 Final Enemy/Dead/Mesa de trabajo 2.png',
        'img/2.Enemy/3 Final Enemy/Dead/Mesa de trabajo 2 copia 6.png',
        'img/2.Enemy/3 Final Enemy/Dead/Mesa de trabajo 2 copia 7.png',
        'img/2.Enemy/3 Final Enemy/Dead/Mesa de trabajo 2 copia 8.png',
        'img/2.Enemy/3 Final Enemy/Dead/Mesa de trabajo 2 copia 9.png',
        'img/2.Enemy/3 Final Enemy/Dead/Mesa de trabajo 2 copia 10.png'
    ];

    offset = { top: 180, bottom: 60, left: 25, right: 35 };
    hasFrame = true;
    chaseSpeed = 5;          // pixels per frame, estimate
    attackRange = 250;       // distance at which it attacks
    attackCooldown = 2000;   // pause after an attack in milliseconds
    hitReach = 100;          // how far around its hitbox a hit reaches

    /**
     * Creates the boss, loads its images and starts animation and movement.
     * @param {number} [x=1500] - Horizontal start position in world coordinates.
     */
    constructor(x = 1500) {
        super();
        this.loadImage(this.introductionImages[0]);
        this.loadAllImages();
        this.initState(x);
        this.startAnimation();
        this.startMovement();
    }

    /**
     * Preloads the images of all animations into the image cache.
     */
    loadAllImages() {
        this.loadImages(this.introductionImages);
        this.loadImages(this.floatImages);
        this.loadImages(this.attackImages);
        this.loadImages(this.hurtImages);
        this.loadImages(this.deathImages);
    }

    /**
     * Sets the start position, size, health and state values.
     * @param {number} x - Horizontal start position in world coordinates.
     */
    initState(x) {
        this.x = x;
        this.y = 10;
        this.width = 400;
        this.height = 400;
        this.health = 200;
        this.state = 'introduction';
        this.target = null;
        this.velocityX = 0;
        this.velocityY = 0;
        this.attackCooldownUntil = 0;
        this.attackHitReady = false;
        this.deathAnimationDone = false;
        this.hurtRestart = false;
    }

    /**
     * Updates state and animation 10 times per second.
     */
    startAnimation() {
        this.animationInterval = setInterval(() => this.updateAnimation(), 1000 / 10);
    }

    /**
     * Runs one animation tick: restarts a hurt animation if requested,
     * switches the state if needed and plays the next frame.
     */
    updateAnimation() {
        if (this.hurtRestart && this.state === 'hurt') this.currentImage = 0;
        this.hurtRestart = false;
        let state = this.getNextState(Date.now());
        if (state !== this.state) {
            this.state = state;
            this.currentImage = 0;
        }
        this.playStateAnimation(state);
    }

    /**
     * Determines the state for the next tick.
     * @param {number} now - The current time in milliseconds.
     * @returns {string} One of introduction, floating, hurt, attack, dead.
     */
    getNextState(now) {
        if (this.isDead()) return 'dead';
        if (this.state === 'introduction') return this.nextAfterIntroduction();
        if (this.isHurt()) return 'hurt';
        if (this.state === 'hurt') return 'floating';
        if (this.state === 'attack') return this.nextAfterAttack(now);
        if (this.state === 'floating') return this.nextAfterFloating(now);
        return this.state;
    }

    /**
     * Leaves the introduction when its animation has finished.
     * @returns {string} The next state.
     */
    nextAfterIntroduction() {
        return this.currentImage >= this.introductionImages.length ? 'floating' : 'introduction';
    }

    /**
     * Leaves the attack when its animation has finished and starts the cooldown.
     * @param {number} now - The current time in milliseconds.
     * @returns {string} The next state.
     */
    nextAfterAttack(now) {
        if (this.currentImage >= this.attackImages.length) {
            this.attackCooldownUntil = now + this.attackCooldown;
            return 'floating';
        }
        return 'attack';
    }

    /**
     * Starts an attack if the target is in range and the cooldown is over.
     * @param {number} now - The current time in milliseconds.
     * @returns {string} The next state.
     */
    nextAfterFloating(now) {
        return this.canStartAttack(now) ? 'attack' : 'floating';
    }

    /**
     * Checks whether the boss can attack the target.
     * @param {number} now - The current time in milliseconds.
     * @returns {boolean} True if the target is alive, in range and the cooldown is over.
     */
    canStartAttack(now) {
        return Boolean(this.target) && !this.target.isDead() &&
            this.distanceTo(this.target) < this.attackRange &&
            now >= this.attackCooldownUntil;
    }

    /**
     * Plays the next frame of the animation that belongs to the state.
     * @param {string} state - The current state.
     */
    playStateAnimation(state) {
        if (state === 'introduction') this.playAnimationEndStop(this.introductionImages);
        if (state === 'floating') this.playAnimation(this.floatImages);
        if (state === 'hurt') this.playAnimationEndStop(this.hurtImages);
        if (state === 'attack') this.animateAttack();
        if (state === 'dead') this.animateDeath();
    }

    /**
     * Plays the attack animation and marks the hit frame.
     */
    animateAttack() {
        this.playAnimationEndStop(this.attackImages);
        if (this.currentImage === 5) this.attackHitReady = true;   // frame 5 of 6
    }

    /**
     * Plays the death animation and marks it as done at the end.
     */
    animateDeath() {
        this.playAnimationEndStop(this.deathImages);
        if (this.currentImage >= this.deathImages.length) this.deathAnimationDone = true;
    }

    /**
     * Updates the position 60 times per second.
     */
    startMovement() {
        this.moveInterval = setInterval(() => this.updatePosition(), 1000 / 60);
    }

    /**
     * Chases the target or slows down, then applies the velocity.
     */
    updatePosition() {
        if (this.canChase()) {
            this.chase();
        } else {
            this.slowDown();
        }
        this.x += this.velocityX;
        this.y += this.velocityY;
    }

    /**
     * Checks whether the boss may chase the target.
     * @returns {boolean} True if the target is alive and the boss is floating or attacking.
     */
    canChase() {
        return Boolean(this.target) && !this.target.isDead() &&
            (this.state === 'floating' || this.state === 'attack');
    }

    /**
     * Reduces the velocity step by step.
     */
    slowDown() {
        this.velocityX *= 0.9;
        this.velocityY *= 0.9;
    }

    /**
     * Accelerates smoothly towards the target and turns to face it.
     */
    chase() {
        let a = this.getHitbox();
        let b = this.target.getHitbox();
        let dx = (b.x + b.width / 2) - (a.x + a.width / 2);
        let dy = (b.y + b.height / 2) - (a.y + a.height / 2);
        let dist = Math.hypot(dx, dy) || 1;
        this.velocityX += (dx / dist * this.chaseSpeed - this.velocityX) * 0.05;   // smooth acceleration
        this.velocityY += (dy / dist * this.chaseSpeed - this.velocityY) * 0.05;
        if (Math.abs(dx) > 20) this.otherDirection = dx > 0;   // images face left
    }

    /**
     * Reduces the health of the boss. No damage during the introduction.
     * @param {number} amount - The damage amount.
     * @param {boolean} [causeHurt=true] - Whether the hurt animation is triggered.
     */
    takeDamage(amount, causeHurt = true) {
        if (this.isDead() || this.state === 'introduction') return;
        this.health -= amount;
        if (causeHurt) {
            this.lastHit = Date.now();   // triggers the hurt state
            this.hurtRestart = true;     // restarts the animation even if it is still running
        }
    }

    /**
     * Applies poison unless the boss is still in the introduction.
     * @param {number} duration - The poison duration.
     */
    applyPoison(duration) {
        if (this.state === 'introduction') return;   // no poison during the introduction
        super.applyPoison(duration);
    }

    /**
     * Stops the animation and movement intervals.
     */
    stop() {
        clearInterval(this.animationInterval);
        clearInterval(this.moveInterval);
    }
}