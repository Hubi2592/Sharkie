/** @type {HTMLCanvasElement} */
let canvas;
/** @type {CanvasRenderingContext2D} */
let ctx;
/** @type {World} */
let world;
let keyboard = new Keyboard();

const titleMusic = new Audio('./audio/837957__silverillusionist__ancient-waters-title-screen-theme.mp3');
const gameMusic = new Audio('./audio/playlistsons-surf-a-wave-327974.mp3');
const gameOverSound = new Audio('./audio/878327__qvantor__8-bit-game-over.mp3');
const victorySound = new Audio('./audio/275104__tuudurt__piglevelwin2.mp3');
const slapSound = new Audio('./audio/880540__cat-fox_alex__slap_rubber-6_raw.wav');
const bubbleSound = new Audio('./audio/875059__cb9382__bubble-pop.flac');
const bossMusic = new Audio('./audio/511138__kradziej__rekintudu.mp3');
const splashSound = new Audio('./audio/807962__logicogonist__splash-1b.mp3');
const poisonDamageSound = new Audio('./audio/poison_damage.wav');
const snoringSound = new Audio('./audio/sharkie_snore_underwater.mp3');
const hurtSound = new Audio('./audio/character_hurt.wav');

const allAudio = [
    titleMusic, gameMusic, bossMusic,
    gameOverSound, victorySound,
    slapSound, bubbleSound, splashSound, poisonDamageSound, snoringSound, hurtSound
];

let gameStarted = false;
let muted = localStorage.getItem('muted') === 'true';

setAudioLoops();
setAudioVolumes();
setAudioPreload();
applyMute();
startTitleMusic();


// ==================== Audio ====================

/**
 * Sets which sounds repeat endlessly.
 */
function setAudioLoops() {
    titleMusic.loop = true;
    gameMusic.loop = true;
    bossMusic.loop = true;
    snoringSound.loop = true;
}

/**
 * Sets the volume of every sound.
 */
function setAudioVolumes() {
    titleMusic.volume = 0.3;
    gameMusic.volume = 0.3;
    bossMusic.volume = 0.3;
    victorySound.volume = 0.3;
    gameOverSound.volume = 0.3;
    slapSound.volume = 0.3;
    bubbleSound.volume = 0.3;
    splashSound.volume = 0.3;
    poisonDamageSound.volume = 0.3;
    snoringSound.volume = 0.5;
    hurtSound.volume = 0.5;
}

/**
 * Makes sounds that are only needed late in the game load on demand.
 */
function setAudioPreload() {
    bossMusic.preload = 'none';
    victorySound.preload = 'none';
}

/**
 * Applies the current mute state to all sounds.
 */
function applyMute() {
    allAudio.forEach(audio => audio.muted = muted);
}

/**
 * Plays a sound from the start.
 * @param {HTMLAudioElement} sound - The sound to play.
 */
function playSound(sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

/**
 * Stops a sound and rewinds it to the start.
 * @param {HTMLAudioElement} sound - The sound to stop.
 */
function stopMusic(sound) {
    sound.pause();
    sound.currentTime = 0;
}

/**
 * Starts the title music. If the browser blocks it, it retries on the first input.
 */
function startTitleMusic() {
    titleMusic.play().catch(() => retryTitleMusicOnInput());
}

/**
 * Starts the title music on the first click, tap or key press.
 */
function retryTitleMusicOnInput() {
    const retry = () => {
        if (!gameStarted) titleMusic.play();
    };
    window.addEventListener('pointerdown', retry, { once: true });
    window.addEventListener('keydown', retry, { once: true });
}

/**
 * Starts the game music from the beginning.
 */
function startGameMusic() {
    gameMusic.currentTime = 0;
    gameMusic.play();
}

/**
 * Pauses the game music and the boss music.
 */
function pauseGameMusic() {
    gameMusic.pause();
    bossMusic.pause();
}

/**
 * Pauses the game music, plays the splash sound and then starts the boss music.
 */
function startBossMusic() {
    gameMusic.pause();
    splashSound.addEventListener('ended', () => {
        bossMusic.currentTime = 0;
        bossMusic.play();
    }, { once: true });
    playSound(splashSound);
}

/**
 * Updates the text of the mute button to the current mute state.
 */
function updateMuteButton() {
    document.getElementById('muteButton').textContent = muted ? 'Ton: aus' : 'Ton: an';
}

/**
 * Switches the sound on or off and saves the choice in the browser.
 */
function toggleMute() {
    muted = !muted;
    localStorage.setItem('muted', muted);
    applyMute();
    updateMuteButton();
    document.getElementById('muteButton').blur();
}


// ==================== Page setup ====================

/**
 * Prepares the page after it has loaded.
 */
function setupPage() {
    updateMuteButton();
    bindTouchButtons();
    bindControlsOverlay();
}

window.addEventListener('DOMContentLoaded', setupPage);

/**
 * Closes the controls overlay when the dark area around the panel is clicked.
 */
function bindControlsOverlay() {
    document.getElementById('controlsOverlay').addEventListener('click', (event) => {
        if (event.target === event.currentTarget) {
            closeControls();
        }
    });
}


// ==================== Touch controls ====================

/**
 * Connects all touch buttons with the keyboard state.
 */
function bindTouchButtons() {
    document.querySelectorAll('#touchControls [data-key]').forEach(bindTouchButton);
}

/**
 * Connects one touch button with its key. The key is pressed while the button is held.
 * @param {HTMLButtonElement} btn - The button with a data-key attribute.
 */
function bindTouchButton(btn) {
    const key = btn.dataset.key;
    btn.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        keyboard[key] = true;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => {
        btn.addEventListener(type, () => {
            keyboard[key] = false;
        });
    });
    btn.addEventListener('contextmenu', (event) => event.preventDefault());
}

