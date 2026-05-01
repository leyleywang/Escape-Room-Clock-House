export const Constants = {
    ITEM_TYPES: {
        KEY: 'key',
        PAPER: 'paper',
        GEAR: 'gear',
        CLOCK_PART: 'clock_part'
    },

    PUZZLE_TYPES: {
        PASSWORD: 'password',
        CLOCK: 'clock',
        COMBINATION: 'combination'
    },

    RATINGS: {
        EXCELLENT: {
            name: '优秀',
            stars: 3,
            maxTime: 300
        },
        GOOD: {
            name: '良好',
            stars: 2,
            maxTime: 600
        },
        FAIR: {
            name: '合格',
            stars: 1,
            maxTime: 900
        }
    },

    DAILY_HINTS: 3,

    MESSAGES: {
        ITEM_COLLECTED: '获得物品：',
        PUZZLE_SOLVED: '谜题已解开！',
        WRONG_PASSWORD: '密码错误，请再试一次',
        DOOR_LOCKED: '门被锁住了，需要找到钥匙或解开机关',
        NO_HINTS_LEFT: '今日提示次数已用完',
        HINT_USED: '已使用提示，剩余次数：',
        GAME_COMPLETED: '恭喜你成功逃脱！'
    },

    COLORS: {
        background: '#1a1a2e',
        wall: '#16213e',
        floor: '#0f3460',
        accent: '#e94560',
        text: '#e0e0e0',
        highlight: '#4ade80'
    },

    CANVAS: {
        WIDTH: 800,
        HEIGHT: 600
    }
};
