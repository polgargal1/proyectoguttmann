class Button extends Phaser.GameObjects.Container {
    constructor(scene, x, y, text, props) {
        super(scene, x, y)

        this.startingPosition = { x, y }

        this.scene = scene

        let paddingX = props.padding?.x || 100
        let paddingY = props.padding?.y || 25

        const defaultOrigin = 0.5

        let originX = null
        let originY = null

        if (props.origin != null) {
            if (typeof (props.origin) == 'number') {
                originX = originY = props.origin
            } else if (typeof (props.origin == 'object')) {
                originX = props.origin.x ?? defaultOrigin
                originY = props.origin.y ?? defaultOrigin
            }
        }

        if (originX == null) originX = defaultOrigin
        if (originY == null) originY = defaultOrigin

        this.text = this.scene.add.text(0, 0, text, {
            color: props.textColor || Game.registry.get('gamedata').color,
            fontSize: props.fontSize || "4em",
            fontFamily: props.fontFamily || "Montserrat"
        })

        this.text.setOrigin(0.5)

        let imageWidth = (props.width != null ? props.width : this.text.width) + paddingX
        let imageHeight = (props.height != null ? props.height : this.text.height) + paddingY

        this.image = this.scene.add.nineslice(0, 0, imageWidth, imageHeight, 'box-rounded', 16);
        this.image.setOrigin(originX, originY)
        this.image.setTint(Phaser.Display.Color.ValueToColor(props.color || 0xFFFFFF).color)
        this.image.setInteractive()

        let textX = this.image.width / 2 + -this.image.width * originX
        let textY = this.image.height / 2 + -this.image.height * originY

        this.text.setPosition(textX, textY)

        this.add(this.image)
        this.add(this.text)

        this.scene.add.existing(this)
    }

    setInteractable(interactable) {
        if (interactable) this.image.setInteractive()
        else this.image.disableInteractive()
        this.interactable = interactable
    }

    setText(text) {
        this.text.setText(text)
    }

    setVisible(visible, time = 1000) {
        if (this.tween != null) this.tween.stop()

        this.tween = this.scene.tweens.addCounter({
            from: this.y,
            to: visible ? this.startingPosition.y : this.startingPosition.y + 50,
            duration: time,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setY(tween.getValue())
            }
        })

        this.tween = this.scene.tweens.addCounter({
            from: this.alpha,
            to: visible ? 1 : 0,
            duration: time,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setAlpha(tween.getValue())
            }
        })
    }

    listen(callback) {
        this.image.on('pointerdown', callback, this);
    }
}