/**
 * Shows the touch buttons only while the game is running (see mobile.css).
 * @param {boolean} isPlaying - True while the game is running.
 */
function setPlaying(isPlaying) {
    document.body.classList.toggle('playing', isPlaying);
}


// ==================== Game flow ====================

/**
 * Creates the level and the world.
 */
function init() {
    level1 = createLevel1();
    canvas = document.getElementById("gameCanvas");
    world = new World(canvas, keyboard);
    ctx = canvas.getContext("2d");
}

/**
 * Starts the game from the start screen.
 */
function startGame() {
    requestFullscreenOnTouch();
    document.getElementById('startScreen').classList.add('hidden');
    gameStarted = true;
    setPlaying(true);
    stopMusic(titleMusic);
    startGameMusic();
    init();
    canvas.classList.remove('hidden');
}

/**
 * Switches to fullscreen on touch devices if the browser allows it.
 */
function requestFullscreenOnTouch() {
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    const container = document.getElementById('gameContainer');
    if (container.requestFullscreen && !document.fullscreenElement) {
        container.requestFullscreen().catch(() => {});
    }
}

/**
 * Switches fullscreen on or off.
 */
function toggleFullScreen() {
    let container = document.getElementById('gameContainer');
    if (!container.requestFullscreen) return;
    if (!document.fullscreenElement) {
        container.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

/**
 * Shows the game over screen and plays the game over sound.
 */
function showGameOver() {
    document.getElementById('gameOverScreen').classList.remove('hidden');
    setPlaying(false);
    pauseGameMusic();
    playSound(gameOverSound);
}

/**
 * Shows the victory screen. The buttons appear after 3 seconds.
 */
function showVictory() {
    document.getElementById('victoryScreen').classList.remove('hidden');
    setPlaying(false);
    pauseGameMusic();
    world.character.stop();
    playSound(victorySound);
    setTimeout(() => {
        document.getElementById('victoryButtons').classList.remove('hidden');
    }, 3000);
}

/**
 * Hides the game over screen and the victory screen.
 */
function hideEndScreens() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    document.getElementById('victoryScreen').classList.add('hidden');
    document.getElementById('victoryButtons').classList.add('hidden');
}

/**
 * Restarts the game with a new world.
 */
function restartGame() {
    hideEndScreens();
    setPlaying(true);
    world.stop();
    stopMusic(bossMusic);
    startGameMusic();
    init();
}

/**
 * Stops the game and returns to the start screen.
 */
function backToMenu() {
    hideEndScreens();
    world.stop();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setPlaying(false);
    stopMusic(gameMusic);
    stopMusic(bossMusic);
    gameStarted = false;
    document.getElementById('startScreen').classList.remove('hidden');
    titleMusic.currentTime = 0;
    titleMusic.play().catch(() => {});
    canvas.classList.add('hidden');
}

/**
 * Opens the controls overlay.
 */
function openControls() {
    document.getElementById('controlsOverlay').classList.remove('hidden');
}

/**
 * Closes the controls overlay.
 */
function closeControls() {
    document.getElementById('controlsOverlay').classList.add('hidden');
}


// ==================== Keyboard ====================

/**
 * Stops the browser from scrolling the page with the arrow keys and the space bar.
 * @param {KeyboardEvent} event - The key event.
 */
function preventScrollKeys(event) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(event.key)) {
        event.preventDefault();
    }
}

/**
 * Sets the keyboard state of the key in the event.
 * @param {KeyboardEvent} event - The key event.
 * @param {boolean} isDown - True if the key is pressed, false if it is released.
 */
function setKeyState(event, isDown) {
    if (event.key === 'ArrowLeft') keyboard.LEFT = isDown;
    if (event.key === 'ArrowRight') keyboard.RIGHT = isDown;
    if (event.key === 'ArrowUp') keyboard.UP = isDown;
    if (event.key === 'ArrowDown') keyboard.DOWN = isDown;
    if (event.key === ' ') keyboard.SPACE = isDown;
    if (event.key.toLowerCase() === 'd') keyboard.D = isDown;
}

window.addEventListener('keydown', (event) => {
    preventScrollKeys(event);
    setKeyState(event, true);
    if (event.key === 'Escape') closeControls();
});

window.addEventListener('keyup', (event) => setKeyState(event, false));