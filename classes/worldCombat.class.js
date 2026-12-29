/**
 * Handles fights: collisions, slaps, bubbles, boss attacks and poison.
 * @class
 */
class WorldCombat {

    /**
     * @param {World} world - The world this helper belongs to.
     */
    constructor(world) {
        this.world = world;
    }

    /**
     * Sets for each puffer fish and jellyfish whether the character is near.
     */
    updateEnemyAwareness() {
        let w = this.world;
        w.enemies.forEach(enemy => {
            if (enemy instanceof Jellyfish || enemy instanceof Enemy) {
                enemy.nearby = enemy.distanceTo(w.character) < enemy.alertRange;
            }
        });
    }

    /**
     * Damages the character when it touches a living enemy.
     */
    checkCollisions() {
        let w = this.world;
        if (w.character.isDead()) return;
        w.enemies.forEach(enemy => {
            if (enemy.isDead()) return;
            if (w.character.isColliding(enemy) && w.character.hit()) {
                this.damageCharacter(20, enemy);
            }
        });
    }

    /**
     * Reduces the health of the character, updates the health bar and pushes it away.
     * @param {number} amount - The damage amount.
     * @param {DrawableObject} source - The object that caused the damage.
     */
    damageCharacter(amount, source) {
        let w = this.world;
        w.character.health -= amount;
        w.statusBar.setPercentage(w.character.health);
        w.character.knockback(source);
        playSound(hurtSound);
    }

    /**
     * Damages all puffer fish inside the slap area when the slap hits.
     */
    checkSlapHit() {
        let w = this.world;
        if (!w.character.slapReady) return;
        w.character.slapReady = false;
        let area = this.getSlapArea();
        w.enemies.forEach(enemy => {
            if (enemy instanceof Enemy && enemy.isCollidingWithArea(area)) {
                enemy.takeDamage(w.slapDamage, w.character, 8);
            }
        });
    }

    /**
     * Calculates the area in front of the character that a slap hits.
     * @returns {{x: number, y: number, width: number, height: number}} The area.
     */
    getSlapArea() {
        let w = this.world;
        let box = w.character.getHitbox();
        let x = w.character.otherDirection ? box.x - w.slapReach : box.x + box.width - 20;
        return { x: x, y: box.y, width: w.slapReach + 20, height: box.height };
    }

    /**
     * Damages the character if the boss attack hits it.
     */
    checkBossAttack() {
        let w = this.world;
        let boss = w.endboss;
        if (!boss || !boss.attackHitReady) return;
        boss.attackHitReady = false;
        if (w.character.isDead()) return;
        if (w.character.isCollidingWithArea(this.getBossHitArea(boss)) && w.character.hit()) {
            this.damageCharacter(w.bossDamage, boss);
        }
    }

    /**
     * Calculates the area around the boss that its attack reaches.
     * @param {Endboss} boss - The end boss.
     * @returns {{x: number, y: number, width: number, height: number}} The area.
     */
    getBossHitArea(boss) {
        let b = boss.getHitbox();
        let r = boss.hitReach;
        return { x: b.x - r, y: b.y - r, width: b.width + 2 * r, height: b.height + 2 * r };
    }

    /**
     * Creates a bubble when the character has finished its shot animation.
     */
    checkThrowObjects() {
        let w = this.world;
        let c = w.character;
        if (!c.shotReady) return;
        c.shotReady = false;
        let poisoned = c.shootPoisoned;
        let direction = c.otherDirection ? -1 : 1;
        let x = c.otherDirection ? c.x : c.x + c.width - 40;
        let y = c.y + c.height / 2;
        w.bubbles.push(new Bubble(x, y, direction, poisoned));
        if (poisoned) this.usePoisonShot();
    }

    /**
     * Counts a poison shot and uses up a potion after enough shots.
     */
    usePoisonShot() {
        let w = this.world;
        w.poisonShotsUsed++;
        if (w.poisonShotsUsed >= w.shotsPerPotion) {
            w.poisonShotsUsed = 0;
            w.potionsCollected--;
            w.potionBar.setPercentage(w.potionsCollected / w.maxPotions * 100);
        }
    }

    /**
     * Applies poison damage to every poisoned enemy whose tick is due.
     */
    applyPoisonDamage() {
        let w = this.world;
        w.enemies.forEach(enemy => {
            if (enemy.isDead() || !enemy.poisonTickDue(w.poisonTickInterval)) return;
            playSound(poisonDamageSound);
            if (enemy instanceof Enemy) enemy.takeDamage(w.poisonDamage, w.character);
            if (enemy instanceof Endboss) enemy.takeDamage(w.poisonDamage);
        });
    }

    /**
     * Checks all bubbles for hits and removes bubbles that hit or have expired.
     */
    updateBubbles() {
        let w = this.world;
        w.bubbles = w.bubbles.filter(bubble => {
            let target = w.enemies.find(enemy => !enemy.isDead() && bubble.isColliding(enemy));
            this.applyBubbleHit(bubble, target);
            let expired = Date.now() - bubble.spawnTime > bubble.lifeTime;
            let remove = target !== undefined || expired;
            if (remove) bubble.stop();
            return !remove;
        });
    }

    /**
     * Damages the target hit by a bubble and poisons it if the bubble is poisoned.
     * @param {Bubble} bubble - The bubble.
     * @param {Enemy|Jellyfish|Endboss|undefined} target - The enemy that was hit.
     */
    applyBubbleHit(bubble, target) {
        let w = this.world;
        if (target instanceof Enemy) target.takeDamage(w.bubbleDamage, w.character);
        if (target instanceof Jellyfish) target.takeDamage(w.bubbleDamage, bubble.direction);
        if (target instanceof Endboss && bubble.isPoisoned) target.takeDamage(w.bubbleDamage);
        if (target && bubble.isPoisoned) target.applyPoison(w.poisonDuration);
    }
}