class GameRunner {
    constructor() {
        this.scene = Game.scene.getAt(0)
    }

    load(gameController) {
        this.loadedGame = new gameController(this.scene, 0, 0)
    }

    unload() {
        this.loadedGame = null
    }

    async run() {
        let settings = Game.registry.get('gamedata').settings
        
        if(this.loadedGame == null) throw new Error('There is no loaded game to run!')
        else if(settings == null) throw new Error('There are no settings to run the game!')
        else if(settings.main == null) throw new Error('There are no main settings to execute for this game!')

        if(settings.trial !== undefined) {
            for(let attempt = 0; attempt < settings.trial.attempts; attempt++) {
                await this.scene.sessionUi.navigateTo(SessionUI.screens.countdown).run()
                
                let results = await this.loadedGame.run(GameRunner.executionType.trial, settings.trial.sequences)

                if(results.trialPassed) break

                if(attempt < settings.trial.attempts - 1) {
                    let feedbackLabel = 'Intento fallido'
                    let feedbackMessage = settings.trial.feedback.error

                    await this.scene.sessionUi.navigateTo(SessionUI.screens.feedback).setInformation(feedbackLabel, feedbackMessage, 'Reintentar').wait()
                }
            }

            let feedbackLabel = this.loadedGame.results.trialPassed ? 'Prueba completada' : 'Tarea finalizada'
            let feedbackMessage = this.loadedGame.results.trialPassed ? settings.trial.feedback.success : 'Comencemos la siguiente tarea.'
            
            await this.scene.sessionUi.navigateTo(SessionUI.screens.feedback).setInformation(feedbackLabel, feedbackMessage, 'Continuar').wait()
        } else {
            this.loadedGame.results.trialPassed = true;
        }

        if(this.loadedGame.results.trialPassed) {
            await this.scene.sessionUi.navigateTo(SessionUI.screens.countdown).run()
            await this.loadedGame.run(GameRunner.executionType.main, settings.main.sequences)
            
            let feedbackLabel = 'Tarea completada'
            let feedbackMessage = this._getFeedback()

            await this.scene.sessionUi.navigateTo(SessionUI.screens.feedback).setInformation(feedbackLabel, feedbackMessage, 'Continuar').wait()
        }        let finalResults = this.loadedGame.results.close()
        console.log("\n📊 RESULTADOS FINALES ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        console.log(finalResults)
    }    _getFeedback() {
        let settings = Game.registry.get('gamedata').settings
        let feedback = settings.main.feedback.message
        let replacer = settings.main.feedback.replacer(this.loadedGame.results)

        // Primero reemplazamos los valores básicos
        for(let replacerIndex = 0; replacerIndex < replacer.length; replacerIndex++) {
            feedback = feedback.replace("{" + replacerIndex + "}", replacer[replacerIndex])
        }
        
        // Ahora procesamos los marcadores de plural
        // Formato: {0plural:singular:plural} donde 0 es el índice del valor a comprobar
        const pluralRegex = /\{(\d+)plural:([^:]+):([^}]+)\}/g;
        let match;
        
        while ((match = pluralRegex.exec(feedback)) !== null) {
            const valueIndex = parseInt(match[1]);
            const singularForm = match[2];
            const pluralForm = match[3];
            
            // Si el valor en la posición valueIndex es true (más de uno), usamos pluralForm
            // En caso contrario usamos singularForm
            const useValue = replacer.length > valueIndex ? replacer[valueIndex] : false;
            const replacementText = typeof useValue === 'boolean' && useValue ? pluralForm : singularForm;
            
            feedback = feedback.replace(match[0], replacementText);
        }

        return feedback
    }
}

GameRunner.executionType = {
    trial: "trial",
    main: "main"
}

GameRunner.answerType = {
    correct: "Correct",
    wrong: "Wrong",
    missed: "Missed",
    notPlayed: "NotPlayed"
}