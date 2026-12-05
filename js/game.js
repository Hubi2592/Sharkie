let canvas;
let ctx;
let world;
let keyboard = new Keyboard();

const titleMusic = new Audio('./audio/837957__silverillusionist__ancient-waters-title-screen-theme.wav');
const gameMusic = new Audio('./audio/514800__mrthenoronha__water-game-theme-loop-2.wav');
const gameOverSound = new Audio('./audio/878327__qvantor__8-bit-game-over.wav');
const victorySound = new Audio('./audio/275104__tuudurt__piglevelwin2.mp3');
const slapSound = new Audio('./audio/880540__cat-fox_alex__slap_rubber-6_raw.wav');
const bubbleSound = new Audio('./audio/875059__cb9382__bubble-pop.flac');
titleMusic.loop = true;
gameMusic.loop = true;
titleMusic.volume = 1.0; 
gameMusic.volume = 0.4;
victorySound.volume = 0.5;
gameOverSound.volume = 0.5;
slapSound.volume = 1.0;
bubbleSound.volume = 0.3;

function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

let gameStarted = false;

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

let muted = localStorage.getItem('muted') === 'true';
const allAudio = [titleMusic, gameMusic, slapSound, bubbleSound];
allAudio.forEach(audio => audio.muted = muted);

function updateMuteButton() {
    document.getElementById('muteButton').textContent = muted ? 'Ton: aus' : 'Ton: an';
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

function toggleControls() {
    document.getElementById('controls').classList.toggle('hidden');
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
    playSound(gameOverSound);
}

function showVictory() {
    document.getElementById('victoryScreen').classList.remove('hidden');
    playSound(victorySound);
    setTimeout(() => {
        document.getElementById('victoryRestartButton').classList.remove('hidden');
    }, 3000);
    gameMusic.pause();
}

function restartGame() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    document.getElementById('victoryScreen').classList.add('hidden');
    document.getElementById('victoryRestartButton').classList.add('hidden');
    world.stop();
    gameMusic.currentTime = 0;
    gameMusic.play();
    init();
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