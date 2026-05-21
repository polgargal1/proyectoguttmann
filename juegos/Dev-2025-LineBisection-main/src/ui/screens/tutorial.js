class TutorialScreen extends SessionScreen {
    constructor() {
        super(SessionUI.screens.tutorial, Game.scale.width, 0);
    }

    create() {
        this.setBackgroundColor(Game.registry.get('gamedata').color); // Fondo del tutorial
        this.setTextColor("#FFFFFF");

        this.controlsBarHeight = 125;
        this.controlsBarPadding = { x: 60, y: 40 };
        this.finalControlsButtonsSpacing = 100;

        this.currentSlideIndex = 0;

        this._createSlides();
        this._createControls();
        this._createFinalControls();
    }

    next() {
        if (this.currentSlideIndex < this.slidesContainer.list.length - 1) {
            this.toSlide(this.currentSlideIndex + 1);

            if (this.currentSlideIndex === this.slidesContainer.list.length - 1) {
                this.scene.tweens.addCounter({
                    from: 1,
                    to: 0,
                    duration: 150,
                    ease: Phaser.Math.Easing.Sine.InOut,
                    onUpdate: (tween) => {
                        this.controlsContainer.setAlpha(tween.getValue());
                    },
                });
            }
        }
    }

    previous() {
        if (this.currentSlideIndex > 0) this.toSlide(this.currentSlideIndex - 1);
    }

    repeat() {
        this.scene.tweens.addCounter({
            from: 0,
            to: 1,
            duration: 150,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.controlsContainer.setAlpha(tween.getValue());
            },
        });

        this.toSlide(0);
    }

    continue() {
        this.scene.gameRunner.run();
    }

    toSlide(index) {
        this.currentSlideIndex = index;
        this.scene.tweens.addCounter({
            from: this.slidesContainer.x,
            to: -Game.scale.width * this.currentSlideIndex,
            duration: 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.slidesContainer.setX(tween.getValue());
            },
        });
    }

    onEnter(againstScreen) {
        if (this.tween != null) this.tween.stop();

        this.setAlpha(1);
        this.tween = this.scene.tweens.addCounter({
            from: this.x,
            to: 0,
            duration: againstScreen === undefined ? 0 : 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setX(tween.getValue());
            },
        });
    }

    onExit(againstScreen) {
        if (this.tween != null) this.tween.stop();
        this.tween = this.scene.tweens.addCounter({
            from: this.x,
            to: -Game.scale.width,
            duration: 1000,
            ease: Phaser.Math.Easing.Sine.InOut,
            onUpdate: (tween) => {
                this.setX(tween.getValue());
            },
        });
    }

    _createSlides() {
        this.slidesContainer = this.scene.add.container(0, 0);

        let slides = Game.registry.get('gamedata').tutorial;

        for (let i = 0; i < slides.length; i++) {
            let slide = slides[i];
            let slideContainer = this.scene.add.container(
                Math.round(Game.scale.width * i),
                Math.round(this.y)
            );
            slideContainer.setSize(Game.scale.width, Game.scale.height - this.controlsBarHeight);

            let x = Math.round(slideContainer.width / 2);
            let y = Math.round(slideContainer.height / 2);

            // Añadir texto al contenedor
            let slideText = this.addText(x, y, slide.message, {
                fontSize: '6em',
                fontStyle: '400',
                origin: { y: 0.5 },
                wordWrap: { width: Math.round(Game.scale.width / 2) },
            });
            slideContainer.add(slideText);

            // Añadir sprite del tutorial
            

            // Animar el sprite si es necesario
            if (slide.spriteAnimation) {
                let frameNames = this.scene.anims.generateFrameNames('Tutorial', {
                    start: slide.spriteAnimationStart,
                    end: slide.spriteAnimationEnd,
                    zeroPad: 0,
                    prefix: 'img',
                    suffix: '.png',
                });

                this.scene.anims.create({
                    key: slide.animationUniqueKey,
                    frames: frameNames,
                    frameRate: 15,
                    repeat: -1,
                });

            }

            this.slidesContainer.add(slideContainer);
        }

        this.slidesContainer.setSize(
            Math.round(Game.scale.width * slides.length),
            Math.round(Game.scale.height)
        );
        this.add(this.slidesContainer);
    }

    _createControls() {
        this.controlsContainer = this.scene.add.container(0, Game.scale.height - this.controlsBarHeight);
        this.controlsContainer.setSize(Game.scale.width, this.controlsBarHeight);

        this.previousButton = this.addButton(
            this.controlsBarPadding.x,
            this.controlsContainer.height - this.controlsBarPadding.y,
            'Anterior',
            {
                height: this.controlsBarHeight - this.controlsBarPadding.y * 2,
                origin: { x: 0, y: 1 },
                padding: { x: 250, y: 50 },
            }
        );

        this.nextButton = this.addButton(
            this.controlsContainer.width - this.controlsBarPadding.x,
            this.controlsContainer.height - this.controlsBarPadding.y,
            'Siguiente',
            {
                height: this.controlsBarHeight - this.controlsBarPadding.y * 2,
                origin: { x: 1, y: 1 },
                padding: { x: 250, y: 50 },
            }
        );

        this.previousButton.listen(() => this.previous());
        this.nextButton.listen(() => this.next());

        this.controlsContainer.add(this.previousButton);
        this.controlsContainer.add(this.nextButton);

        this.add(this.controlsContainer);
    }

    _createFinalControls() {
        let slides = Game.registry.get('gamedata').tutorial;
        let finalControlsSlideContainer = this.scene.add.container(Game.scale.width * slides.length, this.y);
        finalControlsSlideContainer.setSize(Game.scale.width, Game.scale.height);

        let x = Math.round(finalControlsSlideContainer.width / 2);
        let y = Math.round(finalControlsSlideContainer.height / 2);

        this.repeatButton = this.addButton(x - this.finalControlsButtonsSpacing, y, 'Repetir tutorial', {
            origin: { x: 1 },
            padding: { x: 250, y: 50 },
        });

        this.continueButton = this.addButton(x + this.finalControlsButtonsSpacing, y, 'Comenzar prueba', {
            origin: { x: 0 },
            padding: { x: 250, y: 50 },
        });

        this.repeatButton.listen(() => this.repeat());
        this.continueButton.listen(() => this.continue());

        finalControlsSlideContainer.add(this.repeatButton);
        finalControlsSlideContainer.add(this.continueButton);

        this.slidesContainer.add(finalControlsSlideContainer);
    }
}
