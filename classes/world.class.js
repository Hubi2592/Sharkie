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
camera_x =0;
lastCharacterX = this.character.x;
tileWidth =1900;
nextTileIndex =2;
maxTiles = Infinity;
nextEnemySpawnX =1900;
enemySpawnDistance = 600;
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
bossSpawnCoins = 5;
bossDamage = 20;
poisonShotsUsed = 0;
shotsPerPotion = 2;
poisonIndicator = new PoisonIndicator();
poisonDuration = 3500;   // Millisekunden
poisonTickInterval = 1000;   // Millisekunden
poisonDamage = 15;   // pro Tick
gameOverTimer = null;
running = true;
gameEnded = false;
heartDropChance = 0.2;
showHitboxes = false;



    constructor(canvas, keyboard) {
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.ctx = canvas.getContext("2d");
        this.character.world = this;
        this.draw();
    }

   extendBackground() {
    let visibleRight = -this.camera_x + this.canvas.width;
    while (this.nextTileIndex < this.maxTiles &&
           visibleRight + this.tileWidth > this.nextTileIndex * this.tileWidth) {
        this.addBackgroundTile(this.nextTileIndex);
        this.nextTileIndex++;
    }
    }

    addBackgroundTile(index) {
    let x = index * this.tileWidth;
    let variant = index % 2 === 0 ? 'D1' : 'D2';
    let light = index % 2 === 0 ? '1' : '2';
    let base = 'img/3. Background/Layers/';
    this.backgroundObjects.push(
        new BackgroundObject(`${base}5. Water/${variant}.png`, x),
        new BackgroundObject(`${base}3.Fondo 1/${variant}.png`, x),
        new BackgroundObject(`${base}4.Fondo 2/${variant}.png`, x),
        new BackgroundObject(`${base}2. Floor/${variant}.png`, x),
        new BackgroundObject(`${base}1. Light/${light}.png`, x)
        );
    }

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

    spawnEnemies() {
        if (this.character.x > this.nextEnemySpawnX) {
            let spawnX = -this.camera_x + this.canvas.width + 100;

            if (Math.random() < 0.3) {
                let y = 50 + Math.random() * (this.canvas.height - 300);
                this.enemies.push(new Jellyfish(spawnX, y));
            } else {
                this.enemies.push(new Enemy(spawnX));
            }

            this.nextEnemySpawnX += this.enemySpawnDistance;
        }
    }
    spawnCollectibles() {
        if (this.character.x > this.nextCollectibleSpawnX) {
            let spawnX = -this.camera_x + this.canvas.width + 100;

            if (Math.random() < 0.7) {
                let y = 100 + Math.random() * (this.canvas.height - 400);
                this.collectibles.push(new Coin(spawnX, y));
            } else {
                let groundY = this.canvas.height - 80;   // Schätzwert, wie vorher
                this.collectibles.push(new Potion(spawnX, groundY));
            }

            this.nextCollectibleSpawnX += this.collectibleSpawnDistance;
        }
    }

    spawnEnemyLoot() {
        this.enemies.forEach(enemy => {
            if (enemy instanceof Enemy && enemy.isDead() && !enemy.lootDropped) {
                let x = enemy.x + enemy.width / 2;
                let y = enemy.y + enemy.height / 2;

                if (Math.random() < this.heartDropChance) {
                    this.collectibles.push(new Heart(x, y));
                } else {
                    this.collectibles.push(new Coin(x, y));
                }

                enemy.lootDropped = true;
            }
        });
    }

    spawnEndboss() {
        if (this.endboss || this.coinsCollected < this.bossSpawnCoins) return;
        let x = -this.camera_x + this.canvas.width - 450;   // sichtbar am rechten Bildrand
        this.endboss = new Endboss(x);
        this.endboss.target = this.character;
        this.enemies.push(this.endboss);
        startBossMusic();
    }

    checkCollectibles() {
        if (this.character.isDead()) return;

        this.collectibles = this.collectibles.filter(item => {
            if (!this.character.isColliding(item)) return true;

            if (item instanceof Potion) {
                if (this.potionsCollected >= this.maxPotions) return true;

                this.potionsCollected++;
                this.potionBar.setPercentage(
                    this.potionsCollected / this.maxPotions * 100
                );
            }

            if (item instanceof Coin) {
                this.coinsCollected++;
                this.coinBar.setCount(this.coinsCollected);
            }

            if (item instanceof Heart) {
                if (this.character.health >= 100) return true;

                this.character.health = Math.min(
                    100,
                    this.character.health + item.healAmount
                );

                this.statusBar.setPercentage(this.character.health);
            }

            item.stop();
            return false;
        });
    }

    checkSlapHit() {
        if (!this.character.slapReady) return;
        this.character.slapReady = false;

        let box = this.character.getHitbox();
        let x = this.character.otherDirection ? box.x - this.slapReach : box.x + box.width - 20;
        let area = { x: x, y: box.y, width: this.slapReach + 20, height: box.height };

        this.enemies.forEach(enemy => {
            if (enemy instanceof Enemy && enemy.isCollidingWithArea(area)) {
                enemy.takeDamage(this.slapDamage, this.character, 8);
            }
        });
    }

    checkBossAttack() {
        let boss = this.endboss;
        if (!boss || !boss.attackHitReady) return;
        boss.attackHitReady = false;
        if (this.character.isDead()) return;

        let b = boss.getHitbox();
        let r = boss.hitReach;
        let area = { x: b.x - r, y: b.y - r, width: b.width + 2 * r, height: b.height + 2 * r };
        if (this.character.isCollidingWithArea(area) && this.character.hit()) {
            this.character.health -= this.bossDamage;
            this.statusBar.setPercentage(this.character.health);
            this.character.knockback(boss);
        }
    }

    removeOffscreenEnemies() {
        this.enemies = this.enemies.filter(enemy => {
            if (enemy instanceof Endboss || enemy instanceof Jellyfish) return true;
            let deadGone =
            (enemy instanceof Enemy && enemy.isDead() && enemy.y > this.canvas.height) ||
            (enemy instanceof Jellyfish && enemy.isDead() && enemy.y + enemy.height < 0);
        let gone = deadGone || enemy.x + enemy.width < -this.camera_x - 2000;
            if (gone) enemy.stop();
            return !gone;
        });
    }

    checkCollisions() {
        if (this.character.isDead()) return;
        this.enemies.forEach(enemy => {
            if (enemy.isDead()) return;
            if (this.character.isColliding(enemy) && this.character.hit()) {
                this.character.health -= 20;
                this.statusBar.setPercentage(this.character.health);
                this.character.knockback(enemy);
                console.log('Treffer', enemy);
                console.log('Health', this.character.health )
            }
        });
    }

    updateEnemyAwareness() {
        this.enemies.forEach(enemy => {
            if (enemy instanceof Jellyfish || enemy instanceof Enemy) {
                enemy.nearby = enemy.distanceTo(this.character) < enemy.alertRange;
            }
        });
    }

    checkThrowObjects() {
        if (!this.character.shotReady) return;
        this.character.shotReady = false;

        let c = this.character;
        let poisoned = c.shootPoisoned;
        let direction = c.otherDirection ? -1 : 1;
        let x = c.otherDirection ? c.x : c.x + c.width - 40;
        let y = c.y + c.height / 2;
        this.bubbles.push(new Bubble(x, y, direction, poisoned));

        if (poisoned) this.usePoisonShot();
    }

    usePoisonShot() {
        this.poisonShotsUsed++;
        if (this.poisonShotsUsed >= this.shotsPerPotion) {
            this.poisonShotsUsed = 0;
            this.potionsCollected--;
            this.potionBar.setPercentage(this.potionsCollected / this.maxPotions * 100);
        }
    }

    drawPoisonIndicators() {
        this.enemies.forEach(enemy => {
            if (enemy.isDead() || !enemy.isPoisoned()) return;
            this.poisonIndicator.showAbove(enemy);
            this.addToCanvas(this.poisonIndicator);
        });
    }

        applyPoisonDamage() {
        this.enemies.forEach(enemy => {
           
            if (enemy.isDead() || !enemy.poisonTickDue(this.poisonTickInterval)) return;
            playSound(poisonDamageSound);
            if (enemy instanceof Enemy) enemy.takeDamage(this.poisonDamage, this.character);
            if (enemy instanceof Endboss) enemy.takeDamage(this.poisonDamage);
        });
    }

    updateBubbles() {
        this.bubbles = this.bubbles.filter(bubble => {
            let target = this.enemies.find(enemy => !enemy.isDead() && bubble.isColliding(enemy));
            if (target instanceof Enemy) target.takeDamage(this.bubbleDamage, this.character);
            if (target instanceof Jellyfish) target.takeDamage(this.bubbleDamage, bubble.direction);
            if (target instanceof Endboss) target.takeDamage(this.bubbleDamage);
            if (target && bubble.isPoisoned) target.applyPoison(this.poisonDuration);
            let expired = Date.now() - bubble.spawnTime > bubble.lifeTime;
            let remove = target !== undefined || expired;
            if (remove) bubble.stop();
            return !remove;
        });
    }

    checkGameOver() {
        if (this.gameEnded || !this.character.isDead()) return;
        this.gameEnded = true;
        this.gameOverTimer = setTimeout(showGameOver, 2000);
    }

    checkVictory() {
        if (this.gameEnded || !this.endboss || !this.endboss.deathAnimationDone) return;
        this.gameEnded = true;
        this.victoryTimer = setTimeout(() => {
            showVictory();
        }, 1000);
    }

    stop() {
        this.running = false;
        clearTimeout(this.gameOverTimer);
        clearTimeout(this.victoryTimer);
        this.character.stop();
        this.enemies.forEach(enemy => enemy.stop());
        this.bubbles.forEach(bubble => bubble.stop());
        this.collectibles.forEach(item => item.stop());
    }

    
    draw() {
        if (!this.running) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.updateCamera();
        this.extendBackground();
        this.spawnEnemies();
        this.spawnCollectibles();
        this.removeOffscreenEnemies();
        this.updateEnemyAwareness();
        this.checkCollisions();
        this.checkCollectibles();
        this.checkThrowObjects();
        this.checkSlapHit();
        this.spawnEndboss();
        this.checkBossAttack();
        this.checkGameOver();
        this.checkVictory();
        this.updateBubbles();
        this.applyPoisonDamage();
        this.spawnEnemyLoot();
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToCanvas(this.backgroundObjects);
        this.addObjectsToCanvas([this.character]);
        this.addObjectsToCanvas(this.enemies);
        this.drawPoisonIndicators();
        this.addObjectsToCanvas(this.collectibles);
        this.addObjectsToCanvas(this.bubbles);
        this.ctx.translate(-this.camera_x, 0);
        this.addToCanvas(this.statusBar);
        this.addToCanvas(this.potionBar);
        this.addToCanvas(this.coinBar);
        this.coinBar.drawText(this.ctx);

            let self = this;
         requestAnimationFrame(function() {
            self.draw();
        });
        if (!this.character.isDead() &&!this.character.isHurt()){
            if (this.keyboard.LEFT) {
                this.character.swimLeft();
            }
            if (this.keyboard.RIGHT) {
                this.character.swimRight();
            }
            if (this.keyboard.UP) {
                this.character.swimUp();
            }
            if (this.keyboard.DOWN) {
                this.character.swimDown();
            }
        }    
        this.character.x =Math.max(0, this.character.x);
        this.character.y =Math.max(-90, Math.min(this.character.y, this.canvas.height - this.character.height + 30));
    }

    addObjectsToCanvas(objects) {
        objects.forEach(object => {
            this.addToCanvas(object);
        });
    }

    addToCanvas(mo) {
    if (mo.otherDirection) {
        this.ctx.save();
        this.ctx.translate(mo.x + mo.width, 0);
        this.ctx.scale(-1, 1);
        this.ctx.drawImage(mo.img, 0, mo.y, mo.width, mo.height);
        this.ctx.restore();
    } else {
        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
    }
    
       if (this.showHitboxes) {
            mo.drawFrame(this.ctx);
        }
    }

}