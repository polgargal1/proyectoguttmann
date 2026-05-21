window.Game = new Phaser.Game({
    type: Phaser.WEBGL,
    transparent: true,
    backgroundColor: 0xFFFFFF,
    parent: 'phaserdiv',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1920,
        height: 1080
    },
    audio: {
        noAudio: true
    },
    plugins: {
        global: [NineSlice.Plugin.DefaultCfg]
    },
    scene: {
        pack: {
            files: [
                {
                    type: 'plugin',
                    key: 'rexwebfontloaderplugin',
                    url: '/assets/libraries/rexwebfontloaderplugin.min.js',
                    start: true
                }
            ]
        },
        input: {
            mouse: {
                target: null,
                capture: true
            }
        },
        preload: function () {
            this.plugins.get('rexwebfontloaderplugin').addToScene(this)

            this.load.scenePlugin('rexuiplugin', '/assets/libraries/rexuiplugin.min.js', 'rexUI', 'rexUI');

            this.load.image('box-rounded', 'assets/box-rounded.png')
            this.load.image('pixel', 'assets/pixel.png')
            //this.load.image('transparent', 'assets/transparent.png')

            this.load.rexWebFont({
                google: {
                    families: ['Montserrat:300,400,500,700','Sen']
                },
            })

            Game.registry.get('gamedata').preload(this)
        },
        create: function () {
            this.gameRunner = new GameRunner()
            this.sessionUi = new SessionUI(SessionUI.screens.introduction)
            this.gameRunner.load(Game.registry.get('gamedata').controller)
        }
    }
})