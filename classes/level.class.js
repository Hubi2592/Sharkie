/**
 * A level with its enemies and background objects.
 * @class
 */
class Level {
    enemies;
    backgroundObjects;

    /**
     * Creates a level.
     * @param {Array<Enemy|Jellyfish>} enemies - The enemies at level start.
     * @param {BackgroundObject[]} backgroundObjects - The background tiles.
     */
    constructor(enemies, backgroundObjects) {
        this.enemies = enemies;
        this.backgroundObjects = backgroundObjects;
    }
}