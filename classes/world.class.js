/**
 * The game world. Owns the game state and runs the draw loop.
 * Spawning, combat and game rules are handled by helper classes.
 * @class
 */
class World {
    statusBar = new StatusBar('health');
    potionBar = new StatusBar('potion');
    coinBar = new StatusBar('coin');
    character = new Character();
    enemies = level1.enemies;
    backgroundObjects = level1.backgroundObjects;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    lastCharacterX = this.character.x;
    tileWidth = 1900;
    nextTileIndex = 2;
    maxTiles = Infinity;
    nextEnemySpawnX = 1900;
    enemySpawnDistance = 800;
    bubbles = [];
    collectibles = [];
    nextCollectibleSpawnX = 800;
    collectibleSpawnDistance = 400;
    coinsCollected = 0;
    potionsCollected = 0;
    maxPotions = 5;
    slapDamage = 50;
    bubbleDamage = 25;
    slapReach = 120;
    endboss = null;
    bossSpawnCoins = 10;
    bossDamage = 20;
    poisonShotsUsed = 0;
    shotsPerPotion = 2;
    poisonIndicator = new PoisonIndicator();
    poisonDuration = 3500;       // milliseconds
    poisonTickInterval = 1000;   // milliseconds
    poisonDamage = 15;           // per tick
    gameOverTimer = null;
    victoryTimer = null;
    running = true;
    gameEnded = false;
    heartDropChance = 0.2;
    showHitboxes = false;

    /**
     * Creates the world, connects the helper classes and starts the draw loop.
     * @param {HTMLCanvasElement} canvas - The game canvas.
     * @param {Keyboard} keyboard - The keyboard state.
     */
    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.ctx = canvas.getContext("2d");
        this.character.world = this;
        this.spawner = new WorldSpawner(this);
        this.combat = new WorldCombat(this);
        this.rules = new WorldRules(this);
        this.draw();
    }

    /**
     * Moves the camera when the character leaves the middle third of the screen.
     */
    updateCamera() {
        let screenX = this.character.x + this.character.width / 2 + this.camera_x;
        let third = this.canvas.width / 3;
        let moved = this.character.x - this.lastCharacterX;
        if (screenX > third * 2 && moved > 0) {
            this.camera_x -= moved;
        } else if (screenX < third && moved < 0) {
            this.camera_x -= moved;
        }
        this.camera_x = Math.min(0, this.camera_x);
        this.lastCharacterX = this.character.x;
    }

    /**
     * Runs one frame: updates the game, draws it and plans the next frame.
     */
    draw() {
        if (!this.running) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.updateGame();
        this.renderFrame();
        requestAnimationFrame(() => this.draw());
        this.moveCharacter();
        this.limitCharacter();
    }

    /**
     * Updates the whole game state for one frame.
     */
    updateGame() {
        this.updateSpawning();
        this.updateInteractions();
        this.updateBossAndEnd();
        this.updateEffects();
    }

    /**
     * Updates camera, background and spawning, and removes far away enemies.
     */
    updateSpawning() {
        this.updateCamera();
        this.spawner.extendBackground();
        this.spawner.spawnEnemies();
        this.spawner.spawnCollectibles();
        this.spawner.removeOffscreenEnemies();
    }

    /**
     * Handles awareness, collisions, collecting and the character's attacks.
     */
    updateInteractions() {
        this.combat.updateEnemyAwareness();
        this.combat.checkCollisions();
        this.rules.checkCollectibles();
        this.combat.checkThrowObjects();
        this.combat.checkSlapHit();
    }

    /**
     * Handles the end boss and the end of the game.
     */
    updateBossAndEnd() {
        this.spawner.spawnEndboss();
        this.combat.checkBossAttack();
        this.rules.checkGameOver();
        this.rules.checkVictory();
    }

    /**
     * Updates bubbles, poison damage and enemy loot.
     */
    updateEffects() {
        this.combat.updateBubbles();
        this.combat.applyPoisonDamage();
        this.spawner.spawnEnemyLoot();
    }

    /**
     * Draws the world objects and the status bars.
     */
    renderFrame() {
        this.renderWorld();
        this.renderHud();
    }

    /**
     * Draws all objects that move with the camera.
     */
    renderWorld() {
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToCanvas(this.backgroundObjects);
        this.addObjectsToCanvas([this.character]);
        this.addObjectsToCanvas(this.enemies);
        this.drawPoisonIndicators();
        this.addObjectsToCanvas(this.collectibles);
        this.addObjectsToCanvas(this.bubbles);
        this.ctx.translate(-this.camera_x, 0);
    }

    /**
     * Draws the status bars and the coin count on a fixed position.
     */
    renderHud() {
        this.addToCanvas(this.statusBar);
        this.addToCanvas(this.potionBar);
        this.addToCanvas(this.coinBar);
        this.coinBar.drawText(this.ctx);
    }

    /**
     * Draws the poison symbol above every living poisoned enemy.
     */
    drawPoisonIndicators() {
        this.enemies.forEach(enemy => {
            if (enemy.isDead() || !enemy.isPoisoned()) return;
            this.poisonIndicator.showAbove(enemy);
            this.addToCanvas(this.poisonIndicator);
        });
    }

    /**
     * Moves the character according to the pressed keys.
     * A dead or hurt character cannot move.
     */
    moveCharacter() {
        if (this.character.isDead() || this.character.isHurt()) return;
        let k = this.keyboard;
        if (k.LEFT) this.character.swimLeft();
        if (k.RIGHT) this.character.swimRight();
        if (k.UP) this.character.swimUp();
        if (k.DOWN) this.character.swimDown();
    }

    /**
     * Keeps the character inside the left border and the vertical limits.
     */
    limitCharacter() {
        let c = this.character;
        c.x = Math.max(0, c.x);
        c.y = Math.max(-90, Math.min(c.y, this.canvas.height - c.height + 30));
    }

    /**
     * Draws a list of objects.
     * @param {DrawableObject[]} objects - The objects to draw.
     */
    addObjectsToCanvas(objects) {
        objects.forEach(object => {
            this.addToCanvas(object);
        });
    }

    /**
     * Draws one object, mirrored if it faces the other direction.
     * Also draws its hitbox frame if showHitboxes is true.
     * @param {DrawableObject} mo - The object to draw.
     */
    addToCanvas(mo) {
        if (mo.otherDirection) {
            this.drawMirrored(mo);
        } else {
            this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
        }
        if (this.showHitboxes) {
            mo.drawFrame(this.ctx);
        }
    }

    /**
     * Draws an object flipped horizontally.
     * @param {DrawableObject} mo - The object to draw.
     */
    drawMirrored(mo) {
        this.ctx.save();
        this.ctx.translate(mo.x + mo.width, 0);
        this.ctx.scale(-1, 1);
        this.ctx.drawImage(mo.img, 0, mo.y, mo.width, mo.height);
        this.ctx.restore();
    }

    /**
     * Stops the draw loop, all timers and all intervals of the objects.
     */
    stop() {
        this.running = false;
        clearTimeout(this.gameOverTimer);
        clearTimeout(this.victoryTimer);
        this.character.stop();
        this.enemies.forEach(enemy => enemy.stop());
        this.bubbles.forEach(bubble => bubble.stop());
        this.collectibles.forEach(item => item.stop());
    }
}