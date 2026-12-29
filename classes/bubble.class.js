/**
 * A bubble shot by the character. Flies horizontally and can carry poison.
 * @class
 * @extends MovableObject
 */
class Bubble extends MovableObject {

    bubbleImage = 'img/1.Sharkie/4.Attack/Bubble trap/Bubble.png';
    poisonBubbleImage = 'img/1.Sharkie/4.Attack/Bubble trap/Poisoned Bubble (for whale).png';

    offset = { top: 0, bottom: 0, left: 0, right: 0 };
    speed = 10;
    lifeTime = 3000;

    /**
     * Creates a bubble and starts its movement.
     * @param {number} x - Horizontal start position in world coordinates.
     * @param {number} y - Vertical start position.
     * @param {number} direction - Flight direction: 1 for right, -1 for left.
     * @param {boolean} [isPoisoned=false] - Whether the bubble is poisoned.
     */
    constructor(x, y, direction, isPoisoned = false) {
        super();
        this.loadImage(isPoisoned ? this.poisonBubbleImage : this.bubbleImage);
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 50;
        this.direction = direction;
        this.isPoisoned = isPoisoned;
        this.spawnTime = Date.now();
        this.startMovement();
    }

    /**
     * Moves the bubble horizontally 60 times per second.
     */
    startMovement() {
        this.moveInterval = setInterval(() => {
            this.x += this.direction * this.speed;
        }, 1000 / 60);
    }

    /**
     * Stops the movement interval.
     */
    stop() {
        clearInterval(this.moveInterval);
    }
}