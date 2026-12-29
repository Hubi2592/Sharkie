/**
 * The player character Sharkie. Handles input, state, animation and actions.
 * @class
 * @extends MovableObject
 */
class Character extends MovableObject {

    imagesIdle = [
        'img/1.Sharkie/1.IDLE/1.png',
        'img/1.Sharkie/1.IDLE/2.png',
        'img/1.Sharkie/1.IDLE/3.png',
        'img/1.Sharkie/1.IDLE/4.png',
        'img/1.Sharkie/1.IDLE/5.png',
        'img/1.Sharkie/1.IDLE/6.png',
        'img/1.Sharkie/1.IDLE/7.png',
        'img/1.Sharkie/1.IDLE/8.png',
        'img/1.Sharkie/1.IDLE/8.png',
        'img/1.Sharkie/1.IDLE/9.png',
        'img/1.Sharkie/1.IDLE/10.png',
        'img/1.Sharkie/1.IDLE/11.png',
        'img/1.Sharkie/1.IDLE/12.png',
        'img/1.Sharkie/1.IDLE/13.png',
        'img/1.Sharkie/1.IDLE/14.png',
        'img/1.Sharkie/1.IDLE/15.png',
        'img/1.Sharkie/1.IDLE/16.png',
        'img/1.Sharkie/1.IDLE/17.png',
        'img/1.Sharkie/1.IDLE/18.png'
    ];

    longIdleImages = [
        'img/1.Sharkie/2.Long_IDLE/i1.png',
        'img/1.Sharkie/2.Long_IDLE/i2.png',
        'img/1.Sharkie/2.Long_IDLE/i3.png',
        'img/1.Sharkie/2.Long_IDLE/i4.png',
        'img/1.Sharkie/2.Long_IDLE/i5.png',
        'img/1.Sharkie/2.Long_IDLE/i6.png',
        'img/1.Sharkie/2.Long_IDLE/i7.png',
        'img/1.Sharkie/2.Long_IDLE/i8.png',
        'img/1.Sharkie/2.Long_IDLE/i9.png',
        'img/1.Sharkie/2.Long_IDLE/i10.png',
        'img/1.Sharkie/2.Long_IDLE/i11.png',
        'img/1.Sharkie/2.Long_IDLE/i12.png',
        'img/1.Sharkie/2.Long_IDLE/i14.png'
    ];

    swimImages = [
        'img/1.Sharkie/3.Swim/1.png',
        'img/1.Sharkie/3.Swim/2.png',
        'img/1.Sharkie/3.Swim/3.png',
        'img/1.Sharkie/3.Swim/4.png',
        'img/1.Sharkie/3.Swim/5.png',
        'img/1.Sharkie/3.Swim/6.png'
    ];

    attackImages = [
        'img/1.Sharkie/4.Attack/Fin slap/1.png',
        'img/1.Sharkie/4.Attack/Fin slap/2.png',
        'img/1.Sharkie/4.Attack/Fin slap/3.png',
        'img/1.Sharkie/4.Attack/Fin slap/4.png',
        'img/1.Sharkie/4.Attack/Fin slap/5.png',
        'img/1.Sharkie/4.Attack/Fin slap/6.png',
        'img/1.Sharkie/4.Attack/Fin slap/7.png',
        'img/1.Sharkie/4.Attack/Fin slap/8.png'
    ];

    bubbleAttackImages = [
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/1.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/2.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/3.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/4.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/5.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/6.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/7.png',
        'img/1.Sharkie/4.Attack/Bubble trap/op1 (with bubble formation)/8.png'
    ];

    hurtImages = [
        'img/1.Sharkie/5.Hurt/1.Poisoned/1.png',
        'img/1.Sharkie/5.Hurt/1.Poisoned/2.png',
        'img/1.Sharkie/5.Hurt/1.Poisoned/3.png',
        'img/1.Sharkie/5.Hurt/1.Poisoned/4.png'
    ];

