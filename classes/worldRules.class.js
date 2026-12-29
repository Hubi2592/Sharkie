/**
 * Game rules: collecting items and the end of the game (game over or victory).
 * @class
 */
class WorldRules {

    /**
     * @param {World} world - The world this helper belongs to.
     */
    constructor(world) {
        this.world = world;
    }

    /**
     * Lets the character pick up the collectibles it touches.
     * Items that cannot be picked up (full potions or health) stay in the world.
     */
    checkCollectibles() {
        let w = this.world;
        if (w.character.isDead()) return;
        w.collectibles = w.collectibles.filter(item => {
            if (!w.character.isColliding(item)) return true;
            if (!this.collect(item)) return true;
            item.stop();
            return false;
        });
    }

    /**
     * Picks up one item.
     * @param {Collectible} item - The item the character touches.
     * @returns {boolean} True if the item was picked up, false if it must stay.
     */
    collect(item) {
        if (item instanceof Potion) return this.collectPotion();
        if (item instanceof Heart) return this.collectHeart(item);
        if (item instanceof Coin) this.collectCoin();
        return true;
    }

    /**
     * Picks up a potion unless the character already carries the maximum.
     * @returns {boolean} True if the potion was picked up.
     */
    collectPotion() {
        let w = this.world;
        if (w.potionsCollected >= w.maxPotions) return false;
        w.potionsCollected++;
        w.potionBar.setPercentage(w.potionsCollected / w.maxPotions * 100);
        return true;
    }

    /**
     * Picks up a coin and updates the coin counter.
     */
    collectCoin() {
        let w = this.world;
        w.coinsCollected++;
        w.coinBar.setCount(w.coinsCollected);
    }

    /**
     * Picks up a heart unless the character has full health.
     * @param {Heart} item - The heart.
     * @returns {boolean} True if the heart was picked up.
     */
    collectHeart(item) {
        let w = this.world;
        if (w.character.health >= 100) return false;
        w.character.health = Math.min(100, w.character.health + item.healAmount);
        w.statusBar.setPercentage(w.character.health);
        return true;
    }

    /**
     * Shows the game over screen 2 seconds after the character has died.
     */
    checkGameOver() {
        let w = this.world;
        if (w.gameEnded || !w.character.isDead()) return;
        w.gameEnded = true;
        w.gameOverTimer = setTimeout(showGameOver, 2000);
    }

    /**
     * Shows the victory screen 1 second after the boss death animation has ended.
     */
    checkVictory() {
        let w = this.world;
        if (w.gameEnded || !w.endboss || !w.endboss.deathAnimationDone) return;
        w.gameEnded = true;
        w.victoryTimer = setTimeout(showVictory, 1000);
    }
}