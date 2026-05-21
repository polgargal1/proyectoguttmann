class SessionUI extends Phaser.GameObjects.Container {
    constructor(startScreen) {
        let scene = Game.scene.getAt(0)
        super(scene, 0, 0)

        this.scene = scene;
        this.scene.add.existing(this)
        this.hidden = startScreen != null

        this._initializeScreens()

        if(startScreen != null) this.navigateTo(startScreen)
    }

    navigateTo(screen) {
        if(screen == undefined) throw new Error("You must specify a screen to navigate to! Received value is " + screen)
        else if(!(screen in this.registeredScreens)) throw new Error("The received session UI screen (" + screen + ") is not registered!")

        if(this.currentScreen != null) this.currentScreen.onExit(screen)
        this.registeredScreens[screen].onEnter(this.currentScreen)
        return this.currentScreen = this.registeredScreens[screen]
    }

    _initializeScreens() {
        this.registeredScreens = {
            countdown: new CountdownScreen(),
            introduction: new IntroductionScreen(),
            tutorial: new TutorialScreen(),
            feedback: new FeedbackScreen()
        }

        this.registeredScreens.introduction.setDepth(1)

        Object.values(this.registeredScreens).forEach(screen => {
            this.add(screen)
        });
    }
}

SessionUI.screens = {
    countdown: "countdown",
    introduction: "introduction",
    tutorial: "tutorial",
    feedback: "feedback"
}