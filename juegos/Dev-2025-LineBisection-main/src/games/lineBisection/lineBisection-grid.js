class LineBisectionGrid extends Phaser.GameObjects.Container {
    constructor(scene, x, y, width, height, gameController) {
        super(scene, x, y);
        scene.add.existing(this); // Add the container to the scene

        this.scene = scene;
        this.width = width;
        this.height = height;
        this.gameController = gameController;

        this._createLine();
    }

    // Create and setup graphics for the line and the clickable indicator
    _createLine() {
        // ...existing code...
        this.lineGraphics = this.scene.add.graphics();
        this.lineGraphics.setDepth(100);
        this.add(this.lineGraphics);
        // Nuevo: gráfico para indicar la zona clickeable
        this.indicatorGraphics = this.scene.add.graphics();
        this.indicatorGraphics.setDepth(99);
        this.add(this.indicatorGraphics);
    }

    // Listen for user input (touch/click) on the line, considering both X and Y
    listen(callback) {
        this.scene.input.on('pointerdown', (pointer) => {
            const lineWidth = 700;
            const lineHeight = 6;
            
            const rectX = this.safeX - errorRangeWidth / 2;
            const rectY = this.safeY - errorRangeHeight / 2;

            if (pointer.x < rectX || pointer.x > rectX + errorRangeWidth ||
                pointer.y < rectY || pointer.y > rectY + errorRangeHeight) {
                callback(null);
                return;
            }
            
            // Compute normalized values relative to the line center
            const normalizedX = (pointer.x - this.safeX) / lineWidth;
            const normalizedY = (pointer.y - this.safeY) / lineHeight;
            const clampedX = Math.max(-0.5, Math.min(0.5, normalizedX));
            const clampedY = Math.max(-0.5, Math.min(0.5, normalizedY));
            const roundedX = Math.round(clampedX * 100) / 100;
            const roundedY = Math.round(clampedY * 100) / 100;
            callback({ x: roundedX, y: roundedY });
        });
    }

    async setLine(lineId, posX, posY) {
        // Clear any existing line and indicator
        this.lineGraphics.clear();
        this.indicatorGraphics.clear();

        const lineWidth = 700;
        const lineHeight = 6;
        const color = lineId === 'linea' ? 0x000000 : 0xFF0000;

        // Ensure the position stays within the visible area
        const safeX = Math.max(lineWidth / 2, Math.min(this.scene.cameras.main.width - lineWidth / 2, posX));
        const safeY = Math.max(lineHeight / 2, Math.min(this.scene.cameras.main.height - lineHeight / 2, posY));
        this.safeX = safeX;
        this.safeY = safeY;

        // Draw the line
        this.lineGraphics.fillStyle(color, 1);
        this.lineGraphics.fillRect(safeX - lineWidth / 2, safeY - lineHeight / 2, lineWidth, lineHeight);

        // Descomentar para mostrar el rectángulo de error
        // const errorRangeWidth = lineWidth * 0.2;
        // const errorRangeHeight = lineHeight * 5;
        // this.indicatorGraphics.lineStyle(2, 0x00FF00, 1);
        // this.indicatorGraphics.strokeRect(safeX - errorRangeWidth / 2, safeY - errorRangeHeight / 2, errorRangeWidth, errorRangeHeight);
    }

    async fadeInLine(duration) {
        // ...existing code...
        this.lineGraphics.setVisible(true);
        return new Promise(resolve => {
            this.scene.tweens.add({
                targets: this.lineGraphics,
                alpha: 1,
                duration: duration,
                ease: 'Power2',
                onComplete: resolve
            });
        });
    }

    async fadeOutLine(duration) {
        // ...existing code...
        return new Promise(resolve => {
            this.scene.tweens.add({
                targets: this.lineGraphics,
                alpha: 0,
                duration: duration,
                ease: 'Power2',
                onComplete: () => {
                    this.lineGraphics.setVisible(false);
                    resolve();
                }
            });
        });
    }

    showLine() {
        // ...existing code...
        this.lineGraphics.setVisible(true);
    }

    hideLine() {
        // ...existing code...
        this.lineGraphics.setVisible(false);
    }
}