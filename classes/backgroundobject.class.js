/**
 * A static background tile that is drawn behind all other objects.
 * @class
 * @extends MovableObject
 */
class BackgroundObject extends MovableObject {

    /**
     * Creates a background tile and loads its image.
     * @param {string} imagePath - Path to the tile image.
     * @param {number} x - Horizontal start position in world coordinates.
     * @param {number} [width=1900] - Tile width in pixels.
     * @param {number} [height=900] - Tile height in pixels.
     */
    constructor(imagePath, x, width = 1900, height = 900) {
        super().loadImage(imagePath);
        this.x = x;
        this.y = 0;
        this.width = width;
        this.height = height;
    }
}