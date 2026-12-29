/**
 * Base class for everything that is drawn on the canvas.
 * Holds position, size, images, animation helpers and hitbox logic.
 * @class
 */
class DrawableObject {
    x;
    y;
    img;
    height;
    width;
    imgCache = {};
    currentImage = 0;
    offset = { top: 0, bottom: 0, left: 0, right: 0 };
    hasFrame = false;

    /**
     * Loads a single image and sets it as the current image.
     * @param {string} path - Path to the image file.
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Loads several images into the image cache, keyed by their path.
     * @param {string[]} paths - Paths to the image files.
     */
    loadImages(paths) {
        paths.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imgCache[path] = img;
        });
    }

    /**
     * Shows the next image of an animation and loops from the start.
     * @param {string[]} images - Image paths of the animation.
     */
    playAnimation(images) {
        let i = this.currentImage % images.length;
        this.img = this.imgCache[images[i]];
        this.currentImage++;
    }

    /**
     * Plays an animation once, then loops only its last images.
     * @param {string[]} images - Image paths of the animation.
     * @param {number} tailCount - Number of images at the end that are looped.
     */
    playAnimationTailLoop(images, tailCount) {
        if (this.currentImage >= images.length) {
            this.currentImage = images.length - tailCount;
        }
        this.img = this.imgCache[images[this.currentImage]];
        this.currentImage++;
    }

    /**
     * Plays an animation once and stays on the last image.
     * @param {string[]} images - Image paths of the animation.
     */
    playAnimationEndStop(images) {
        if (this.currentImage >= images.length) {
            return;
        }
        this.img = this.imgCache[images[this.currentImage]];
        this.currentImage++;
    }

    /**
     * Calculates the hitbox from position, size and offset.
     * Left and right offsets are swapped when the object is mirrored.
     * @returns {{x: number, y: number, width: number, height: number}} The hitbox.
     */
    getHitbox() {
        let left = this.otherDirection ? this.offset.right : this.offset.left;
        let right = this.otherDirection ? this.offset.left : this.offset.right;
        return {
            x: this.x + left,
            y: this.y + this.offset.top,
            width: this.width - left - right,
            height: this.height - this.offset.top - this.offset.bottom
        };
    }

    /**
     * Checks whether two boxes overlap.
     * @param {{x: number, y: number, width: number, height: number}} a - First box.
     * @param {{x: number, y: number, width: number, height: number}} b - Second box.
     * @returns {boolean} True if the boxes overlap.
     */
    boxesOverlap(a, b) {
        return a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y;
    }

    /**
     * Checks whether this object collides with another object.
     * @param {DrawableObject} mo - The other object.
     * @returns {boolean} True if the hitboxes overlap.
     */
    isColliding(mo) {
        return this.boxesOverlap(this.getHitbox(), mo.getHitbox());
    }

    /**
     * Checks whether this object overlaps a given area.
     * @param {{x: number, y: number, width: number, height: number}} area - The area.
     * @returns {boolean} True if the hitbox overlaps the area.
     */
    isCollidingWithArea(area) {
        return this.boxesOverlap(area, this.getHitbox());
    }

    /**
     * Calculates the distance between the hitbox centers of two objects.
     * @param {DrawableObject} mo - The other object.
     * @returns {number} The distance in pixels.
     */
    distanceTo(mo) {
        let a = this.getHitbox();
        let b = mo.getHitbox();
        let dx = (a.x + a.width / 2) - (b.x + b.width / 2);
        let dy = (a.y + a.height / 2) - (b.y + b.height / 2);
        return Math.hypot(dx, dy);
    }

    /**
     * Draws the hitbox as a blue frame (debugging aid).
     * Only objects with hasFrame set to true are drawn.
     * @param {CanvasRenderingContext2D} ctx - The canvas context.
     */
    drawFrame(ctx) {
        if (!this.hasFrame) return;
        let box = this.getHitbox();
        ctx.strokeStyle = 'blue';
        ctx.lineWidth = 2;
        ctx.strokeRect(box.x, box.y, box.width, box.height);
    }
}