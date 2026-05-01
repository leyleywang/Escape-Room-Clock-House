import { Scene } from '../core/Scene.js';
import { Item } from '../core/Item.js';
import { Constants } from '../utils/Constants.js';
import { PasswordPuzzle } from '../puzzles/PasswordPuzzle.js';

export class MirrorRoomScene extends Scene {
    constructor() {
        super({
            id: 'mirror_room',
            name: '镜子密室',
            description: '一间四周都是镜子的神秘房间，倒影中似乎隐藏着秘密...',
            nextScene: null
        });
        
        this.game = null;
        this.hoveredObject = null;
        this.doorOpen = false;
        this.chestOpened = false;
        this.mirrorActivated = false;
        
        this.setupItems();
        this.setupPuzzles();
        this.setupHints();
        this.setupObjects();
    }

    setGame(game) {
        this.game = game;
    }

    setupItems() {
        this.items = {
            mirror_note: new Item({
                id: 'mirror_note',
                name: '镜像纸条',
                type: Constants.ITEM_TYPES.PAPER,
                icon: '📜',
                description: '纸条上的文字是反的："5-8-2-4 是打开宝箱的钥匙"',
                hint: '这张纸条的文字是反的，倒过来读就是密码：4-2-8-5'
            }),
            golden_key: new Item({
                id: 'golden_key',
                name: '金钥匙',
                type: Constants.ITEM_TYPES.KEY,
                icon: '🗝️',
                description: '一把闪闪发光的金钥匙，似乎能打开出口的门',
                hint: '这把钥匙可以打开房间的大门。'
            }),
            lens: new Item({
                id: 'lens',
                name: '放大镜',
                type: Constants.ITEM_TYPES.KEY,
                icon: '🔍',
                description: '一个精致的放大镜，可以用来观察细节',
                hint: '放大镜可以用来查看隐藏在镜子中的细微线索。'
            })
        };
    }

    setupPuzzles() {
        this.chestPuzzle = new PasswordPuzzle({
            id: 'chest_lock',
            name: '宝箱密码锁',
            description: '古老的宝箱上有一个四位密码锁',
            password: '4285',
            length: 4,
            hintText: '镜像纸条上的密码是反的，倒过来读...',
            onSolve: () => {
                this.chestOpened = true;
                if (this.game) {
                    this.game.showMessage('宝箱打开了！里面有一把金钥匙。');
                }
            }
        });

        this.addPuzzle(this.chestPuzzle);
    }

    setupHints() {
        this.addHint({
            id: 'hint1',
            trigger: 'start',
            text: '这个房间到处都是镜子，仔细观察镜像中可能隐藏的线索。注意那张镜像纸条。',
            used: false
        });
        
        this.addHint({
            id: 'hint2',
            trigger: 'first_item',
            text: '镜像纸条上的文字"5-8-2-4"是反的，倒过来读就是"4-2-8-5"，这是宝箱的密码。',
            used: false
        });
        
        this.addHint({
            id: 'hint3',
            trigger: 'second_item',
            text: '宝箱需要密码才能打开。密码就在镜像纸条上，只是需要倒过来看。',
            used: false
        });
        
        this.addHint({
            id: 'hint4',
            trigger: 'door',
            text: '用宝箱中的金钥匙打开大门，然后点击门即可逃脱。',
            used: false
        });
    }

