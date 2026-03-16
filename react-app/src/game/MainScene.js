import Phaser from 'phaser';
import gameEvents from './GameEvents';

export default class MainScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainScene' });
        this.tileSize = 64;
        this.mapSize = 10;
        this.grid = []; // 2D array representing placed items

        // State
        this.currentTool = 'pointer'; // 'pointer', 'chair', 'plant'
    }

    create() {
        this.startX = this.cameras.main.centerX;
        this.startY = 150;

        // Initialize grid data structure
        for (let y = 0; y < this.mapSize; y++) {
            this.grid[y] = [];
            for (let x = 0; x < this.mapSize; x++) {
                this.grid[y][x] = null;
            }
        }

        // Layer groups for depth sorting
        this.floorLayer = this.add.group();
        this.objectLayer = this.add.group();

        this.drawFloor();

        // Hover highlight graphics
        this.highlightGraphics = this.add.graphics();
        this.highlightGraphics.setDepth(10);

        this.createPlayer();

        // Setup input handling
        this.input.on('pointermove', this.onPointerMove, this);
        this.input.on('pointerdown', this.onPointerDown, this);

        // Listen for React events
        gameEvents.on('setTool', (toolId) => {
            this.currentTool = toolId;
            console.log("Phaser tool changed to:", toolId);
        });

        gameEvents.on('emotionChange', (emotion) => {
            this.handleEmotion(emotion);
        });
    }

    drawFloor() {
        const floorGraphics = this.add.graphics();
        const tileColor = 0xdcb892;
        const lineColor = 0xc49c71;

        floorGraphics.lineStyle(1, lineColor, 1);
        floorGraphics.fillStyle(tileColor, 1);

        for (let y = 0; y < this.mapSize; y++) {
            for (let x = 0; x < this.mapSize; x++) {
                const { px, py } = this.cartToIso(x, y);

                floorGraphics.beginPath();
                floorGraphics.moveTo(px, py - this.tileSize / 4);
                floorGraphics.lineTo(px + this.tileSize / 2, py);
                floorGraphics.lineTo(px, py + this.tileSize / 4);
                floorGraphics.lineTo(px - this.tileSize / 2, py);
                floorGraphics.closePath();

                floorGraphics.fillPath();
                floorGraphics.strokePath();
            }
        }
    }

    createPlayer() {
        // Procedural player (a cylinder-like shape)
        const { px, py } = this.cartToIso(2, 2);

        this.playerGraphics = this.add.graphics();
        this.playerGraphics.fillStyle(0x3b82f6, 1); // Blue player
        // Body
        this.playerGraphics.fillRect(-15, -40, 30, 40);
        this.playerGraphics.fillStyle(0x2563eb, 1);
        // Head
        this.playerGraphics.fillCircle(0, -50, 20);

        this.playerGraphics.x = px;
        this.playerGraphics.y = py;
        this.playerGraphics.setDepth(100);

        this.playerPos = { x: 2, y: 2 };
        this.isMoving = false;

        // Emotion bubble
        this.emotionText = this.add.text(0, -80, '', { fontSize: '24px' }).setOrigin(0.5);
        this.emotionText.setDepth(101);
    }

    handleEmotion(emotionEmoji) {
        this.emotionText.setText(emotionEmoji);
        this.emotionText.x = this.playerGraphics.x;
        this.emotionText.y = this.playerGraphics.y - 80;

        // Simple jump animation
        this.tweens.add({
            targets: [this.playerGraphics, this.emotionText],
            y: '-=20',
            yoyo: true,
            duration: 150,
            repeat: 1
        });

        setTimeout(() => this.emotionText.setText(''), 3000);
    }

    cartToIso(cartX, cartY) {
        return {
            px: this.startX + (cartX - cartY) * (this.tileSize / 2),
            py: this.startY + (cartX + cartY) * (this.tileSize / 4)
        };
    }

    isoToCart(px, py) {
        const dx = px - this.startX;
        const dy = py - this.startY;

        const cartX = Math.round((dy / (this.tileSize / 4) + dx / (this.tileSize / 2)) / 2);
        const cartY = Math.round((dy / (this.tileSize / 4) - dx / (this.tileSize / 2)) / 2);

        return { x: cartX, y: cartY };
    }

    onPointerMove(pointer) {
        const { x, y } = this.isoToCart(pointer.x, pointer.y);

        this.highlightGraphics.clear();

        // Check bounds
        if (x >= 0 && x < this.mapSize && y >= 0 && y < this.mapSize) {
            const { px, py } = this.cartToIso(x, y);

            // Highlight color based on tool and if space is taken
            let highlightColor = 0xffffff;
            if (this.currentTool !== 'pointer') {
                highlightColor = this.grid[y][x] === null ? 0x4ade80 : 0xf87171; // Green if empty, Red if taken
            } else {
                highlightColor = 0xfacc15; // Yellow for movement
            }

            this.highlightGraphics.lineStyle(2, highlightColor, 0.8);
            this.highlightGraphics.fillStyle(highlightColor, 0.3);

            this.highlightGraphics.beginPath();
            this.highlightGraphics.moveTo(px, py - this.tileSize / 4);
            this.highlightGraphics.lineTo(px + this.tileSize / 2, py);
            this.highlightGraphics.lineTo(px, py + this.tileSize / 4);
            this.highlightGraphics.lineTo(px - this.tileSize / 2, py);
            this.highlightGraphics.closePath();
            this.highlightGraphics.fillPath();
            this.highlightGraphics.strokePath();
        }
    }

    onPointerDown(pointer) {
        const { x, y } = this.isoToCart(pointer.x, pointer.y);

        if (x >= 0 && x < this.mapSize && y >= 0 && y < this.mapSize) {
            if (this.currentTool === 'pointer') {
                this.movePlayerTo(x, y);
            } else {
                this.placeObject(this.currentTool, x, y);
                // Reset tool to pointer after placing
                this.currentTool = 'pointer';
                gameEvents.emit('toolReset');
            }
        }
    }

    movePlayerTo(x, y) {
        if (this.isMoving) return;

        // Basic movement (no pathfinding yet, just direct tween)
        const { px, py } = this.cartToIso(x, y);
        this.isMoving = true;
        this.playerPos = { x, y };

        this.tweens.add({
            targets: this.playerGraphics,
            x: px,
            y: py,
            duration: 500,
            ease: 'Power2',
            onUpdate: () => {
                // Keep emotion bubble above head
                this.emotionText.x = this.playerGraphics.x;
                this.emotionText.y = this.playerGraphics.y - 80;
            },
            onComplete: () => {
                this.isMoving = false;
                // Sort depths
                this.sortDepths();
            }
        });
    }

    placeObject(type, x, y) {
        if (this.grid[y][x] !== null) {
            console.log("Space occupied");
            return;
        }

        const { px, py } = this.cartToIso(x, y);
        const objGraphics = this.add.graphics();

        if (type === 'chair') {
            objGraphics.fillStyle(0x78350f, 1); // Dark brown
            objGraphics.fillRect(-10, -20, 20, 20); // Base
            objGraphics.fillStyle(0x92400e, 1);
            objGraphics.fillRect(-10, -40, 5, 20); // Back
        } else if (type === 'plant') {
            objGraphics.fillStyle(0xa16207, 1); // Pot
            objGraphics.fillRect(-10, -15, 20, 15);
            objGraphics.fillStyle(0x166534, 1); // Leaves
            objGraphics.fillCircle(0, -25, 15);
        } else if (type === 'table') {
            objGraphics.fillStyle(0x78350f, 1);
            objGraphics.fillRect(-20, -15, 40, 5); // Top
            objGraphics.fillRect(-15, -10, 5, 15); // Leg
            objGraphics.fillRect(10, -10, 5, 15);  // Leg
        }

        objGraphics.x = px;
        objGraphics.y = py;

        // Depth logic: Isometric depth sorting is generally cartX + cartY
        objGraphics.setDepth(x + y);
        this.grid[y][x] = type;

        this.sortDepths();
    }

    sortDepths() {
        // Player depth sorting based on location
        this.playerGraphics.setDepth(this.playerPos.x + this.playerPos.y + 0.5);
    }
}
