const COLOR_BUTTON = 0x007BFF; // Azul (puedes cambiarlo según tus necesidades)
const COLOR_TEXT_WHITE = '#FFFFFF'; // Blanco para el texto

class MemoryBindingGrid extends Phaser.GameObjects.Container {
    constructor(scene, x, y, width, height, gameController) {
        super(scene, x, y);

        this.scene = scene;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.gameController = gameController;

        this._createImages(); // Crear las imágenes para las partes 1 y 2
        this.buttons = this._createButtons(); // Crear los botones de IGUAL y DIFERENTE
    }

    _createImages() {
        // Increase the horizontal distance between the images
        this.imageLeft = this.scene.add.image(this.width / 2 - 200, this.height / 2, 'trial1.1') // Adjusted position
            .setOrigin(0.5)
            .setVisible(false);

        this.imageRight = this.scene.add.image(this.width / 2 + 200, this.height / 2, 'trial1.2') // Adjusted position
            .setOrigin(0.5)
            .setVisible(false);

        this.add(this.imageLeft);
        this.add(this.imageRight);
    }

    _createButtons() {
        // Crear los botones de IGUAL y DIFERENTE
        return this.scene.rexUI.add.buttons({
            x: this.width / 2,
            y: this.height - 100,
            orientation: 'left-to-right',
            buttons: [
                this._createButton('IGUAL'),
                this._createButton('DIFERENTE')
            ],
            expand: false,
            click: {
                mode: 'pointerup',
                clickInterval: 100
            },
            space: { left: 20, right: 20, item: 50 }
        })
            .layout()
            .setVisible(false); // Ocultar inicialmente
    }

    _createButton(text) {
        return this.scene.rexUI.add.label({
            width: 200,
            height: 80,
            background: this.scene.rexUI.add.roundRectangle(0, 0, 0, 0, 10, COLOR_BUTTON),
            text: this.scene.add.text(0, 0, text, {
                fontFamily: 'Montserrat',
                color: COLOR_TEXT_WHITE,
                fontSize: '30px',
                align: 'center'
            }).setOrigin(0.5),
            align: 'center',
            space: { left: 10, right: 10, top: 10, bottom: 10 }
        }).setOrigin(0.5);
    }

    showImages(part1Images, part2Images, isPart2) {
        // Ensure textures are updated correctly
        const images = isPart2 ? part2Images : part1Images;

        if (images[0] && images[1]) {
            this.imageLeft.setTexture(images[0]).setVisible(true);
            this.imageRight.setTexture(images[1]).setVisible(true);
        } else {
            console.error('Invalid image keys provided:', images);
        }
    }

    hideImages() {
        // Ocultar las imágenes
        this.imageLeft.setVisible(false);
        this.imageRight.setVisible(false);
    }

    showButtons() {
        // Mostrar los botones de IGUAL y DIFERENTE
        this.buttons.setVisible(true);
    }

    hideButtons() {
        // Ocultar los botones
        this.buttons.setVisible(false);
    }

    listen(callback) {
        // Escuchar los clics en los botones
        this.buttons.off('button.click');
        this.buttons.on('button.click', (button, index) => {
            callback(index === 0 ? 'IGUAL' : 'DIFERENTE'); // Retornar "IGUAL" o "DIFERENTE"
        });
    }
}