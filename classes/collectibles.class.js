/**
 * Base class for all collectable items (coin, potion, heart).
 * @class
 * @extends DrawableObject
 */
class Collectible extends DrawableObject {

    /**
     * Creates a collectable item at the given position.
     * @param {number} x - Horizontal position in world coordinates.
     * @param {number} y - Vertical position.
     * @param {string} [imagePath] - Optional path to the item image.
     */
    constructor(x, y, imagePath) {
        super();
        this.x = x;
        this.y = y;
        if (imagePath) {
            this.loadImage(imagePath);
        }
    }

    /**
     * Stops all intervals of the item. Does nothing here, subclasses with
     * intervals (for example Coin) override it.
     */
    stop() {}
}