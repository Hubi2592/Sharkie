/**
 * A potion lying on the ground that the character can collect.
 * @class
 * @extends Collectible
 */
class Potion extends Collectible {

    imagesPotion = [
        "img/4. Marcadores/Posión/Dark - Left.png",
        "img/4. Marcadores/Posión/Dark - Right.png"
    ];

    offset = { top: 10, bottom: 10, left: 10, right: 10 };

    /**
     * Creates a potion with a random image that stands on the ground.
     * @param {number} x - Horizontal position in world coordinates.
     * @param {number} groundY - Vertical position of the ground the potion stands on.
     */
    constructor(x, groundY) {
        super(x, 0);
        let path = this.imagesPotion[Math.floor(Math.random() * this.imagesPotion.length)];
        this.loadImage(path);
        this.width = 90;
        this.height = 90;
        this.y = groundY - this.height;
    }
}