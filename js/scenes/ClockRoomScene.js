import { Scene } from '../core/Scene.js';
import { Item } from '../core/Item.js';
import { Constants } from '../utils/Constants.js';
import { PasswordPuzzle } from '../puzzles/PasswordPuzzle.js';
import { ClockPuzzle } from '../puzzles/ClockPuzzle.js';

export class ClockRoomScene extends Scene {
    constructor() {
        super({
            id: 'clock_room',
            name: '钟表密室',
            description: '一间充满古老钟表的密室，滴答声回荡在空气中...',
            nextScene: 'mirror_room'
        });
        
        this.game = null;
        this.hoveredObject = null;
        this.doorOpen = false;
        this.cabinetOpened = false;
        this.drawerOpened = false;
        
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
            paper1: new Item({
                id: 'paper1',
                name: '神秘纸条',
                type: Constants.ITEM_TYPES.PAPER,
                icon: '📜',
                description: '纸条上写着："时间是关键，3点整的钟声会揭示真相"',
                hint: '这张纸条提到了时间和3点整，也许和某个钟表有关？'
            }),
            paper2: new Item({
                id: 'paper2',
                name: '密码提示',
                type: Constants.ITEM_TYPES.PAPER,
                icon: '📄',
                description: '纸条上有四个数字：7-3-9-1',
                hint: '这四个数字看起来像是某个密码锁的密码。'
            }),
            key1: new Item({
                id: 'key1',
                name: '铜钥匙',
                type: Constants.ITEM_TYPES.KEY,
                icon: '🔑',
                description: '一把古老的铜钥匙，上面刻有奇怪的花纹',
                hint: '这把钥匙看起来可以打开某个锁。'
            }),
            gear: new Item({
                id: 'gear',
                name: '铜齿轮',
                type: Constants.ITEM_TYPES.GEAR,
                icon: '⚙️',
                description: '一个精密的铜齿轮，可能是某个机械的零件',
                hint: '齿轮通常用于钟表或其他机械装置。'
            })
        };
    }

    setupPuzzles() {
        this.passwordPuzzle = new PasswordPuzzle({
            id: 'drawer_lock',
            name: '抽屉密码锁',
            description: '抽屉上有一个四位数字密码锁',
            password: '7391',
            length: 4,
            hintText: '密码是四个数字，也许某处藏着线索...',
            onSolve: () => {
                this.drawerOpened = true;
                if (this.game) {
                    this.game.showMessage('抽屉打开了！里面有一把钥匙。');
                }
            }
        });

        this.clockPuzzle = new ClockPuzzle({
            id: 'main_clock',
            name: '主时钟机关',
            description: '这个大钟似乎连接着某个机关，调整到正确的时间可能会发生什么...',
            targetHour: 3,
            targetMinute: 0,
            startHour: 12,
            startMinute: 0,
            hintText: '神秘纸条上提到了3点整...',
            requiresItem: 'gear',
            onSolve: () => {
                if (this.game) {
                    this.game.showMessage('大钟发出悦耳的钟声，门的机关似乎被触动了！');
                }
            }
        });

        this.addPuzzle(this.passwordPuzzle);
        this.addPuzzle(this.clockPuzzle);
    }

    setupHints() {
        this.addHint({
            id: 'hint1',
            trigger: 'start',
            text: '仔细观察房间里的各个钟表，它们指向不同的时间。其中一个时间可能很重要。',
            used: false
        });
        
        this.addHint({
            id: 'hint2',
            trigger: 'start',
            text: '书架上似乎有什么东西闪着光，也许是一张纸条？点击看看。',
            used: false
        });
        
        this.addHint({
            id: 'hint3',
            trigger: 'first_puzzle',
            text: '抽屉需要密码才能打开。注意观察收集到的纸条，上面有数字线索。',
            used: false
        });
        
        this.addHint({
            id: 'hint4',
            trigger: 'second_item',
            text: '主时钟需要齿轮才能操作。检查一下柜子里是否有零件。',
            used: false
        });
        
        this.addHint({
            id: 'hint5',
            trigger: 'door',
            text: '门需要两个条件才能打开：解开时钟机关，并且用钥匙。你都准备好了吗？',
            used: false
        });
    }

    setupObjects() {
        this.interactiveObjects = [
            {
                id: 'bookshelf',
                name: '书架',
                x: 50,
                y: 100,
                width: 120,
                height: 300,
                onClick: (game) => this.handleBookshelfClick(game),
                hint: '书架上有很多书，也许其中藏着什么线索？'
            },
            {
                id: 'desk',
                name: '书桌',
                x: 200,
                y: 300,
                width: 200,
                height: 150,
                onClick: (game) => this.handleDeskClick(game),
                hint: '书桌上有一个带锁的抽屉，需要密码才能打开。'
            },
            {
                id: 'cabinet',
                name: '柜子',
                x: 600,
                y: 120,
                width: 100,
                height: 180,
                onClick: (game) => this.handleCabinetClick(game),
                hint: '这个柜子看起来可以打开，里面可能有有用的东西。'
            },
            {
                id: 'wall_clock1',
                name: '挂钟（左）',
                x: 300,
                y: 50,
                width: 80,
                height: 80,
                clockTime: { hour: 7, minute: 0 },
                onClick: (game) => this.handleClockClick(game, 1),
                hint: '这个挂钟指向7:00，记住这个时间。'
            },
            {
                id: 'wall_clock2',
                name: '挂钟（中）',
                x: 400,
                y: 40,
                width: 100,
                height: 100,
                clockTime: { hour: 3, minute: 15 },
                onClick: (game) => this.handleClockClick(game, 2),
                hint: '这个挂钟指向3:15，时针和分针的位置很特别。'
            },
            {
                id: 'wall_clock3',
                name: '挂钟（右）',
                x: 520,
                y: 55,
                width: 70,
                height: 70,
                clockTime: { hour: 9, minute: 30 },
                onClick: (game) => this.handleClockClick(game, 3),
                hint: '这个挂钟指向9:30，分针指向6的位置。'
            },
            {
                id: 'grandfather_clock',
                name: '落地大钟',
                x: 320,
                y: 140,
                width: 160,
                height: 280,
                onClick: (game) => this.handleGrandfatherClockClick(game),
                hint: '这是房间里最大的钟，看起来是主要的机关。'
            },
            {
                id: 'door',
                name: '大门',
                x: 680,
                y: 200,
                width: 100,
                height: 200,
                onClick: (game) => this.handleDoorClick(game),
                hint: '这是唯一的出口，但被锁住了。需要找到方法打开它。'
            }
        ];

        this.collectibles = [
            {
                id: 'collect_paper1',
                item: this.items.paper1,
                x: 80,
                y: 200,
                width: 40,
                height: 40,
                collected: false
            },
            {
                id: 'collect_paper2',
                item: this.items.paper2,
                x: 340,
                y: 180,
                width: 35,
                height: 35,
                collected: false
            }
        ];
    }

    handleBookshelfClick(game) {
        const collectible = this.collectibles.find(c => c.id === 'collect_paper1');
        if (collectible && !collectible.collected) {
            collectible.collected = true;
            game.inventory.addItem(this.items.paper1);
            game.updateInventoryDisplay();
            game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + this.items.paper1.name);
            game.updateProgress('first_item');
        } else {
            game.showMessage('书架上还有很多书，但没有发现其他有用的东西。');
        }
    }

    handleDeskClick(game) {
        if (this.passwordPuzzle.solved) {
            if (!this.drawerOpened) {
                this.drawerOpened = true;
            }
            if (!game.inventory.hasItem('key1')) {
                game.inventory.addItem(this.items.key1);
                game.updateInventoryDisplay();
                game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + this.items.key1.name);
            } else {
                game.showMessage('抽屉已经打开过了，里面没有其他东西。');
            }
        } else {
            game.openPuzzle(this.passwordPuzzle);
        }
    }

    handleCabinetClick(game) {
        if (!this.cabinetOpened) {
            this.cabinetOpened = true;
            game.inventory.addItem(this.items.gear);
            game.updateInventoryDisplay();
            game.showMessage(Constants.MESSAGES.ITEM_COLLECTED + this.items.gear.name);
            game.updateProgress('second_item');
        } else {
            game.showMessage('柜子已经空了。');
        }
    }

    handleClockClick(game, clockNum) {
        const clockObj = this.interactiveObjects.find(o => o.id === `wall_clock${clockNum}`);
        if (clockObj && clockObj.clockTime) {
            game.showMessage(`这个挂钟指向 ${clockObj.clockTime.hour}:${clockObj.clockTime.minute.toString().padStart(2, '0')}`);
        }
    }

    handleGrandfatherClockClick(game) {
        if (this.clockPuzzle.solved) {
            game.showMessage('大钟已经被调整到正确的时间，机关已启动。');
        } else {
            const selectedItem = game.inventory.getSelectedItem();
            if (selectedItem && selectedItem.id === 'gear') {
                game.openPuzzle(this.clockPuzzle);
            } else if (game.inventory.hasItem('gear')) {
                game.showMessage('你需要先从物品栏中选择齿轮，然后再点击大钟。');
            } else {
                game.showMessage('大钟缺少一些零件，无法操作。也许需要找到齿轮之类的东西。');
            }
        }
    }

    handleDoorClick(game) {
        const hasKey = game.inventory.hasItem('key1');
        const clockSolved = this.clockPuzzle.solved;

        if (hasKey && clockSolved) {
            this.doorOpen = true;
            game.inventory.removeItem('key1');
            game.updateInventoryDisplay();
            game.showMessage('钥匙插入锁孔，咔嚓一声，门缓缓打开了！');
            setTimeout(() => {
                game.completeScene();
            }, 1500);
        } else if (!hasKey && !clockSolved) {
            game.showMessage('门被锁住了，而且似乎还有一个机关需要激活。需要找到钥匙并解开机关。');
        } else if (!hasKey) {
            game.showMessage('机关已经激活了，但门还是需要钥匙才能打开。');
        } else {
            game.showMessage('钥匙可以插入锁孔，但似乎还有一个机关没有激活。');
        }
    }

    render(renderer) {
        renderer.drawBackground();
        
        renderer.drawWall(0, 0, 800, 80);
        renderer.drawWall(0, 350, 800, 250);
        renderer.drawFloor(0, 80, 800, 270);
        
        renderer.drawRect(0, 0, 50, 600, '#0f3460');
        renderer.drawRect(750, 0, 50, 600, '#0f3460');
        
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
        switch (obj.id) {
            case 'bookshelf':
                renderer.drawBookshelf(obj.x, obj.y, obj.width, obj.height);
                break;
                
            case 'desk':
                renderer.drawTable(obj.x, obj.y, obj.width, obj.height);
                if (this.passwordPuzzle.solved) {
                    renderer.drawRect(obj.x + 30, obj.y + 30, 140, 30, '#1a1a1a');
                }
                break;
                
            case 'cabinet':
                renderer.drawCabinet(obj.x, obj.y, obj.width, obj.height, this.cabinetOpened, !this.cabinetOpened);
                break;
                
            case 'wall_clock1':
            case 'wall_clock2':
            case 'wall_clock3':
                const radius = obj.width / 2;
                const clockTime = obj.clockTime || { hour: 12, minute: 0 };
                renderer.drawClock(
                    obj.x + radius, 
                    obj.y + radius, 
                    radius, 
                    clockTime.hour, 
                    clockTime.minute
                );
                break;
                
            case 'grandfather_clock':
                renderer.drawRect(obj.x, obj.y, obj.width, obj.height, '#3d2914');
                renderer.drawRect(obj.x + 10, obj.y + 10, obj.width - 20, obj.height - 20, '#2d1f0f');
                renderer.drawClock(
                    obj.x + obj.width / 2,
                    obj.y + 80,
                    50,
                    this.clockPuzzle.solved ? 3 : 12,
                    this.clockPuzzle.solved ? 0 : 0,
                    !this.clockPuzzle.solved
                );
                renderer.drawRect(obj.x + obj.width / 2 - 5, obj.y + 140, 10, 100, '#e94560');
                const pendulumY = obj.y + 240 + Math.sin(Date.now() / 500) * 10;
                const ctx = renderer.ctx;
                ctx.beginPath();
                ctx.arc(obj.x + obj.width / 2, pendulumY, 15, 0, Math.PI * 2);
                ctx.fillStyle = '#e94560';
                ctx.fill();
                break;
                
            case 'door':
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
            if (collectible.id === 'collect_paper1') {
                game.updateProgress('first_item');
            } else if (collectible.id === 'collect_paper2') {
                game.updateProgress('second_item');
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
        this.cabinetOpened = false;
        this.drawerOpened = false;
        this.hoveredObject = null;
        
        this.collectibles.forEach(c => c.collected = false);
        
        this.passwordPuzzle.reset();
        this.clockPuzzle.reset();
    }
}
