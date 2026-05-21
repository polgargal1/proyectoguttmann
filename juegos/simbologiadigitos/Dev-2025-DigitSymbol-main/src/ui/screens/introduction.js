class IntroductionScreen extends SessionScreen {
    constructor() {
        super(SessionUI.screens.introduction, 0, 0)
    }

    create() {
        const tutorialData = Game.registry.get('gamedata').tutorial
        this.setBackgroundColor(Game.registry.get('gamedata').color)
        this.setTextColor("#FFFFFF")

        let continueButtonText = ( tutorialData.length ) ? 'Continuar' : 'Empezar';

        let x = Game.scale.width / 2
        let y = Game.scale.height / 2

        this.addText(x, y - 250, Game.registry.get('gamedata').presentation.label, {
            fontSize: '14em',
            fontStyle: '400',
            origin: 0.5,
            align: 'center'
        })
        
        this.addText(x, y - 20, Game.registry.get('gamedata').presentation.message, {
            fontSize: '6em',
            fontStyle: '400',
            align: 'center',
            origin: 0.5,
            wordWrap: {
                width: Game.scale.width - 250
            }
        })

        this.continueButton = this.addButton(x, y + 200, continueButtonText, {
            origin: {
                x: 0.5,
                y: 0.5
            },
            padding: {
                x: 250,
                y: 50
            }
        })

        this.continueButton.listen(() => {
            const tutorialData = Game.registry.get('gamedata').tutorial

            this.continueButton.setVisible(false, 750)
            this.continueButton.setInteractable(false)

            if( tutorialData.length ){
                this.parentContainer.navigateTo(SessionUI.screens.tutorial)
            } else {
                this.scene.gameRunner.run()
            }
        })
    }

    onEnter(againstScreen) {
        if(this.tween != null) this.tween.stop()
        this.tween = this.scene.tweens.addCounter({
            from: this.alpha,
            to: 1,
            duration: againstScreen == undefined ? 0 : 1000,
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
            }
        })
    }
}