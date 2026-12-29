/**
 * Spawns background tiles, enemies, collectibles, loot and the end boss,
 * and removes enemies that are far behind the camera.
 * @class
 */
class WorldSpawner {

    /**
     * @param {World} world - The world this helper belongs to.
     */
    constructor(world) {
        this.world = world;
    }

    /**
     * Calculates a spawn position just outside the right screen edge.
     * @returns {number} The x position in world coordinates.
     */
    getSpawnX() {
        return -this.world.camera_x + this.world.canvas.width + 100;
    }

    /**
     * Adds background tiles until the visible area plus one tile is covered.
     */
    extendBackground() {
        let w = this.world;
        let visibleRight = -w.camera_x + w.canvas.width;
        while (w.nextTileIndex < w.maxTiles &&
               visibleRight + w.tileWidth > w.nextTileIndex * w.tileWidth) {
            this.addBackgroundTile(w.nextTileIndex);
            w.nextTileIndex++;
        }
    }

    /**
     * Adds all background layers of one tile.
     * @param {number} index - The tile index. Even and odd tiles use different images.
     */
    addBackgroundTile(index) {
        let w = this.world;
        let x = index * w.tileWidth;
        let variant = index % 2 === 0 ? 'D1' : 'D2';
        let light = index % 2 === 0 ? '1' : '2';
        let base = 'img/3. Background/Layers/';
        w.backgroundObjects.push(
            new BackgroundObject(`${base}5. Water/${variant}.png`, x),
            new BackgroundObject(`${base}3.Fondo 1/${variant}.png`, x),
            new BackgroundObject(`${base}4.Fondo 2/${variant}.png`, x),
            new BackgroundObject(`${base}2. Floor/${variant}.png`, x),
            new BackgroundObject(`${base}1. Light/${light}.png`, x)
        );
    }

    /**
     * Spawns a new enemy when the character has passed the next spawn position.
     */
    spawnEnemies() {
        let w = this.world;
        if (w.character.x <= w.nextEnemySpawnX) return;
        w.enemies.push(this.createRandomEnemy(this.getSpawnX()));
        w.nextEnemySpawnX += w.enemySpawnDistance;
    }

    /**
     * Creates a jellyfish (30 percent) or a puffer fish (70 percent).
     * @param {number} spawnX - The x position of the new enemy.
     * @returns {Jellyfish|Enemy} The new enemy.
     */
    createRandomEnemy(spawnX) {
        if (Math.random() < 0.3) {
            let y = 50 + Math.random() * (this.world.canvas.height - 300);
            return new Jellyfish(spawnX, y);
        }
        return new Enemy(spawnX);
    }

    /**
     * Spawns a new collectible when the character has passed the next spawn position.
     */
    spawnCollectibles() {
        let w = this.world;
        if (w.character.x <= w.nextCollectibleSpawnX) return;
        w.collectibles.push(this.createRandomCollectible(this.getSpawnX()));
        w.nextCollectibleSpawnX += w.collectibleSpawnDistance;
    }

    /**
     * Creates a coin (70 percent) or a potion on the ground (30 percent).
     * @param {number} spawnX - The x position of the new collectible.
     * @returns {Coin|Potion} The new collectible.
     */
    createRandomCollectible(spawnX) {
        let height = this.world.canvas.height;
        if (Math.random() < 0.7) {
            let y = 100 + Math.random() * (height - 400);
            return new Coin(spawnX, y);
        }
        let groundY = height - 80;   // estimate
        return new Potion(spawnX, groundY);
    }

    /**
     * Lets every dead puffer fish drop its loot once.
     */
    spawnEnemyLoot() {
        this.world.enemies.forEach(enemy => {
            if (enemy instanceof Enemy && enemy.isDead() && !enemy.lootDropped) {
                this.dropLoot(enemy);
            }
        });
    }

    /**
     * Drops a heart (chance heartDropChance) or a coin at the enemy position.
     * @param {Enemy} enemy - The dead enemy.
     */
    dropLoot(enemy) {
        let x = enemy.x + enemy.width / 2;
        let y = enemy.y + enemy.height / 2;
        if (Math.random() < this.world.heartDropChance) {
            this.world.collectibles.push(new Heart(x, y));
        } else {
            this.world.collectibles.push(new Coin(x, y));
        }
        enemy.lootDropped = true;
    }

    /**
     * Spawns the end boss once enough coins are collected and starts the boss music.
     */
    spawnEndboss() {
        let w = this.world;
        if (w.endboss || w.coinsCollected < w.bossSpawnCoins) return;
        let x = -w.camera_x + w.canvas.width - 450;   // visible at the right screen edge
        w.endboss = new Endboss(x);
        w.endboss.target = w.character;
        w.enemies.push(w.endboss);
        startBossMusic();
    }

    /**
     * Removes enemies that are far behind the camera or dead and out of the screen.
     * The end boss and jellyfish are never removed.
     */
    removeOffscreenEnemies() {
        let w = this.world;
        w.enemies = w.enemies.filter(enemy => {
            if (enemy instanceof Endboss) return true;
            let gone = this.isGone(enemy);
            if (gone) enemy.stop();
            return !gone;
        });
    }

    /**
     * Checks whether an enemy can be removed.
     * @param {Enemy|Jellyfish} enemy - The enemy to check.
     * @returns {boolean} True if the enemy is gone or far behind the camera.
     */
    isGone(enemy) {
        let w = this.world;
        let deadGone =
            (enemy instanceof Enemy && enemy.isDead() && enemy.y > w.canvas.height) ||
            (enemy instanceof Jellyfish && enemy.isDead() && enemy.y + enemy.height < 0);
        return deadGone || enemy.x + enemy.width < -w.camera_x - 2000;
    }
}