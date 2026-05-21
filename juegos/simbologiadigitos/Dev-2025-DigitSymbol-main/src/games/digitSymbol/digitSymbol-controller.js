class DigitSymbolController extends GameController {
	constructor(scene, x, y) {
		super(scene, x, y);
		this.settings = Game.registry.get('gamedata').settings;
		this.config = this.settings.config;
		this.continueButton = null;
		this.hasCreatedElements = false;
		this.timeoutTimer = null;
		this.isRunning = false;
	}

	create() {
		if (this.hasCreatedElements) return;
		this._createGrid();
		this.digitSymbolGrid.setVisible(false);
		this.scene.cameras.main.setBackgroundColor(0xFFFFFF);
		this.hasCreatedElements = true;
	}
	async run(executionType, data) {
		if (this.isRunning) return this.results;
		this.isRunning = true;
		try {
			// No destruir la grid anterior aquí para evitar perder el estado de la respuesta
			// Solo ocultar si existe
			if (this.digitSymbolGrid) this.digitSymbolGrid.setVisible(false);
			// Guardar el tipo de ejecución para que el resultado sepa si estamos en trial o main
			Game.runner = { executionType };
			this._createGrid(executionType, data);
			await this.show();
			this.digitSymbolGrid.setVisible(true);
			// Si es trial, iniciar el temporizador justo al comenzar el trial
			if (executionType === GameRunner.executionType.trial) {
				this.digitSymbolGrid.startTrialTimer();
			}
			// Si es main, iniciar el temporizador del main SOLO si no existe ya uno activo
			if (executionType === GameRunner.executionType.main && (!this.digitSymbolGrid.mainTimer)) {
				this.digitSymbolGrid.startMainTimer();
			}
			return new Promise(resolve => {
				this.activityCompleted = () => {
					this.digitSymbolGrid.setVisible(false);
					this.results.sequence = data;
					this.results.endTask();
					resolve(this.results);
				};
			});
		} finally {
			this.isRunning = false;
		}
	}

	async _continueExecution(timeoutSeconds = 10) {
		return new Promise(resolve => {
			this.timeoutTimer = setTimeout(() => {
				this.scene.input.off('pointerdown', this.pointerHandler);
				resolve(null);
			}, timeoutSeconds * 1000);
			this.pointerHandler = pointer => {
				const lineWidth = 200;
				const safeX = this.digitSymbolGrid.safeX;				const normalizedPosition = (pointer.x - safeX) / lineWidth;
				const roundedPosition = Math.round(Math.max(-0.5, Math.min(0.5, normalizedPosition)) * 100) / 100;
				// Usar un valor predeterminado de 15% si no está definido
				const errorRangePercent = this.config && this.config.errorRangePercent ? this.config.errorRangePercent : 15;
				const errorRange = errorRangePercent / 100 / 2;
				const isCorrect = Math.abs(roundedPosition) <= errorRange;
				clearTimeout(this.timeoutTimer);
				this.scene.input.off('pointerdown', this.pointerHandler);
				resolve(isCorrect ? roundedPosition : 'incorrect');
			};
			this.scene.input.off('pointerdown', this.pointerHandler);
			this.scene.input.on('pointerdown', this.pointerHandler);
		});
	}
	saveResults(resultsObject, type, lineId, time, inputAnswer) {
		resultsObject.push({ type, lineId, time, inputAnswer });
	}	cellEvaluated(cellIndex, number, expectedSequence, evaluation, userMarkers) {
		const isCorrect = evaluation === "Correct";
		// Obtener los marcadores ingresados por el usuario (Punto/Linea)
		const userInputArray = userMarkers || [];
		const userInputString = userInputArray.length > 0 ? userInputArray.join(" ") : "Sin respuesta";
		
		// Pasar los datos simplificados (sin responseTime)
		this.results.addResult(null, expectedSequence, isCorrect, userInputString, null, null);
	}
	_createGrid(executionType = null, data = null) {
		// Determinar qué configuración usar basado en el tipo de ejecución
		const gridConfig = {
			executionType,
			data
		};
		this.digitSymbolGrid = new DigitSymbolGrid(this.scene, 0, 0, this.width, this.height, this, gridConfig);
	}
}