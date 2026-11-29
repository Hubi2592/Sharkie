class Heart extends Collectible {

    healAmount = 20;
    baseSize = 100;
    pulseSpeed = 4;
    pulseAmount = 0.25;

    constructor(x, y) {
        super(x, y);
        this.loadImage("img/4. Marcadores/green/100_  copia 3.png");

        this.width = this.baseSize;
        this.height = this.baseSize;

        this.centerX = x + this.baseSize / 2;
        this.centerY = y + this.baseSize / 2;

        this.animate();
    }

    animate() {
        this.animationInterval = setInterval(() => {
            this.pulse();
        }, 1000 / 60);
    }

    pulse() {
        let scale = 1 - this.pulseAmount *
            (1 - Math.cos(Date.now() / 1000 * this.pulseSpeed)) / 2;

        this.width = this.baseSize * scale;
        this.height = this.baseSize * scale;

        this.x = this.centerX - this.width / 2;
        this.y = this.centerY - this.height / 2;
    }

    stop() {
        clearInterval(this.animationInterval);
    }
}