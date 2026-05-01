import { Puzzle } from './Puzzle.js';
import { Constants } from '../utils/Constants.js';

export class PasswordPuzzle extends Puzzle {
    constructor(config) {
        super({
            ...config,
            type: Constants.PUZZLE_TYPES.PASSWORD
        });
        this.password = config.password || '1234';
        this.length = config.length || 4;
        this.currentInput = '';
        this.hintText = config.hintText || '仔细观察场景中的数字线索。';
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
        
        const inputContainer = document.createElement('div');
        inputContainer.className = 'password-input-container';
        
        for (let i = 0; i < this.length; i++) {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'password-digit';
            input.maxLength = 1;
            input.dataset.index = i;
            input.addEventListener('input', (e) => this.handleInput(e));
            input.addEventListener('keydown', (e) => this.handleKeydown(e));
            inputContainer.appendChild(input);
        }
        
        puzzleContainer.appendChild(inputContainer);
        
        const submitBtn = document.createElement('button');
        submitBtn.className = 'game-btn';
        submitBtn.textContent = '确认';
        submitBtn.addEventListener('click', () => this.checkPassword(container));
        puzzleContainer.appendChild(submitBtn);
        
        const hint = document.createElement('p');
        hint.className = 'puzzle-hint';
        hint.textContent = `提示: ${this.hintText}`;
        puzzleContainer.appendChild(hint);
        
        container.appendChild(puzzleContainer);
        
        setTimeout(() => {
            const firstInput = container.querySelector('.password-digit');
            if (firstInput) firstInput.focus();
        }, 100);
    }

    handleInput(e) {
        const input = e.target;
        const value = input.value;
        
        if (!/^\d*$/.test(value)) {
            input.value = '';
            return;
        }
        
        if (value.length === 1) {
            const nextInput = input.nextElementSibling;
            if (nextInput) {
                nextInput.focus();
            }
        }
    }

    handleKeydown(e) {
        const input = e.target;
        
        if (e.key === 'Backspace' && input.value === '') {
            const prevInput = input.previousElementSibling;
            if (prevInput) {
                prevInput.focus();
                prevInput.value = '';
            }
        }
    }

    checkPassword(container) {
        const inputs = container.querySelectorAll('.password-digit');
        let enteredPassword = '';
        inputs.forEach(input => {
            enteredPassword += input.value;
        });
        
        if (enteredPassword === this.password) {
            this.solve();
            this.showMessage(container, '密码正确！', true);
            setTimeout(() => {
                const closeEvent = new CustomEvent('puzzleClosed', { detail: { solved: true } });
                container.dispatchEvent(closeEvent);
            }, 1000);
        } else {
            this.showMessage(container, Constants.MESSAGES.WRONG_PASSWORD, false);
            inputs.forEach(input => input.value = '');
            inputs[0].focus();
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
        this.currentInput = '';
    }
}