    setupObjects() {
        this.interactiveObjects = [
            {
                id: 'mirror_left',
                name: '左侧镜子',
                x: 30,
                y: 100,
                width: 80,
                height: 250,
                onClick: (game) => this.handleMirrorClick(game, 'left'),
                hint: '这面镜子映照出房间的另一侧，仔细看看...'
            },
            {
                id: 'mirror_right',
                name: '右侧镜子',
                x: 690,
                y: 100,
                width: 80,
                height: 250,
                onClick: (game) => this.handleMirrorClick(game, 'right'),
                hint: '这面镜子里似乎有什么东西在闪烁...'
            },
            {
                id: 'mirror_center',
                name: '中央大镜子',
                x: 300,
                y: 60,
                width: 200,
                height: 280,
                onClick: (game) => this.handleMirrorClick(game, 'center'),
                hint: '这是房间里最大的镜子，镜像中隐藏着重要线索。'
            },
            {
                id: 'chest',
                name: '古老宝箱',
                x: 550,
                y: 350,
                width: 120,
                height: 80,
                onClick: (game) => this.handleChestClick(game),
                hint: '一个古老的宝箱，上面有密码锁。'
            },
            {
                id: 'table_mirror',
                name: '化妆台',
                x: 100,
                y: 350,
                width: 150,
                height: 120,
                onClick: (game) => this.handleTableClick(game),
                hint: '化妆台上有一面小镜子和一些物品。'
            },
            {
                id: 'candlestick',
                name: '烛台',
                x: 500,
                y: 150,
                width: 60,
                height: 100,
                onClick: (game) => this.handleCandlestickClick(game),
                hint: '烛台上的蜡烛发出微弱的光芒，照亮了附近的区域。'
            },
            {
                id: 'door_mirror',
                name: '出口大门',
                x: 680,
                y: 370,
                width: 100,
                height: 180,
                onClick: (game) => this.handleDoorClick(game),
                hint: '这是唯一的出口，门上有一个精致的锁。'
            }
        ];

        this.collectibles = [
            {
                id: 'collect_mirror_note',
                item: this.items.mirror_note,
                x: 350,
                y: 180,
                width: 35,
                height: 35,
                collected: false
            },
            {
                id: 'collect_lens',
                item: this.items.lens,
                x: 130,
                y: 380,
                width: 30,
                height: 30,
                collected: false
            }
        ];
    }