    deathImages = [
        'img/1.Sharkie/6.dead/1.Poisoned/1.png',
        'img/1.Sharkie/6.dead/1.Poisoned/2.png',
        'img/1.Sharkie/6.dead/1.Poisoned/3.png',
        'img/1.Sharkie/6.dead/1.Poisoned/4.png',
        'img/1.Sharkie/6.dead/1.Poisoned/5.png',
        'img/1.Sharkie/6.dead/1.Poisoned/6.png',
        'img/1.Sharkie/6.dead/1.Poisoned/7.png',
        'img/1.Sharkie/6.dead/1.Poisoned/8.png',
        'img/1.Sharkie/6.dead/1.Poisoned/9.png',
        'img/1.Sharkie/6.dead/1.Poisoned/10.png',
        'img/1.Sharkie/6.dead/1.Poisoned/11.png',
        'img/1.Sharkie/6.dead/1.Poisoned/12.png'
    ];

    offset = { top: 90, bottom: 45, left: 40, right: 40 };
    hasFrame = true;

    /**
     * Creates the character, loads all images and starts the main loop.
     */
    constructor() {
        super().loadImage('img/1.Sharkie/1.IDLE/1.png');
        this.loadAllImages();
        this.initState();
        this.initPosition();
        this.applyGravity();
        this.startMainLoop();
    }

    /**
     * Preloads the images of all animations into the image cache.
     */
    loadAllImages() {
        this.loadImages(this.imagesIdle);
        this.loadImages(this.swimImages);
        this.loadImages(this.longIdleImages);
        this.loadImages(this.attackImages);
        this.loadImages(this.hurtImages);
        this.loadImages(this.deathImages);
        this.loadImages(this.bubbleAttackImages);
    }

    /**
     * Sets the initial values for input, cooldowns and animation timing.
     */
    initState() {
        this.lastInput = Date.now();
        this.currentState = '';
        this.attacking = false;
        this.shooting = false;
        this.shotReady = false;
        this.lastShotTime = 0;
        this.shotCooldown = 600;
        this.lastAttackTime = 0;
        this.attackCooldown = 800;
        this.slapReady = false;
        this.shootPoisoned = false;
        this.frameDurations = { swim: 80, idle: 150, longIdle: 200, attack: 30, hurt: 120, dead: 120, shoot: 60 }; // milliseconds per frame
        this.lastFrameTime = 0;
    }

    /**
     * Sets the start position and size of the character.
     */
    initPosition() {
        this.x = 100;
        this.y = 300;
        this.height = 200;
        this.width = 200;
        this.zindex = 1;
    }

    /**
     * Starts the main loop that runs 60 times per second.
     */
    startMainLoop() {
        this.mainInterval = setInterval(() => this.update(), 1000 / 60);
    }

    /**
     * Runs one tick: reads input, starts actions, updates state and animation.
     */
    update() {
        this.applyKnockback();
        let k = this.world.keyboard;
        let moving = k.LEFT || k.RIGHT || k.UP || k.DOWN;
        if (moving || k.SPACE) this.lastInput = Date.now();
        this.startActions(k);
        let state = this.getState(moving);
        if (state === 'hurt') this.cancelActions();
        this.updateState(state);
        this.animate(state);
    }

    /**
     * Starts a fin slap or a bubble shot if the keys and cooldowns allow it.
     * @param {Keyboard} k - The current keyboard state.
     */
    startActions(k) {
        if (this.canStartSlap(k)) this.startSlap();
        if (this.canStartShot(k)) this.startShot();
    }

    /**
     * Checks whether a fin slap can start.
     * @param {Keyboard} k - The current keyboard state.
     * @returns {boolean} True if the slap can start.
     */
    canStartSlap(k) {
        return k.SPACE && !this.attacking && !this.shooting && !this.isDead()
            && Date.now() - this.lastAttackTime >= this.attackCooldown;
    }

