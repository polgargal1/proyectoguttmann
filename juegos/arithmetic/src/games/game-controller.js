class GameController extends Phaser.GameObjects.Container {
    constructor(scene, x, y) {
        super(scene, x, y)
        
        this.scene.add.existing(this)

        this.setAlpha(0)
        this.setDepth(-1)
        this.setSize(Game.scale.width, Game.scale.height)

        this.results = new (Game.registry.get('gamedata').resultsObject)()

        this.create()
    }

    create() {
        
    }

    async show() {
        if(this.tween) this.tween.stop()

        this.tween = this.scene.tweens.addCounter({
            from: this.alpha,
            to: 1,
            duration: 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setAlpha(tween.getValue())
            }
        })
        await this.delay(1000);
    }

    hide() {
        if(this.tween) this.tween.stop()
        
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

    getFeedback() {
        return this.settings
    }

    delay(milisec) {
        return new Promise( resolve => {
            setTimeout( () => { resolve('') }, milisec);
        })
    }
    
    async run(executionType, data) {
        
    }
}