import { Constants } from '../utils/Constants.js';

export class HintSystem {
    constructor() {
        this.maxDailyHints = Constants.DAILY_HINTS;
        this.remainingHints = this.maxDailyHints;
        this.lastPlayDate = null;
        this.loadFromStorage();
    }

    loadFromStorage() {
        try {
            const savedData = localStorage.getItem('escapeRoom_hints');
            if (savedData) {
                const data = JSON.parse(savedData);
                const today = this.getTodayString();
                
                if (data.lastPlayDate === today) {
                    this.remainingHints = data.remainingHints;
                } else {
                    this.remainingHints = this.maxDailyHints;
                }
                this.lastPlayDate = data.lastPlayDate;
            }
        } catch (e) {
            console.error('Error loading hint data:', e);
            this.remainingHints = this.maxDailyHints;
        }
    }

    saveToStorage() {
        try {
            const data = {
                remainingHints: this.remainingHints,
                lastPlayDate: this.getTodayString()
            };
            localStorage.setItem('escapeRoom_hints', JSON.stringify(data));
        } catch (e) {
            console.error('Error saving hint data:', e);
        }
    }

    getTodayString() {
        const today = new Date();
        return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    }

    canUseHint() {
        return this.remainingHints > 0;
    }

    useHint() {
        if (this.canUseHint()) {
            this.remainingHints--;
            this.saveToStorage();
            return true;
        }
        return false;
    }

    getRemainingHints() {
        return this.remainingHints;
    }

    resetDailyHints() {
        this.remainingHints = this.maxDailyHints;
        this.saveToStorage();
    }

    getHintsUsed() {
        return this.maxDailyHints - this.remainingHints;
    }
}
