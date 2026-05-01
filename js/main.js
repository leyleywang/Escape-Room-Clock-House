import { Game } from './core/Game.js';

document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    window.game = game;
    
    console.log('密室逃脱：钟表之家 已加载');
    console.log('游戏说明：');
    console.log('- 点击场景中的物体进行探索');
    console.log('- 收集的物品会显示在底部物品栏');
    console.log('- 点击物品栏中的物品可以选中，然后在场景中使用');
    console.log('- 遇到困难时可以点击"提示"按钮获得帮助（每日3次免费机会）');
    console.log('- 点击"菜单"按钮可以暂停或重新开始游戏');
});
