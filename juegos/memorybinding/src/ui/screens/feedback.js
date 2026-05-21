class FeedbackScreen extends SessionScreen {
    constructor() {
        super(SessionUI.screens.trialFeedback, 0, 0)
    }

    create() {
        this.setBackgroundColor(Game.registry.get('gamedata').color)
        this.setTextColor("#FFFFFF")

        let x = Game.scale.width / 2
        let y = Game.scale.height / 2

        this.labelText = this.addText(x, y - 200, "Tarea fallida", {
            origin: 0.5,
            align: 'center'
        })

        this.labelText.setAlpha(0.75)

        this.feedbackText = this.addText(x, y - 100, 'Algún mensaje de feedback al fallar el trial', {
            fontSize: '4em',
            fontStyle: '400',
            align: 'center',
            origin: 0.5,
            wordWrap: {
                width: Game.scale.width - 250
            }
        })

        this.continueButton = this.addButton(x, y + 200, 'Reintentar', {
            origin: {
                x: 0.5,
                y: 0.5
            },
            padding: {
                x: 250,
                y: 50
            }
        })
    }
    
    setInformation(label, feedback, button) {
        this.labelText.setText(label)
        this.feedbackText.setText(feedback)
        this.continueButton.setText(button)
        return this
    }

    wait() {
        return new Promise(resolve => {
            this.continueButton.listen(() => {
                resolve()
            })
        })
    }

    onEnter(againstScreen) {
        if(this.tween != null) this.tween.stop()
        this.setX(0)
        this.tween = this.scene.tweens.addCounter({
            from: this.alpha,
            to: 1,
            duration: 500,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setAlpha(tween.getValue())
            }
        })
    }

    onExit(againstScreen) {
        if(this.tween != null) this.tween.stop()
        this.tween = this.scene.tweens.addCounter({
            from: this.x,
            to: -Game.scale.width,
            duration: 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setX(tween.getValue())
                this.setAlpha(1 - tween.progress)
            }
        })
    }
}