    /**
     * Checks whether a bubble shot can start.
     * @param {Keyboard} k - The current keyboard state.
     * @returns {boolean} True if the shot can start.
     */
    canStartShot(k) {
        return k.D && !this.shooting && !this.attacking && !this.isDead()
            && Date.now() - this.lastShotTime >= this.shotCooldown;
    }

    /**
     * Starts the fin slap animation and plays its sound.
     */
    startSlap() {
        this.attacking = true;
        this.currentImage = 0;
        playSound(slapSound);
    }

    /**
     * Starts the bubble shot animation and plays its sound.
     * The bubble is poisoned if the character has collected a potion.
     */
    startShot() {
        this.shooting = true;
        this.shootPoisoned = this.world.potionsCollected > 0;
        this.currentImage = 0;
        playSound(bubbleSound);
    }

    /**
     * Cancels a running slap or shot, for example when the character is hurt.
     */
    cancelActions() {
        this.attacking = false;
        this.shooting = false;
    }

    /**
     * Determines the current animation state.
     * @param {boolean} moving - True if a movement key is pressed.
     * @returns {string} One of dead, hurt, attack, shoot, swim, longIdle, idle.
     */
    getState(moving) {
        if (this.isDead()) return 'dead';
        if (this.isHurt()) return 'hurt';
        if (this.attacking) return 'attack';
        if (this.shooting) return 'shoot';
        if (moving) return 'swim';
        if (Date.now() - this.lastInput > 10000) return 'longIdle';
        return 'idle';
    }

    /**
     * Switches to a new state, restarts its animation and handles the snoring sound.
     * @param {string} state - The new animation state.
     */
    updateState(state) {
        if (state === this.currentState) return;
        this.currentState = state;
        this.currentImage = 0;
        this.handleSnoringSound(state);
    }

    /**
     * Advances the animation of the given state when its frame time has passed.
     * @param {string} state - The current animation state.
     */
    animate(state) {
        let now = Date.now();
        if (now - this.lastFrameTime < this.frameDurations[state]) return;
        this.lastFrameTime = now;
        this.playStateAnimation(state);
    }

    /**
     * Plays the next frame of the animation that belongs to the state.
     * @param {string} state - The current animation state.
     */
    playStateAnimation(state) {
        if (state === 'hurt') this.playAnimationEndStop(this.hurtImages);
        if (state === 'dead') this.playAnimationEndStop(this.deathImages);
        if (state === 'swim') this.playAnimation(this.swimImages);
        if (state === 'idle') this.playAnimation(this.imagesIdle);
        if (state === 'longIdle') this.playAnimationTailLoop(this.longIdleImages, 3);
        if (state === 'attack') this.animateAttack();
        if (state === 'shoot') this.animateShot();
    }

    /**
     * Plays the fin slap animation. Marks the hit frame and ends the attack.
     */
    animateAttack() {
        this.playAnimationEndStop(this.attackImages);
        if (this.currentImage === 5) this.slapReady = true;
        if (this.currentImage >= this.attackImages.length) {
            this.attacking = false;
            this.lastAttackTime = Date.now();
        }
    }

    /**
     * Plays the bubble shot animation. Releases the bubble at the end.
     */
    animateShot() {
        this.playAnimationEndStop(this.bubbleAttackImages);
        if (this.currentImage >= this.bubbleAttackImages.length) {
            this.shooting = false;
            this.lastShotTime = Date.now();
            this.shotReady = true;
        }
    }

    /**
     * Plays the snoring sound in long idle and stops it in every other state.
     * @param {string} state - The current animation state.
     */
    handleSnoringSound(state) {
        if (state === 'longIdle') {
            playSound(snoringSound);
        } else {
            snoringSound.pause();
            snoringSound.currentTime = 0;
        }
    }

    /**
     * Stops all intervals and the snoring sound.
     */
    stop() {
        clearInterval(this.mainInterval);
        clearInterval(this.gravityInterval);
        snoringSound.pause();
        snoringSound.currentTime = 0;
    }
}