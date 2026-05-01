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
        
        this.renderClockFace(clockDisplay);
        
        const clockCenter = document.createElement('div');
        clockCenter.className = 'clock-center';
        
        const hourHand = document.createElement('div');
        hourHand.className = 'clock-hand hour-hand';
        hourHand.id = 'puzzle-hour-hand';
        
        const minuteHand = document.createElement('div');
        minuteHand.className = 'clock-hand minute-hand';
        minuteHand.id = 'puzzle-minute-hand';
        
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

    renderClockFace(clockDisplay) {
        const clockSize = 200;
        const centerX = clockSize / 2;
        const centerY = clockSize / 2;
        
        const innerCircle = document.createElement('div');
        innerCircle.style.position = 'absolute';
        innerCircle.style.width = '184px';
        innerCircle.style.height = '184px';
        innerCircle.style.borderRadius = '50%';
        innerCircle.style.border = '2px solid #4a4a4a';
        innerCircle.style.top = '8px';
        innerCircle.style.left = '8px';
        clockDisplay.appendChild(innerCircle);
        
        const tickMarks = document.createElement('div');
        tickMarks.style.position = 'absolute';
        tickMarks.style.width = '100%';
        tickMarks.style.height = '100%';
        
        for (let i = 0; i < 60; i++) {
            const isHourMark = i % 5 === 0;
            const tick = document.createElement('div');
            tick.style.position = 'absolute';
            tick.style.left = '50%';
            tick.style.top = '0';
            tick.style.transformOrigin = '50% 100px';
            tick.style.transform = `translateX(-50%) rotate(${i * 6}deg)`;
            
            if (isHourMark) {
                tick.style.width = '3px';
                tick.style.height = '12px';
                tick.style.backgroundColor = '#e0e0e0';
                tick.style.top = '8px';
            } else {
                tick.style.width = '1px';
                tick.style.height = '8px';
                tick.style.backgroundColor = '#4a4a4a';
                tick.style.top = '12px';
            }
            
            tickMarks.appendChild(tick);
        }
        clockDisplay.appendChild(tickMarks);
        
        const numberPositions = [
            { num: 12, angle: -90 },
            { num: 1, angle: -60 },
            { num: 2, angle: -30 },
            { num: 3, angle: 0 },
            { num: 4, angle: 30 },
            { num: 5, angle: 60 },
            { num: 6, angle: 90 },
            { num: 7, angle: 120 },
            { num: 8, angle: 150 },
            { num: 9, angle: 180 },
            { num: 10, angle: 210 },
            { num: 11, angle: 240 }
        ];
        
        const numberRadius = 70;
        
        numberPositions.forEach(pos => {
            const angleRad = pos.angle * Math.PI / 180;
            const numX = centerX + Math.cos(angleRad) * numberRadius;
            const numY = centerY + Math.sin(angleRad) * numberRadius;
            
            const num = document.createElement('div');
            num.className = 'clock-number';
            num.style.position = 'absolute';
            num.style.left = `${numX}px`;
            num.style.top = `${numY}px`;
            num.style.transform = 'translate(-50%, -50%)';
            num.style.color = '#e0e0e0';
            num.style.fontSize = '18px';
            num.style.fontWeight = 'bold';
            num.style.textAlign = 'center';
            num.style.fontFamily = 'Arial, sans-serif';
            num.style.zIndex = '1';
            num.textContent = pos.num.toString();
            clockDisplay.appendChild(num);
        });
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
            hourHand.style.transform = `rotate(${hourAngle}deg)`;
        }
        
        if (minuteHand) {
            const minuteAngle = this.currentMinute * 6;
            minuteHand.style.transform = `rotate(${minuteAngle}deg)`;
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
