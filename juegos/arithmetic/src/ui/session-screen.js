class SessionScreen extends Phaser.GameObjects.Container {
    constructor(key, x, y) {
        let scene = Game.scene.getAt(0)
        super(scene, x, y)

        this.key = key
        this.scene = scene
        this.scene.add.existing(this)

        this.setSize(Game.scale.width, Game.scale.height)
        this.setAlpha(0)

        this._initialize()
        this.create()
    }

    setBackgroundColor(color) {
        this.backgroundImage.setTint(Phaser.Display.Color.ValueToColor(this.backgroundColor = color).color)
    }

    setTextColor(color) {
        this.textColor = Phaser.Display.Color.ValueToColor(color).rgba
    }

    addText(x, y, text, props = {}) {
        let element = this.scene.add.text(x, y, text, {
            color: props.color || this.textColor,
            fontSize: props.fontSize || '3em',
            fontFamily: props.fontFamily || 'Montserrat',
            fontStyle: props.fontStyle || '300',
            align: props.align || 'center', // Center align the text
            wordWrap: props.wordWrap || { width: this.width - 40, useAdvancedWrap: true } // Wrap text within the screen width
        })

        const defaultOrigin = 0.5; // Center origin

        if (props.origin == null) element.setOrigin(defaultOrigin)
        else if (typeof (props.origin) == 'number') element.setOrigin(props.origin)
        else if (typeof (props.origin) == 'object') element.setOrigin(props.origin.x || defaultOrigin, props.origin.y || defaultOrigin)

        this.add(element)
        return element
    }

    addButton(x, y, text, props) {
        let element = new Button(this.scene, x, y, text, props)
        this.add(element)
        return element
    }

    show() {
        this.onEnter(this.key)
    }

    hide() {
        this.onExit(this.key)
    }

    onEnter(againstScreen) {
        if(this.tween != null) this.tween.stop()
        this.tween = this.scene.tweens.addCounter({
            from: this.alpha,
            to: 1,
            duration: 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setAlpha(tween.getValue())
            }
        })
    }

    onExit(againstScreen) {
        if(this.tween != null) this.tween.stop()
        
        this.tween = this.scene.tweens.addCounter({
            from: this.alpha,
            to: 0,
            duration: 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setAlpha(tween.getValue())
            }
        })
    }

    create() {

    }

    _initialize() {
        this.add(this.backgroundImage = this.scene.add.image(0, 0, 'pixel'))
        this.backgroundImage.setScale(this.width, this.height)
        this.backgroundImage.setOrigin(0)
    }
}