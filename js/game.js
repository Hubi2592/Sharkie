let canvas;
let ctx;
let world;
let keyboard = new Keyboard();

const titleMusic = new Audio('./audio/837957__silverillusionist__ancient-waters-title-screen-theme.wav');
const gameMusic = new Audio('./audio/playlistsons-surf-a-wave-327974.mp3');
const gameOverSound = new Audio('./audio/878327__qvantor__8-bit-game-over.wav');
const victorySound = new Audio('./audio/275104__tuudurt__piglevelwin2.mp3');
const slapSound = new Audio('./audio/880540__cat-fox_alex__slap_rubber-6_raw.wav');
const bubbleSound = new Audio('./audio/875059__cb9382__bubble-pop.flac');
const bossMusic = new Audio('./audio/511138__kradziej__rekintudu.wav');
const splashSound = new Audio('./audio/807962__logicogonist__splash-1b.wav');
const poisonDamageSound = new Audio('./audio/poison_damage.wav');
const snoringSound = new Audio('./audio/sharkie_snore_underwater.wav');

titleMusic.loop = true;
gameMusic.loop = true;
bossMusic.loop = true;
snoringSound.loop = true;

titleMusic.volume = 1.0;
gameMusic.volume = 0.4;
bossMusic.volume = 0.4;
victorySound.volume = 0.5;
gameOverSound.volume = 0.5;
slapSound.volume = 1.0;
bubbleSound.volume = 0.3;
splashSound.volume = 0.5;
poisonDamageSound.volume = 0.5;
snoringSound.volume = 0.5;
let gameStarted = false;
let muted = localStorage.getItem('muted') === 'true';

const allAudio = [
    titleMusic, gameMusic, bossMusic,
    gameOverSound, victorySound,
    slapSound, bubbleSound, splashSound, poisonDamageSound, snoringSound
];
allAudio.forEach(audio => audio.muted = muted);

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

function startTitleMusic() {
    titleMusic.play().catch(() => {
        // Der Browser blockiert den Ton: bei der ersten Eingabe erneut versuchen
        const retry = () => {
            if (!gameStarted) titleMusic.play();
        };
        window.addEventListener('pointerdown', retry, { once: true });
        window.addEventListener('keydown', retry, { once: true });
    });
}

startTitleMusic();

function updateMuteButton() {
    document.getElementById('muteButton').textContent = muted ? 'Ton: aus' : 'Ton: an';
}

function startBossMusic() {
    gameMusic.pause();
    splashSound.addEventListener('ended', () => {
        bossMusic.currentTime = 0;
        bossMusic.play();
    }, { once: true });
    playSound(splashSound);
}

function toggleMute() {
    muted = !muted;
    localStorage.setItem('muted', muted);
    allAudio.forEach(audio => audio.muted = muted);
    updateMuteButton();
    document.getElementById('muteButton').blur();
}

window.addEventListener('DOMContentLoaded', updateMuteButton);

function init() {
    level1 = createLevel1();
    canvas = document.getElementById("gameCanvas");
    world = new World(canvas, keyboard);
    ctx = canvas.getContext("2d");
    console.log("My character is:", world.character);
}

function startGame() {
    document.getElementById('startScreen').classList.add('hidden');
    gameStarted = true;
    titleMusic.pause();
    titleMusic.currentTime = 0;
    gameMusic.currentTime = 0;
    gameMusic.play();
    init();
}

function toggleFullScreen() {
    let container = document.getElementById('gameContainer');
    if (!document.fullscreenElement) {
        container.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

function showGameOver() {
    document.getElementById('gameOverScreen').classList.remove('hidden');
    gameMusic.pause();
    bossMusic.pause();
    playSound(gameOverSound);
}

function showVictory() {
    document.getElementById('victoryScreen').classList.remove('hidden');
    gameMusic.pause();
    bossMusic.pause();
    playSound(victorySound);
    setTimeout(() => {
        document.getElementById('victoryButtons').classList.remove('hidden');
    }, 3000);
}

function restartGame() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    document.getElementById('victoryScreen').classList.add('hidden');
    document.getElementById('victoryButtons').classList.add('hidden');
    world.stop();
    bossMusic.pause();
    bossMusic.currentTime = 0;
    gameMusic.currentTime = 0;
    gameMusic.play();
    init();
}

function backToMenu() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    document.getElementById('victoryScreen').classList.add('hidden');
    document.getElementById('victoryButtons').classList.add('hidden');
    world.stop();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    gameMusic.pause();
    gameMusic.currentTime = 0;
    bossMusic.pause();
    bossMusic.currentTime = 0;

    gameStarted = false;
    document.getElementById('startScreen').classList.remove('hidden');
    titleMusic.currentTime = 0;
    titleMusic.play().catch(() => {});
}

function openControls() {
    document.getElementById('controlsOverlay').classList.remove('hidden');
}

function closeControls() {
    document.getElementById('controlsOverlay').classList.add('hidden');
}

window.addEventListener('keydown', (event) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(event.key)) {
        event.preventDefault();
    }
    if (event.key === 'ArrowLeft') keyboard.LEFT = true;
    if (event.key === 'ArrowRight') keyboard.RIGHT = true;
    if (event.key === 'ArrowUp') keyboard.UP = true;
    if (event.key === 'ArrowDown') keyboard.DOWN = true;
    if (event.key === ' ') keyboard.SPACE = true;
    if (event.key.toLowerCase() === 'd') keyboard.D = true;
    if (event.key === 'Escape') closeControls();
});

window.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowLeft') keyboard.LEFT = false;
    if (event.key === 'ArrowRight') keyboard.RIGHT = false;
    if (event.key === 'ArrowUp') keyboard.UP = false;
    if (event.key === 'ArrowDown') keyboard.DOWN = false;
    if (event.key === ' ') keyboard.SPACE = false;
    if (event.key.toLowerCase() === 'd') keyboard.D = false;
});