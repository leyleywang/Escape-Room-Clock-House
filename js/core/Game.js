import { Inventory } from './Inventory.js';
import { Renderer } from './Renderer.js';
import { Timer } from '../systems/Timer.js';
import { HintSystem } from '../systems/HintSystem.js';
import { ClockRoomScene } from '../scenes/ClockRoomScene.js';
import { MirrorRoomScene } from '../scenes/MirrorRoomScene.js';
import { Constants } from '../utils/Constants.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.renderer = new Renderer(this.canvas);
        this.inventory = new Inventory();
        this.timer = new Timer();
        this.hintSystem = new HintSystem();
        
        this.scenes = {};
        this.currentScene = null;
        this.isPlaying = false;
        this.progress = 'start';
        
        this.currentPuzzle = null;
        this.isPaused = false;
        
        this.setupEventListeners();
        this.setupScenes();
    }

    setupScenes() {
        const clockRoom = new ClockRoomScene();
        clockRoom.setGame(this);
        this.scenes['clock_room'] = clockRoom;
        
        const mirrorRoom = new MirrorRoomScene();
        mirrorRoom.setGame(this);
        this.scenes['mirror_room'] = mirrorRoom;
    }

    setupEventListeners() {
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleCanvasMouseMove(e));
        
        document.getElementById('start-btn').addEventListener('click', () => this.startGame());
        document.getElementById('hint-btn').addEventListener('click', () => this.showHint());
        document.getElementById('menu-btn').addEventListener('click', () => this.showMenu());
        
        document.getElementById('resume-btn').addEventListener('click', () => this.resumeGame());
        document.getElementById('restart-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('quit-btn').addEventListener('click', () => this.quitGame());
        
        document.getElementById('close-hint-btn').addEventListener('click', () => this.closeHint());
        document.getElementById('close-no-hints-btn').addEventListener('click', () => this.closeNoHints());
        document.getElementById('close-puzzle-btn').addEventListener('click', () => this.closePuzzle());
        
        document.getElementById('play-again-btn').addEventListener('click', () => this.restartGame());
        document.getElementById('back-to-menu-btn').addEventListener('click', () => this.quitGame());
        document.getElementById('next-scene-btn').addEventListener('click', () => this.nextScene());
    }

    handleCanvasClick(e) {
        if (!this.isPlaying || this.isPaused) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const scaleX = this.renderer.width / rect.width;
        const scaleY = this.renderer.height / rect.height;
        
        const scaledX = x * scaleX;
        const scaledY = y * scaleY;
        
        if (this.currentScene) {
            this.currentScene.handleClick(scaledX, scaledY, this);
        }
    }

    handleCanvasMouseMove(e) {
        if (!this.isPlaying || this.isPaused) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const scaleX = this.renderer.width / rect.width;
        const scaleY = this.renderer.height / rect.height;
        
        const scaledX = x * scaleX;
        const scaledY = y * scaleY;
        
        if (this.currentScene) {
            const isHovering = this.currentScene.handleHover(scaledX, scaledY);
            this.canvas.style.cursor = isHovering ? 'pointer' : 'default';
        }
    }

    startGame() {
        this.showScreen('game-screen');
        this.loadScene('clock_room');
        this.isPlaying = true;
        this.isPaused = false;
        this.progress = 'start';
        
        this.timer.reset();
        this.timer.setOnTick((time) => {
            this.updateTimerDisplay();
        });
        this.timer.start();
        
        this.inventory.clear();
        this.updateInventoryDisplay();
        this.updateHintCount();
        
        this.gameLoop();
    }

    loadScene(sceneId) {
        if (this.scenes[sceneId]) {
            if (this.currentScene) {
                this.currentScene.reset();
            }
            this.currentScene = this.scenes[sceneId];
            document.getElementById('scene-name').textContent = this.currentScene.name;
        }
    }

    gameLoop() {
        if (!this.isPlaying) return;
        
        this.render();
        
        requestAnimationFrame(() => this.gameLoop());
    }

    render() {
        if (this.currentScene) {
            this.currentScene.render(this.renderer);
        }
    }

    updateTimerDisplay() {
        const timerDisplay = document.getElementById('timer-display');
        if (timerDisplay) {
            timerDisplay.textContent = this.timer.getFormattedTime();
        }
    }

    updateInventoryDisplay() {
        const slotsContainer = document.getElementById('inventory-slots');
        slotsContainer.innerHTML = '';
        
        const items = this.inventory.getAllItems();
        const selectedItem = this.inventory.getSelectedItem();
        
        items.forEach(item => {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';
            if (selectedItem && selectedItem.id === item.id) {
                slot.classList.add('selected');
            }
            slot.title = `${item.name}\n${item.description}`;
            
            const itemIcon = document.createElement('span');
            itemIcon.className = 'inventory-item';
            itemIcon.textContent = item.icon;
            
            slot.appendChild(itemIcon);
            slot.addEventListener('click', () => {
                this.inventory.selectItem(item.id);
                this.updateInventoryDisplay();
                if (this.inventory.getSelectedItem()) {
                    this.showMessage(`已选择：${item.name}`);
                }
            });
            
            slotsContainer.appendChild(slot);
        });
        
        for (let i = items.length; i < this.inventory.maxSlots; i++) {
            const slot = document.createElement('div');
            slot.className = 'inventory-slot';
            slotsContainer.appendChild(slot);
        }
    }

    updateHintCount() {
        const remainingEl = document.getElementById('remaining-hints');
        if (remainingEl) {
            remainingEl.textContent = this.hintSystem.getRemainingHints();
        }
    }

    showMessage(message, duration = 3000) {
        const messageBox = document.getElementById('message-box');
        messageBox.textContent = message;
        messageBox.classList.remove('hidden');
        
        if (this.messageTimeout) {
            clearTimeout(this.messageTimeout);
        }
        
        this.messageTimeout = setTimeout(() => {
            messageBox.classList.add('hidden');
        }, duration);
    }

    openPuzzle(puzzle) {
        if (this.currentPuzzle) return;
        
        this.currentPuzzle = puzzle;
        this.isPaused = true;
        this.timer.pause();
        
        const overlay = document.getElementById('puzzle-overlay');
        const container = document.getElementById('puzzle-container');
        
        container.addEventListener('puzzleClosed', (e) => {
            if (e.detail && e.detail.solved) {
                this.updateProgress('first_puzzle');
            }
            this.closePuzzle();
        }, { once: true });
        
        puzzle.render(container);
        overlay.classList.remove('hidden');
    }

    closePuzzle() {
        const overlay = document.getElementById('puzzle-overlay');
        const container = document.getElementById('puzzle-container');
        
        overlay.classList.add('hidden');
        container.innerHTML = '';
        
        this.currentPuzzle = null;
        this.isPaused = false;
        this.timer.resume();
    }

    showHint() {
        if (!this.hintSystem.canUseHint()) {
            this.showNoHints();
            return;
        }
        
        this.hintSystem.useHint();
        this.updateHintCount();
        
        let hintText = '仔细观察场景中的物体，它们可能隐藏着线索。';
        
        if (this.currentScene) {
            const hint = this.currentScene.getHintForProgress(this.progress);
            if (hint) {
                hintText = hint.text;
                hint.used = true;
            }
        }
        
        const hintTextEl = document.getElementById('hint-text');
        hintTextEl.textContent = hintText;
        
        document.getElementById('hint-overlay').classList.remove('hidden');
        this.isPaused = true;
        this.timer.pause();
    }

    closeHint() {
        document.getElementById('hint-overlay').classList.add('hidden');
        this.isPaused = false;
        this.timer.resume();
    }

    showNoHints() {
        document.getElementById('no-hints-overlay').classList.remove('hidden');
        this.isPaused = true;
        this.timer.pause();
    }

    closeNoHints() {
        document.getElementById('no-hints-overlay').classList.add('hidden');
        this.isPaused = false;
        this.timer.resume();
    }

    showMenu() {
        document.getElementById('menu-overlay').classList.remove('hidden');
        this.isPaused = true;
        this.timer.pause();
    }

    resumeGame() {
        document.getElementById('menu-overlay').classList.add('hidden');
        this.isPaused = false;
        this.timer.resume();
    }

    restartGame() {
        this.closeAllOverlays();
        this.inventory.clear();
        this.timer.reset();
        this.progress = 'start';
        
        if (this.currentScene) {
            this.currentScene.reset();
        }
        
        this.updateInventoryDisplay();
        this.updateTimerDisplay();
        this.updateHintCount();
        
        this.showScreen('game-screen');
        this.isPlaying = true;
        this.isPaused = false;
        
        this.timer.start();
        this.gameLoop();
    }

    quitGame() {
        this.closeAllOverlays();
        this.isPlaying = false;
        this.timer.reset();
        this.inventory.clear();
        this.progress = 'start';
        
        if (this.currentScene) {
            this.currentScene.reset();
        }
        
        this.showScreen('start-screen');
    }

    completeScene() {
        this.timer.pause();
        this.isPlaying = false;
        
        const elapsedTime = this.timer.getElapsedTime();
        const rating = this.timer.getRating();
        
        document.getElementById('victory-time').textContent = `用时: ${this.timer.getFormattedTime()}`;
        document.getElementById('victory-rating').textContent = `评分: ${rating.name}`;
        document.getElementById('victory-scene').textContent = `完成场景: ${this.currentScene ? this.currentScene.name : '未知'}`;
        
        const starsContainer = document.getElementById('rating-stars');
        starsContainer.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const star = document.createElement('span');
            star.className = 'star';
            if (i < rating.stars) {
                star.classList.add('filled');
            }
            star.textContent = '★';
            starsContainer.appendChild(star);
        }
        
        if (this.currentScene && this.currentScene.nextScene) {
            document.getElementById('next-scene-btn').classList.remove('hidden');
        } else {
            document.getElementById('next-scene-btn').classList.add('hidden');
        }
        
        this.showScreen('victory-screen');
    }

    nextScene() {
        if (this.currentScene && this.currentScene.nextScene) {
            this.loadScene(this.currentScene.nextScene);
            this.restartGame();
        }
    }

    updateProgress(progress) {
        const progressOrder = ['start', 'first_item', 'first_puzzle', 'second_item', 'second_puzzle', 'door'];
        const currentIndex = progressOrder.indexOf(this.progress);
        const newIndex = progressOrder.indexOf(progress);
        
        if (newIndex > currentIndex) {
            this.progress = progress;
        }
    }

    showScreen(screenId) {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.add('hidden'));
        
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.remove('hidden');
        }
    }

    closeAllOverlays() {
        const overlays = document.querySelectorAll('.overlay');
        overlays.forEach(overlay => overlay.classList.add('hidden'));
    }
}
