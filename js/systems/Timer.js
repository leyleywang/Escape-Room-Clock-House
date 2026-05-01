import { Constants } from '../utils/Constants.js';

export class Timer {
    constructor() {
        this.startTime = null;
        this.elapsedTime = 0;
        this.isRunning = false;
        this.intervalId = null;
        this.onTick = null;
    }

    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.startTime = Date.now() - this.elapsedTime * 1000;
        
        this.intervalId = setInterval(() => {
            this.elapsedTime = Math.floor((Date.now() - this.startTime) / 1000);
            if (this.onTick) {
                this.onTick(this.elapsedTime);
            }
        }, 1000);
    }

    pause() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    resume() {
        if (this.isRunning) return;
        this.start();
    }

    reset() {
        this.pause();
        this.elapsedTime = 0;
        this.startTime = null;
    }

    getElapsedTime() {
        return this.elapsedTime;
    }

    getFormattedTime() {
        const hours = Math.floor(this.elapsedTime / 3600);
        const minutes = Math.floor((this.elapsedTime % 3600) / 60);
        const seconds = this.elapsedTime % 60;
        
        return [
            hours.toString().padStart(2, '0'),
            minutes.toString().padStart(2, '0'),
            seconds.toString().padStart(2, '0')
        ].join(':');
    }

    getRating() {
        const time = this.elapsedTime;
        
        if (time <= Constants.RATINGS.EXCELLENT.maxTime) {
            return Constants.RATINGS.EXCELLENT;
        } else if (time <= Constants.RATINGS.GOOD.maxTime) {
            return Constants.RATINGS.GOOD;
        } else {
            return Constants.RATINGS.FAIR;
        }
    }

    setOnTick(callback) {
        this.onTick = callback;
    }
}
