import { Puzzle } from './Puzzle.js';
import { Constants } from '../utils/Constants.js';

export class ClockPuzzle extends Puzzle {
    constructor(config) {
        super({
            ...config,
            type: Constants.PUZZLE_TYPES.CLOCK
        });
        this.targetHour = config.targetHour || 3;
        this.targetMinute = config.targetMinute || 0;
        this.currentHour = config.startHour || 12;
        this.currentMinute = config.startMinute || 0;
        this.hintText = config.hintText || '观察场景中的钟表，它们指向什么时间？';
    }

    render(container) {
        container.innerHTML = '';
        
        const puzzleContainer = document.createElement('div');
        puzzleContainer.className = 'puzzle-container';
        
        const title = document.createElement('h2');
        title.className = 'puzzle-title';
        title.textContent = this.name;
        puzzleContainer.appendChild(title);
        
        if (this.description) {
            const desc = document.createElement('p');
            desc.textContent = this.description;
            desc.style.color = '#b0b0b0';
            desc.style.marginBottom = '20px';
            puzzleContainer.appendChild(desc);
        }
        
        const clockContainer = document.createElement('div');
        clockContainer.className = 'clock-puzzle-container';
        
        const clockDisplay = document.createElement('div');
        clockDisplay.className = 'clock-display';
        clockDisplay.id = 'puzzle-clock-display';
        
        const clockCenter = document.createElement('div');
        clockCenter.className = 'clock-center';
        
        const hourHand = document.createElement('div');
        hourHand.className = 'clock-hand hour-hand';
        hourHand.id = 'puzzle-hour-hand';
        
        const minuteHand = document.createElement('div');
        minuteHand.className = 'clock-hand minute-hand';
        minuteHand.id = 'puzzle-minute-hand';
        
        this.renderClockNumbers(clockDisplay);
        
        clockDisplay.appendChild(clockCenter);
        clockDisplay.appendChild(hourHand);
        clockDisplay.appendChild(minuteHand);
        clockContainer.appendChild(clockDisplay);
        
        const controls = document.createElement('div');
        controls.className = 'clock-controls';
        
        const hourControl = document.createElement('div');
        hourControl.className = 'control-group';
        const hourLabel = document.createElement('div');
        hourLabel.className = 'control-label';
        hourLabel.textContent = '时针';
        const hourBtns = document.createElement('div');
        hourBtns.className = 'control-buttons';
        const hourMinus = document.createElement('button');
        hourMinus.className = 'control-btn';
        hourMinus.textContent = '-';
        hourMinus.addEventListener('click', () => this.adjustHour(-1, container));
        const hourPlus = document.createElement('button');
        hourPlus.className = 'control-btn';
        hourPlus.textContent = '+';
        hourPlus.addEventListener('click', () => this.adjustHour(1, container));
        hourBtns.appendChild(hourMinus);
        hourBtns.appendChild(hourPlus);
        hourControl.appendChild(hourLabel);
        hourControl.appendChild(hourBtns);
        
        const minuteControl = document.createElement('div');
        minuteControl.className = 'control-group';
        const minuteLabel = document.createElement('div');
        minuteLabel.className = 'control-label';
        minuteLabel.textContent = '分针';
        const minuteBtns = document.createElement('div');
        minuteBtns.className = 'control-buttons';
        const minuteMinus = document.createElement('button');
        minuteMinus.className = 'control-btn';
        minuteMinus.textContent = '-';
        minuteMinus.addEventListener('click', () => this.adjustMinute(-5, container));
        const minutePlus = document.createElement('button');
        minutePlus.className = 'control-btn';
        minutePlus.textContent = '+';
        minutePlus.addEventListener('click', () => this.adjustMinute(5, container));
        minuteBtns.appendChild(minuteMinus);
        minuteBtns.appendChild(minutePlus);
        minuteControl.appendChild(minuteLabel);
        minuteControl.appendChild(minuteBtns);
        
        controls.appendChild(hourControl);
        controls.appendChild(minuteControl);
        clockContainer.appendChild(controls);
        
        puzzleContainer.appendChild(clockContainer);
        
        const submitBtn = document.createElement('button');
        submitBtn.className = 'game-btn';
        submitBtn.textContent = '确认时间';
        submitBtn.addEventListener('click', () => this.checkTime(container));
        puzzleContainer.appendChild(submitBtn);
        
        const hint = document.createElement('p');
        hint.className = 'puzzle-hint';
        hint.textContent = `提示: ${this.hintText}`;
        puzzleContainer.appendChild(hint);
        
        container.appendChild(puzzleContainer);
        
        this.updateClockHands(container);
    }

    renderClockNumbers(clockDisplay) {
        for (let i = 1; i <= 12; i++) {
            const angle = (i * 30 - 90) * Math.PI / 180;
            const radius = 65;
            const num = document.createElement('div');
            num.style.position = 'absolute';
            const centerX = 100;
            const centerY = 100;
            num.style.left = `${centerX + Math.cos(angle) * radius}px`;
            num.style.top = `${centerY + Math.sin(angle) * radius}px`;
            num.style.transform = 'translate(-50%, -50%)';
            num.style.color = '#e0e0e0';
            num.style.fontSize = '18px';
            num.style.fontWeight = 'bold';
            num.style.textAlign = 'center';
            num.textContent = i.toString();
            clockDisplay.appendChild(num);
        }
    }

    adjustHour(delta, container) {
        this.currentHour += delta;
        if (this.currentHour > 12) this.currentHour = 1;
        if (this.currentHour < 1) this.currentHour = 12;
        this.updateClockHands(container);
    }

    adjustMinute(delta, container) {
        this.currentMinute += delta;
        if (this.currentMinute >= 60) this.currentMinute = 0;
        if (this.currentMinute < 0) this.currentMinute = 55;
        this.updateClockHands(container);
    }

    updateClockHands(container) {
        const hourHand = document.getElementById('puzzle-hour-hand');
        const minuteHand = document.getElementById('puzzle-minute-hand');
        
        if (hourHand) {
            const hourAngle = ((this.currentHour % 12) + this.currentMinute / 60) * 30;
            hourHand.style.transform = `translateX(-50%) rotate(${hourAngle}deg)`;
        }
        
        if (minuteHand) {
            const minuteAngle = this.currentMinute * 6;
            minuteHand.style.transform = `translateX(-50%) rotate(${minuteAngle}deg)`;
        }
    }

    checkTime(container) {
        const hourMatch = this.currentHour === this.targetHour;
        const minuteMatch = this.currentMinute === this.targetMinute;
        
        if (hourMatch && minuteMatch) {
            this.solve();
            this.showMessage(container, '时间正确！机关已启动！', true);
            setTimeout(() => {
                const closeEvent = new CustomEvent('puzzleClosed', { detail: { solved: true } });
                container.dispatchEvent(closeEvent);
            }, 1000);
        } else {
            this.showMessage(container, '时间不对，再想想看...', false);
        }
    }

    showMessage(container, message, isSuccess) {
        const existingMsg = container.querySelector('.puzzle-message');
        if (existingMsg) existingMsg.remove();
        
        const msg = document.createElement('div');
        msg.className = 'puzzle-message';
        msg.textContent = message;
        msg.style.marginTop = '15px';
        msg.style.color = isSuccess ? '#4ade80' : '#e94560';
        msg.style.fontSize = '1rem';
        
        const submitBtn = container.querySelector('.game-btn');
        submitBtn.parentNode.insertBefore(msg, submitBtn.nextSibling);
    }

    reset() {
        super.reset();
        this.currentHour = 12;
        this.currentMinute = 0;
    }
}
