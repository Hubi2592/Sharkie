/**
 * A status bar on the screen: health, poison bubbles or coin counter.
 * @class
 * @extends DrawableObject
 */
class StatusBar extends DrawableObject {
    healthImages = [
        'img/4. Marcadores/green/Life/100_  copia 2.png',
        'img/4. Marcadores/green/Life/80_  copia 3.png',
        'img/4. Marcadores/green/Life/60_  copia 3.png',
        'img/4. Marcadores/green/Life/40_  copia 3.png',
        'img/4. Marcadores/green/Life/20_ copia 4.png',
        'img/4. Marcadores/green/Life/0_  copia 3.png'
    ];

    potionImages = [
        'img/4. Marcadores/green/poisoned bubbles/100_ copia 3.png',
        'img/4. Marcadores/green/poisoned bubbles/80_ copia 2.png',
        'img/4. Marcadores/green/poisoned bubbles/60_ copia 2.png',
        'img/4. Marcadores/green/poisoned bubbles/40_ copia 2.png',
        'img/4. Marcadores/green/poisoned bubbles/20_ copia 3.png',
        'img/4. Marcadores/green/poisoned bubbles/0_ copia 2.png'
    ];

    coinImage = 'img/4. Marcadores/green/100_ copia 6.png';

    percentage = 100;
    coinCounter = 0;

    /**
     * Creates a status bar of the given type.
     * @param {string} [type='health'] - One of health, potion, coin.
     */
    constructor(type = 'health') {
        super();
        this.type = type;
        this.x = 10;
        if (type === 'coin') {
            this.initCoinBar();
        } else {
            this.initValueBar(type);
        }
    }

    /**
     * Sets up the coin counter: coin image, position and size.
     */
    initCoinBar() {
        this.loadImage(this.coinImage);
        this.y = 250;
        this.width = 80;
        this.height = 80;
    }

    /**
     * Sets up a bar that shows a percentage (health or potion).
     * @param {string} type - Either health or potion.
     */
    initValueBar(type) {
        this.images = type === 'potion' ? this.potionImages : this.healthImages;
        this.loadImages(this.images);
        this.y = type === 'potion' ? 130 : 10;
        this.width = 400;
        this.height = 120;
        this.setPercentage(type === 'potion' ? 0 : 100);
    }

    /**
     * Sets the percentage and shows the matching image.
     * @param {number} percentage - A value from 0 to 100.
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.images[this.resolveImageIndex()];
        this.img = this.imgCache[path];
    }

    /**
     * Sets the number shown next to the coin.
     * @param {number} coinCounter - The number of collected coins.
     */
    setCount(coinCounter) {
        this.coinCounter = coinCounter;
    }

    /**
     * Draws the coin count as text next to the coin image. Other types draw nothing.
     * @param {CanvasRenderingContext2D} ctx - The canvas context.
     */
    drawText(ctx) {
        if (this.type !== 'coin') return;
        ctx.save();
        ctx.font = '48px Arial';
        ctx.fillStyle = 'white';
        ctx.textBaseline = 'middle';
        ctx.fillText('x ' + this.coinCounter, this.x + this.width + 10, this.y + this.height / 2);
        ctx.restore();
    }

    /**
     * Maps the percentage to the index of the matching image.
     * @returns {number} An index from 0 (100 percent) to 5 (0 percent).
     */
    resolveImageIndex() {
        if (this.percentage >= 100) return 0;
        if (this.percentage >= 80) return 1;
        if (this.percentage >= 60) return 2;
        if (this.percentage >= 40) return 3;
        if (this.percentage > 0) return 4;
        return 5;
    }
}