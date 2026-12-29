/**
 * Base class for objects that move, take damage and can be poisoned.
 * @class
 * @extends DrawableObject
 */
class MovableObject extends DrawableObject {
    otherDirection = false;
    sinkingSpeed = 1;
    sinkLimit = 700;
    lastHit = 0;
    hitCooldown = 3000;
    hurtDuration = 500;
    health = 100;
    knockbackX = 0;
    knockbackY = 0;
    poisonedUntil = 0;
    poisonImmune = false;
    lastPoisonTick = 0;

    /**
     * Lets the object sink slowly until it reaches the sink limit.
     */
    applyGravity() {
        this.gravityInterval = setInterval(() => {
            if (this.y < this.sinkLimit) {
                this.y += this.sinkingSpeed;
            }
        }, 1000 / 60);
    }

    /**
     * Pushes the object away from a source. The push fades out in applyKnockback.
     * @param {DrawableObject} source - The object that pushes.
     * @param {number} [strengthX=25] - Horizontal push strength.
     * @param {number} [strengthY=10] - Vertical push strength.
     */
    knockback(source, strengthX = 25, strengthY = 10) {
        let a = this.getHitbox();
        let b = source.getHitbox();
        let dirX = (a.x + a.width / 2) < (b.x + b.width / 2) ? -1 : 1;
        let dirY = (a.y + a.height / 2) < (b.y + b.height / 2) ? -1 : 1;
        this.knockbackX = dirX * strengthX;
        this.knockbackY = dirY * strengthY;
    }

    /**
     * Applies the current knockback to the position and fades it out.
     */
    applyKnockback() {
        this.x += this.knockbackX;
        this.y += this.knockbackY;
        this.knockbackX *= 0.9;
        this.knockbackY *= 0.9;
        if (Math.abs(this.knockbackX) < 0.5) this.knockbackX = 0;
        if (Math.abs(this.knockbackY) < 0.5) this.knockbackY = 0;
    }

    /**
     * Swims 10 pixels to the right and faces right.
     */
    swimRight() {
        this.x += 10;
        this.otherDirection = false;
    }

    /**
     * Swims 10 pixels to the left and faces left.
     */
    swimLeft() {
        this.x -= 10;
        this.otherDirection = true;
    }

    /**
     * Swims 10 pixels up.
     */
    swimUp() {
        this.y -= 10;
    }

    /**
     * Swims 10 pixels down.
     */
    swimDown() {
        this.y += 10;
    }

    /**
     * Moves to the left with the speed of the object.
     */
    moveLeft() {
        this.x -= this.speed;
    }

    /**
     * Registers a hit if the hit cooldown is over.
     * @returns {boolean} True if the hit counts, false during the cooldown.
     */
    hit() {
        let now = Date.now();
        if (now - this.lastHit < this.hitCooldown) {
            return false;
        }
        this.lastHit = now;
        return true;
    }

    /**
     * Checks whether the object was hit a short time ago.
     * @returns {boolean} True during the hurt duration after the last hit.
     */
    isHurt() {
        return Date.now() - this.lastHit < this.hurtDuration;
    }

    /**
     * Checks whether the object has no health left.
     * @returns {boolean} True if the health is 0 or less.
     */
    isDead() {
        return this.health <= 0;
    }

    /**
     * Poisons the object for a duration. Does nothing if it is immune.
     * @param {number} duration - The poison duration in milliseconds.
     */
    applyPoison(duration) {
        if (this.poisonImmune) return;
        if (!this.isPoisoned()) {
            this.lastPoisonTick = Date.now();
        }
        this.poisonedUntil = Date.now() + duration;
    }

    /**
     * Checks whether the next poison damage is due and restarts the timer if so.
     * @param {number} interval - Time between two poison ticks in milliseconds.
     * @returns {boolean} True if the object is poisoned and the interval has passed.
     */
    poisonTickDue(interval) {
        let now = Date.now();
        if (!this.isPoisoned() || now - this.lastPoisonTick < interval) return false;
        this.lastPoisonTick = now;
        return true;
    }

    /**
     * Checks whether the object is currently poisoned.
     * @returns {boolean} True while the poison lasts.
     */
    isPoisoned() {
        return Date.now() < this.poisonedUntil;
    }
}