    handleMirrorClick(game, position) {
        if (position === 'center') {
            const collectible = this.collectibles.find(c => c.id === 'collect_mirror_note');
            if (collectible && !collectible.collected) {
                collectible.collected = true;
                game.inventory.addItem(this.items.mirror_note);
                game.updateInventoryDisplay();
                game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + this.items.mirror_note.name);
                game.showMessage('提示：这张纸条的文字是反的，倒过来读就是密码！');
                game.updateProgress('first_item');
            } else {
                game.showMessage('中央大镜子映照出整个房间的倒影，你注意到镜像中的文字都是反的...');
            }
        } else if (position === 'left') {
            game.showMessage('左侧镜子映照出右侧的景象，烛台的光芒在镜中闪烁。');
        } else if (position === 'right') {
            game.showMessage('右侧镜子映照出左侧的景象，化妆台上的物品清晰可见。');
        }
    }

    handleChestClick(game) {
        if (this.chestPuzzle.solved) {
            if (!game.inventory.hasItem('golden_key')) {
                game.inventory.addItem(this.items.golden_key);
                game.updateInventoryDisplay();
                game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + this.items.golden_key.name);
                game.updateProgress('second_item');
            } else {
                game.showMessage('宝箱已经空了。');
            }
        } else {
            game.openPuzzle(this.chestPuzzle);
        }
    }

    handleTableClick(game) {
        const collectible = this.collectibles.find(c => c.id === 'collect_lens');
        if (collectible && !collectible.collected) {
            collectible.collected = true;
            game.inventory.addItem(this.items.lens);
            game.updateInventoryDisplay();
            game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + this.items.lens.name);
        } else {
            game.showMessage('化妆台上有一面小镜子和一些化妆品，但没有其他有用的东西了。');
        }
    }

    handleCandlestickClick(game) {
        game.showMessage('烛台上的蜡烛发出温暖的光芒，照亮了附近的区域。你注意到光线在镜子上的反射...');
    }

    handleDoorClick(game) {
        const hasKey = game.inventory.hasItem('golden_key');

        if (hasKey) {
            this.doorOpen = true;
            game.inventory.removeItem('golden_key');
            game.updateInventoryDisplay();
            game.showMessage('金钥匙完美地插入锁孔，门缓缓打开，露出通往下一个房间的通道！');
            setTimeout(() => {
                game.completeScene();
            }, 1500);
        } else {
            game.showMessage('门被锁住了，需要找到金钥匙才能打开。');
        }
    }

    render(renderer) {
        const ctx = renderer.ctx;
        
        renderer.drawBackground();
        
        renderer.drawWall(0, 0, 800, 60, '#1a1a2e');
        renderer.drawFloor(0, 60, 800, 540);
        
        renderer.drawRect(0, 0, 20, 600, '#2d2d2d');
        renderer.drawRect(780, 0, 20, 600, '#2d2d2d');
        
        this.interactiveObjects.forEach(obj => {
            this.renderObject(renderer, obj);
        });
        
        this.collectibles.forEach(collectible => {
            renderer.drawCollectible(collectible);
        });
        
        if (this.hoveredObject) {
            renderer.drawInteractiveObject(this.hoveredObject, true);
        }
    }

    renderObject(renderer, obj) {
        const ctx = renderer.ctx;
        
        switch (obj.id) {
            case 'mirror_left':
            case 'mirror_right':
                ctx.fillStyle = '#1a1a2e';
                ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                ctx.strokeStyle = '#e94560';
                ctx.lineWidth = 4;
                ctx.strokeRect(obj.x, obj.y, obj.width, obj.height);
                const gradient1 = ctx.createLinearGradient(obj.x, obj.y, obj.x + obj.width, obj.y + obj.height);
                gradient1.addColorStop(0, 'rgba(100, 150, 200, 0.3)');
                gradient1.addColorStop(0.5, 'rgba(200, 220, 240, 0.2)');
                gradient1.addColorStop(1, 'rgba(100, 150, 200, 0.3)');
                ctx.fillStyle = gradient1;
                ctx.fillRect(obj.x + 4, obj.y + 4, obj.width - 8, obj.height - 8);
                break;
                
            case 'mirror_center':
                ctx.fillStyle = '#0a0a15';
                ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                ctx.strokeStyle = '#e94560';
                ctx.lineWidth = 6;
                ctx.strokeRect(obj.x, obj.y, obj.width, obj.height);
                const gradient2 = ctx.createRadialGradient(
                    obj.x + obj.width / 2, obj.y + obj.height / 2, 0,
                    obj.x + obj.width / 2, obj.y + obj.height / 2, obj.width / 2
                );
                gradient2.addColorStop(0, 'rgba(200, 220, 240, 0.4)');
                gradient2.addColorStop(1, 'rgba(50, 80, 120, 0.3)');
                ctx.fillStyle = gradient2;
                ctx.fillRect(obj.x + 6, obj.y + 6, obj.width - 12, obj.height - 12);
                ctx.fillStyle = 'rgba(233, 69, 96, 0.6)';
                ctx.font = '24px Arial';
                ctx.textAlign = 'center';
                ctx.save();
                ctx.translate(obj.x + obj.width / 2, obj.y + obj.height / 2);
                ctx.scale(-1, 1);
                ctx.fillText('线索在此', 0, 0);
                ctx.restore();
                break;
                
            case 'chest':
                ctx.fillStyle = '#5d4037';
                ctx.fillRect(obj.x, obj.y + 20, obj.width, obj.height - 20);
                ctx.fillStyle = '#795548';
                ctx.fillRect(obj.x - 5, obj.y, obj.width + 10, 25);
                ctx.strokeStyle = '#8d6e63';
                ctx.lineWidth = 3;
                ctx.strokeRect(obj.x, obj.y + 20, obj.width, obj.height - 20);
                ctx.fillStyle = '#e94560';
                if (!this.chestPuzzle.solved) {
                    ctx.fillRect(obj.x + obj.width / 2 - 15, obj.y + 30, 30, 25);
                    ctx.fillStyle = '#1a1a1a';
                    ctx.fillRect(obj.x + obj.width / 2 - 10, obj.y + 35, 20, 15);
                } else {
                    ctx.fillRect(obj.x + obj.width / 2 - 10, obj.y + 20, 20, 30);
                }
                break;
                
            case 'table_mirror':
                ctx.fillStyle = '#5d4037';
                ctx.fillRect(obj.x, obj.y + 50, obj.width, 70);
                ctx.fillStyle = '#795548';
                ctx.fillRect(obj.x + 10, obj.y + 40, obj.width - 20, 15);
                ctx.fillStyle = '#1a1a2e';
                ctx.fillRect(obj.x + 30, obj.y, 90, 50);
                ctx.strokeStyle = '#e94560';
                ctx.lineWidth = 3;
                ctx.strokeRect(obj.x + 30, obj.y, 90, 50);
                const gradient3 = ctx.createLinearGradient(obj.x + 30, obj.y, obj.x + 120, obj.y + 50);
                gradient3.addColorStop(0, 'rgba(150, 180, 210, 0.4)');
                gradient3.addColorStop(1, 'rgba(100, 130, 160, 0.3)');
                ctx.fillStyle = gradient3;
                ctx.fillRect(obj.x + 33, obj.y + 3, 84, 44);
                ctx.fillStyle = '#8d6e63';
                ctx.fillRect(obj.x + 10, obj.y + 100, 15, 20);
                ctx.fillRect(obj.x + obj.width - 25, obj.y + 100, 15, 20);
                break;
                
            case 'candlestick':
                ctx.fillStyle = '#8d6e63';
                ctx.fillRect(obj.x + 20, obj.y + 40, 20, 60);
                ctx.beginPath();
                ctx.arc(obj.x + 30, obj.y + 35, 15, 0, Math.PI * 2);
                ctx.fillStyle = '#a1887f';
                ctx.fill();
                ctx.fillStyle = '#ffd54f';
                ctx.fillRect(obj.x + 25, obj.y + 10, 10, 25);
                ctx.beginPath();
                ctx.arc(obj.x + 30, obj.y + 5, 8, 0, Math.PI * 2);
                ctx.fillStyle = '#ff9800';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(obj.x + 30, obj.y + 2, 4, 0, Math.PI * 2);
                ctx.fillStyle = '#ffeb3b';
                ctx.fill();
                break;
                
            case 'door_mirror':
                renderer.drawDoor(obj.x, obj.y, obj.width, obj.height, !this.doorOpen, this.doorOpen);
                break;
        }
    }

    handleClick(x, y, game) {
        const collectible = this.getCollectibleAt(x, y);
        if (collectible && !collectible.collected) {
            collectible.collected = true;
            game.inventory.addItem(collectible.item);
            game.updateInventoryDisplay();
            game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + collectible.item.name);
            if (collectible.id === 'collect_mirror_note') {
                game.updateProgress('first_item');
            }
            return true;
        }

        for (const obj of this.interactiveObjects) {
            if (this.isPointInObject(x, y, obj)) {
                if (obj.onClick) {
                    obj.onClick(game);
                }
                return true;
            }
        }

        return false;
    }

    handleHover(x, y) {
        this.hoveredObject = null;
        
        for (const collectible of this.collectibles) {
            if (!collectible.collected && this.isPointInObject(x, y, collectible)) {
                return true;
            }
        }
        
        for (const obj of this.interactiveObjects) {
            if (this.isPointInObject(x, y, obj)) {
                this.hoveredObject = obj;
                return true;
            }
        }
        
        return false;
    }

    isPointInObject(x, y, obj) {
        return x >= obj.x && x <= obj.x + obj.width &&
               y >= obj.y && y <= obj.y + obj.height;
    }

    getCollectibleAt(x, y) {
        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            const collectible = this.collectibles[i];
            if (!collectible.collected && this.isPointInObject(x, y, collectible)) {
                return collectible;
            }
        }
        return null;
    }

    getHintForProgress(progress) {
        for (const hint of this.hints) {
            if (hint.trigger === progress && !hint.used) {
                return hint;
            }
        }
        return this.hints[0];
    }

    reset() {
        super.reset();
        this.doorOpen = false;
        this.chestOpened = false;
        this.mirrorActivated = false;
        this.hoveredObject = null;
        
        this.collectibles.forEach(c => c.collected = false);
        
        this.chestPuzzle.reset();
    }
}
