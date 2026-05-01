import { Constants } from '../utils/Constants.js';

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = Constants.CANVAS.WIDTH;
        this.height = Constants.CANVAS.HEIGHT;
        this.setupCanvas();
    }

    setupCanvas() {
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.ctx.imageSmoothingEnabled = true;
    }

    clear() {
        this.ctx.fillStyle = Constants.COLORS.background;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    drawBackground() {
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(0.5, '#16213e');
        gradient.addColorStop(1, '#0f3460');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    drawWall(x, y, width, height, color = Constants.COLORS.wall) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, width, height);
        
        this.ctx.strokeStyle = 'rgba(233, 69, 96, 0.1)';
        this.ctx.lineWidth = 1;
        const brickHeight = 40;
        const brickWidth = 80;
        
        for (let row = 0; row < height / brickHeight; row++) {
            const offset = row % 2 === 0 ? 0 : brickWidth / 2;
            for (let col = -1; col < width / brickWidth + 1; col++) {
                const bx = x + col * brickWidth + offset;
                const by = y + row * brickHeight;
                this.ctx.strokeRect(bx, by, brickWidth, brickHeight);
            }
        }
    }

    drawFloor(x, y, width, height, color = Constants.COLORS.floor) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, width, height);
        
        this.ctx.strokeStyle = 'rgba(233, 69, 96, 0.15)';
        this.ctx.lineWidth = 2;
        const tileSize = 60;
        
        for (let row = 0; row < height / tileSize; row++) {
            for (let col = 0; col < width / tileSize; col++) {
                const tx = x + col * tileSize;
                const ty = y + row * tileSize;
                this.ctx.strokeRect(tx, ty, tileSize, tileSize);
            }
        }
    }

    drawDoor(x, y, width, height, isLocked = true, isOpen = false) {
        if (isOpen) {
            this.ctx.fillStyle = '#0a0a15';
            this.ctx.fillRect(x, y, width, height);
            
            this.ctx.fillStyle = '#e94560';
            this.ctx.fillRect(x, y, 15, height);
            
            const gradient = this.ctx.createLinearGradient(x + 15, y, x + 30, y);
            gradient.addColorStop(0, '#e94560');
            gradient.addColorStop(1, '#c73e54');
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(x + 15, y, 15, height);
            
            this.ctx.fillStyle = '#1a1a2e';
            this.ctx.fillRect(x + 5, y + height / 2 - 20, 8, 40);
        } else {
            this.ctx.fillStyle = '#2d2d2d';
            this.ctx.fillRect(x, y, width, height);
            
            this.ctx.strokeStyle = '#e94560';
            this.ctx.lineWidth = 4;
            this.ctx.strokeRect(x, y, width, height);
            
            this.ctx.fillStyle = '#1a1a1a';
            this.ctx.fillRect(x + 20, y + 20, width - 40, height - 40);
            
            if (isLocked) {
                this.ctx.fillStyle = '#e94560';
                this.ctx.font = '30px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('🔒', x + width / 2, y + height / 2 + 10);
            } else {
                this.ctx.fillStyle = '#4ade80';
                this.ctx.font = '30px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('🔓', x + width / 2, y + height / 2 + 10);
            }
        }
    }

    drawClock(x, y, radius, hour = 12, minute = 0, isInteractive = false) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fill();
        this.ctx.strokeStyle = '#e94560';
        this.ctx.lineWidth = 4;
        this.ctx.stroke();
        
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius - 5, 0, Math.PI * 2);
        this.ctx.strokeStyle = '#4a4a4a';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        this.ctx.fillStyle = '#e0e0e0';
        this.ctx.font = `${radius / 4}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        for (let i = 1; i <= 12; i++) {
            const angle = (i * 30 - 90) * Math.PI / 180;
            const numX = x + Math.cos(angle) * (radius - 20);
            const numY = y + Math.sin(angle) * (radius - 20);
            this.ctx.fillText(i.toString(), numX, numY);
        }
        
        for (let i = 0; i < 60; i++) {
            const angle = (i * 6 - 90) * Math.PI / 180;
            const isHour = i % 5 === 0;
            const innerR = radius - (isHour ? 12 : 8);
            const outerR = radius - 5;
            
            this.ctx.beginPath();
            this.ctx.moveTo(x + Math.cos(angle) * innerR, y + Math.sin(angle) * innerR);
            this.ctx.lineTo(x + Math.cos(angle) * outerR, y + Math.sin(angle) * outerR);
            this.ctx.strokeStyle = isHour ? '#e0e0e0' : '#4a4a4a';
            this.ctx.lineWidth = isHour ? 2 : 1;
            this.ctx.stroke();
        }
        
        const hourAngle = ((hour % 12) + minute / 60) * 30 - 90;
        this.drawHand(x, y, radius * 0.5, hourAngle, 6, '#e94560');
        
        const minuteAngle = minute * 6 - 90;
        this.drawHand(x, y, radius * 0.7, minuteAngle, 4, '#e0e0e0');
        
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, Math.PI * 2);
        this.ctx.fillStyle = '#e94560';
        this.ctx.fill();
        
        if (isInteractive) {
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
            this.ctx.strokeStyle = 'rgba(74, 222, 128, 0.5)';
            this.ctx.lineWidth = 3;
            this.ctx.setLineDash([5, 5]);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
        }
    }

    drawHand(x, y, length, angleDegrees, width, color) {
        const angle = angleDegrees * Math.PI / 180;
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        this.ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = width;
        this.ctx.lineCap = 'round';
        this.ctx.stroke();
    }

    drawCabinet(x, y, width, height, isOpen = false, hasItem = false) {
        this.ctx.fillStyle = '#3d2914';
        this.ctx.fillRect(x, y, width, height);
        
        this.ctx.fillStyle = '#2d1f0f';
        this.ctx.fillRect(x + 5, y + 5, width - 10, height / 2 - 7);
        this.ctx.fillRect(x + 5, y + height / 2 + 2, width - 10, height / 2 - 7);
        
        this.ctx.strokeStyle = '#1a1a1a';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(x, y, width, height);
        
        this.ctx.beginPath();
        this.ctx.arc(x + width / 2, y + height / 4, 8, 0, Math.PI * 2);
        this.ctx.fillStyle = '#e94560';
        this.ctx.fill();
        
        this.ctx.beginPath();
        this.ctx.arc(x + width / 2, y + height * 3 / 4, 8, 0, Math.PI * 2);
        this.ctx.fillStyle = '#e94560';
        this.ctx.fill();
        
        if (hasItem && !isOpen) {
            this.ctx.fillStyle = 'rgba(74, 222, 128, 0.3)';
            this.ctx.fillRect(x, y, width, height);
        }
    }

    drawTable(x, y, width, height) {
        this.ctx.fillStyle = '#5d4037';
        this.ctx.fillRect(x, y, width, height / 4);
        
        this.ctx.fillStyle = '#3e2723';
        this.ctx.fillRect(x + 10, y + height / 4, 15, height * 3 / 4);
        this.ctx.fillRect(x + width - 25, y + height / 4, 15, height * 3 / 4);
        
        this.ctx.fillStyle = '#795548';
        this.ctx.fillRect(x, y, width, 8);
    }

    drawBookshelf(x, y, width, height) {
        this.ctx.fillStyle = '#3e2723';
        this.ctx.fillRect(x, y, width, height);
        
        this.ctx.fillStyle = '#2d1f0f';
        for (let i = 1; i < 4; i++) {
            this.ctx.fillRect(x, y + i * height / 4, width, 10);
        }
        
        const bookColors = ['#e94560', '#4ade80', '#60a5fa', '#fbbf24', '#a78bfa'];
        for (let shelf = 0; shelf < 4; shelf++) {
            const shelfY = y + shelf * height / 4 + 15;
            const booksInShelf = 4 + Math.floor(Math.random() * 3);
            for (let b = 0; b < booksInShelf; b++) {
                const bookX = x + 20 + b * 35;
                const bookHeight = 50 + Math.random() * 20;
                this.ctx.fillStyle = bookColors[(shelf + b) % bookColors.length];
                this.ctx.fillRect(bookX, shelfY + (70 - bookHeight) / 2, 30, bookHeight);
            }
        }
    }

    drawCollectible(collectible) {
        if (collectible.collected) return;
        
        const { x, y, width, height, item } = collectible;
        
        this.ctx.beginPath();
        this.ctx.arc(x + width / 2, y + height / 2, Math.max(width, height) / 2 + 10, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(74, 222, 128, 0.3)';
        this.ctx.fill();
        
        this.ctx.font = `${Math.min(width, height)}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(item.icon, x + width / 2, y + height / 2);
    }

    drawInteractiveObject(obj, isHovered = false) {
        if (isHovered) {
            this.ctx.strokeStyle = '#4ade80';
            this.ctx.lineWidth = 3;
            this.ctx.setLineDash([5, 5]);
            this.ctx.strokeRect(obj.x - 2, obj.y - 2, obj.width + 4, obj.height + 4);
            this.ctx.setLineDash([]);
        }
    }

    drawRect(x, y, width, height, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, width, height);
    }

    drawText(text, x, y, options = {}) {
        this.ctx.fillStyle = options.color || Constants.COLORS.text;
        this.ctx.font = options.font || '20px Georgia';
        this.ctx.textAlign = options.align || 'left';
        this.ctx.textBaseline = options.baseline || 'top';
        this.ctx.fillText(text, x, y);
    }
}
