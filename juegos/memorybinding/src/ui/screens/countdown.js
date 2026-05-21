class CountdownScreen extends SessionScreen {
    constructor() {
        super(SessionUI.screens.countdown, 0, 0)

        this.setDepth(-1)
    }

    create() {
        this.setBackgroundColor("#FFFFFF")
        this.setTextColor(Game.registry.get('gamedata').color)

        this.numbersSpacing = 100

        this._createNumbers()
    }

    reset() {
        this.setX(0)
        this.setAlpha(1)
        this.numbersContainer.setX(0)
        this.numbersContainer.first.countdownNumber.setActive(true)
    }

    run() {
        this.reset()

        return new Promise(resolve => {
            this.currentNumberIndex = 0

            let interval = setInterval(() => {
                if (this.currentNumberIndex == 2) {
                    clearInterval(interval)
                    this.numbersContainer.last.countdownNumber.setActive(false)
                    this.hide()
                    resolve()
                } else {
                    this.scene.tweens.addCounter({
                        from: this.numbersContainer.x,
                        to: this.numbersContainer.x - this.numbersSpacing,
                        duration: 500,
                        ease: Phaser.Math.Easing.Sine.InOut,
                        onUpdate: (tween) => {
                            this.numbersContainer.setX(tween.getValue())
                        }
                    })

                    this.currentNumberIndex++

                    let previousNumber = this.numbersContainer.list[this.currentNumberIndex - 1].countdownNumber
                    let currentNumber = this.numbersContainer.list[this.currentNumberIndex].countdownNumber

                    previousNumber.setActive(false)
                    currentNumber.setActive(true)
                }
            }, 1000);
        })
    }

    onEnter() {
        if(this.tween != null) this.tween.stop()

        this.reset()
    }

    onExit(againstScreen) {
        if(againstScreen == this.key) {
            if(this.tween != null) this.tween.stop()
            this.tween = this.scene.tweens.addCounter({
                from: this.x,
                to: -Game.scale.width,
                duration: 1000,
                ease: Phaser.Math.Easing.Sine.InOut,
                onUpdate: (tween) => {
                    this.setX(tween.getValue())
                    this.setAlpha(1 - tween.progress * 1.5)
                }
            })
        } else super.onExit(againstScreen)
    }

    _createNumbers() {
        this.numbersContainer = this.scene.add.container(0, 0)
        this.numbersContainer.setSize(this.width, this.height)

        let x = this.numbersContainer.width / 2
        let y = this.numbersContainer.height / 2

        this.numbersContainer.add((this.numberThree = new CountdownNumber(this, x, y, '3', true)).text)
        this.numbersContainer.add((this.numberTwo = new CountdownNumber(this, x + this.numbersSpacing, y, '2')).text)
        this.numbersContainer.add((this.numberOne = new CountdownNumber(this, x + this.numbersSpacing * 2, y, '1')).text)

        this.add(this.numbersContainer)
    }
}

class CountdownNumber {
    constructor(screen, x, y, number, active = false) {
        this.unactiveNumberAlpha = 0.5
        this.unactiveNumberSize = 8
        this.activeNumberSize = 10

        this.screen = screen

        this.text = screen.addText(x, y, number, {
            fontSize: (active ? this.activeNumberSize : this.unactiveNumberSize) + "em",
            fontStyle: "700",
            origin: 0.5,
            align: 'center'
        })

        this.text.countdownNumber = this

        this.text.setAlpha(active ? 1 : this.unactiveNumberAlpha)
    }

    setActive(active) {
        this.screen.scene.tweens.add({
            targets: this.text,
            alpha: active ? 1 : this.unactiveNumberAlpha,
            duration: 500,
            ease: Phaser.Math.Easing.Sine.InOut
        })

        this.screen.scene.tweens.addCounter({
            from: active ? this.unactiveNumberSize : this.activeNumberSize,
            to: active ? this.activeNumberSize : this.unactiveNumberSize,
            duration: 500,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.text.setFontSize(tween.getValue() + "em")
            }
        })
    }
}