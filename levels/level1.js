/** @type {Level} */
let level1;

/**
 * Creates the first level: no enemies at the start (they spawn while the
 * character swims right) and the first two background tiles.
 * @returns {Level} The new level.
 */
function createLevel1() {
    return new Level([], [...createFirstTile(), ...createSecondTile()]);
}

/**
 * Creates the layers of the first background tile, including the left barrier.
 * @returns {BackgroundObject[]} The layers in drawing order.
 */
function createFirstTile() {
    return [
        new BackgroundObject('img/3. Background/Layers/5. Water/D1.png', 0),
        new BackgroundObject('img/3. Background/Layers/3.Fondo 1/D1.png', 0),
        new BackgroundObject('img/3. Background/Layers/4.Fondo 2/D1.png', 0),
        new BackgroundObject('img/3. Background/Layers/2. Floor/D1.png', 0),
        new BackgroundObject('img/3. Background/Barrier/3.png', -200, 300, 1000),
        new BackgroundObject('img/3. Background/Layers/1. Light/1.png', 0)
    ];
}

/**
 * Creates the layers of the second background tile.
 * @returns {BackgroundObject[]} The layers in drawing order.
 */
function createSecondTile() {
    return [
        new BackgroundObject('img/3. Background/Layers/5. Water/D2.png', 1900),
        new BackgroundObject('img/3. Background/Layers/3.Fondo 1/D2.png', 1900),
        new BackgroundObject('img/3. Background/Layers/4.Fondo 2/D2.png', 1900),
        new BackgroundObject('img/3. Background/Layers/2. Floor/D2.png', 1900),
        new BackgroundObject('img/3. Background/Layers/1. Light/2.png', 1900)
    ];
}