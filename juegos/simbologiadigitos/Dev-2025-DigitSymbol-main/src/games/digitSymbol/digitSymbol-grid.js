class DigitSymbolGrid extends Phaser.GameObjects.Container {
	constructor(scene, x, y, width, height, gameController, gridConfig = null) {
		super(scene, x, y);
		scene.add.existing(this);		this.scene = scene;
		this.width = width;
		this.height = height;
		this.gameController = gameController;
		this.margin = 10;
		
		const gameData = Game.registry.get('gamedata');
		let sequence = null;
		
		// Determina la configuración basada en el tipo de ejecución
		if (gridConfig && gridConfig.executionType) {
			this.executionType = gridConfig.executionType;
			
			// Usar secuencias específicas basadas en el tipo de ejecución
			if (this.executionType === GameRunner.executionType.trial) {
				// Para el modo de prueba
				if (gameData.settings.trial && gameData.settings.trial.sequences) {
					this.totalNumbers = gameData.settings.trial.sequences[0].totalNumbers || 4;
				} else {
					this.totalNumbers = 4; // Valor por defecto para trial
				}
			} else {
				// Para el modo principal
				if (gameData.settings.main && gameData.settings.main.sequences) {
					this.totalNumbers = gameData.settings.main.sequences[0].totalNumbers || 12;
				} else {
					this.totalNumbers = 12; // Valor por defecto para main
				}
			}
		} else {
			// Fallback para la configuración antigua
			if (gameData && gameData.settings) {
				if (gameData.settings.trial && Array.isArray(gameData.settings.trial.sequence))
					sequence = gameData.settings.trial.sequence;
				else if (gameData.settings.main && Array.isArray(gameData.settings.main.sequence))
					sequence = gameData.settings.main.sequence;
			}
			this.totalNumbers = (gameData && gameData.settings && gameData.settings.totalNumbers) || 1;
		}
		if (sequence && sequence.length > 0) {
			this.fullSequence = sequence.slice(0, this.totalNumbers);
		} else {
			this.fullSequence = [];
			for (let i = 0; i < this.totalNumbers; i++) {
				this.fullSequence.push(Phaser.Math.Between(0, 9));
			}
		}
		this.numbersPerRow = 6;
		this.currentRowIndex = 0;
		this.finished = false;
		this._startRow();
		this.testStartTime = Date.now();
	}

	_startRow() {
		const start = this.currentRowIndex * this.numbersPerRow;
		const end = Math.min(start + this.numbersPerRow, this.fullSequence.length);
		this.currentNumbers = this.fullSequence.slice(start, end);
		this.sequenceLength = this.currentNumbers.length;
		this.currentIndex = 0;
		this.cellContainers = [];
		this.markersByCell = Array.from({ length: this.sequenceLength }, () => []);
		if (this.topContainer) this.topContainer.destroy();
		if (this.midContainer) this.midContainer.destroy();
		if (this.bottomContainer) this.bottomContainer.destroy();
		this._createGrid();
	}

	_createGrid() {
		const margin = this.margin;
		const gridWidth = this.width - margin * 2;
		const gridHeight = this.height - margin * 2;
		const sectionHeight = gridHeight / 3;
		const midVerticalSeparation = 20;
		const bottomVerticalSeparation = 30;

		this.topContainer = this.scene.add.container(margin, margin);
		const digitWidth = gridWidth / 10;
		const morseMap = { "0": ".-", "1": "..", "2": "--.", "3": "-.-", "4": "...", "5": "-.", "6": "..-", "7": ".-.", "8": "-..", "9": "--" };
		const tableGraphics = this.scene.add.graphics();
		tableGraphics.lineStyle(2, 0x000000, 1);
		tableGraphics.strokeRoundedRect(0, 0, gridWidth, sectionHeight, 10);
		for (let i = 1; i < 10; i++) {
			tableGraphics.strokeLineShape(new Phaser.Geom.Line(i * digitWidth, 0, i * digitWidth, sectionHeight));
		}
		tableGraphics.strokeLineShape(new Phaser.Geom.Line(0, sectionHeight / 2, gridWidth, sectionHeight / 2));
		this.topContainer.add(tableGraphics);
		for (let i = 0; i < 10; i++) {
			const centerX = i * digitWidth + digitWidth / 2;
			let digitText = this.scene.add.text(centerX, sectionHeight / 4, i.toString(), { fontSize: "28px", color: "#000" }).setOrigin(0.5);
			let morseText = this.scene.add.text(centerX, sectionHeight * 3 / 4, morseMap[i.toString()], { fontSize: "24px", color: "#555" }).setOrigin(0.5);
			this.topContainer.add([digitText, morseText]);
		}
		this.add(this.topContainer);

		this.midContainer = this.scene.add.container(margin, margin + sectionHeight + midVerticalSeparation);
		const cellWidth = gridWidth / this.sequenceLength;
		const cellHeight = sectionHeight;
		this.cellWidth = cellWidth;
		this.cellHeight = cellHeight;
		for (let i = 0; i < this.sequenceLength; i++) {
			let cell = this.scene.add.container(i * cellWidth, 0);
			let cellGraphics = this.scene.add.graphics();
			cellGraphics.lineStyle(1, 0x000000, 1);
			cellGraphics.strokeRect(0, 0, cellWidth, cellHeight);
			cell.add(cellGraphics);
			let numText = this.scene.add.text(cellWidth / 2, cellHeight / 3, this.currentNumbers[i].toString(), { fontSize: "36px", color: "#000" }).setOrigin(0.5);
			cell.add(numText);
			let markerContainer = this.scene.add.container(0, cellHeight * 0.5);
			cell.add(markerContainer);
			cell.markerContainer = markerContainer;
			let activeIndicator = this.scene.add.graphics();
			activeIndicator.lineStyle(3, 0x00FF00, 1);
			activeIndicator.strokeRect(0, 0, cellWidth, cellHeight);
			activeIndicator.visible = (i === this.currentIndex);
			cell.add(activeIndicator);
			cell.activeIndicator = activeIndicator;
			let resultText = this.scene.add.text(cellWidth / 2, cellHeight / 2, "", { fontSize: "24px", color: "#000" }).setOrigin(0.5).setVisible(false);
			cell.add(resultText);
			cell.resultText = resultText;
			this.cellContainers.push(cell);
			this.midContainer.add(cell);
		}
		this.add(this.midContainer);

		this.bottomContainer = this.scene.add.container(margin, margin + sectionHeight * 2 + bottomVerticalSeparation);
		const gap = 10;
		const buttonCount = 4;
		const newButtonWidth = (gridWidth - gap * (buttonCount - 1)) / buttonCount;
		const buttonHeight = sectionHeight * 0.5;
		const labels = ["Next", ".", "-", "Eliminar"];		this.buttons = {};
		for (let i = 0; i < labels.length; i++) {
			let btn = this.scene.add.text(0, 0, labels[i], { fontSize: "56px", backgroundColor: "#ccc", color: "#000", align: "center", padding: { x: 20, y: 10 } })
				.setOrigin(0.5).setInteractive();
			btn.setFixedSize(newButtonWidth, buttonHeight);
			btn.x = i * (newButtonWidth + gap) + newButtonWidth / 2;
			btn.y = buttonHeight / 2;
			btn.on("pointerdown", () => this._handleButtonClick(labels[i]));
			this.bottomContainer.add(btn);
			this.buttons[labels[i]] = btn;
		}
		this.add(this.bottomContainer);

		this._updateActiveCell();
	}
	
	// Nuevo método para iniciar el temporizador del trial
	startTrialTimer() {
		if (this.trialTimer) this.trialTimer.remove(false);
		const gameData = Game.registry.get('gamedata');
		const trialDurationSeconds = gameData.settings.trial && gameData.settings.trial.durationSeconds;
		// Solo crear temporizador si hay duración definida
		if (trialDurationSeconds && trialDurationSeconds > 0) {
			this.trialTimer = this.scene.time.delayedCall(trialDurationSeconds * 1000, () => {
				if (this.gameController && this.gameController.activityCompleted)
					this.gameController.activityCompleted();
			}, [], this);
		}
	}

	// Nuevo método para iniciar el temporizador del main
	startMainTimer() {
		if (this.mainTimer) this.mainTimer.remove(false);
		const gameData = Game.registry.get('gamedata');
		const mainDurationSeconds = gameData.settings.main && gameData.settings.main.durationSeconds;
		if (mainDurationSeconds && mainDurationSeconds > 0) {
			this.mainTimer = this.scene.time.delayedCall(mainDurationSeconds * 1000, () => {
				if (this.gameController && this.gameController.activityCompleted)
					this.gameController.activityCompleted();
			}, [], this);
			console.log(`Temporizador principal iniciado: ${mainDurationSeconds} segundos.`); // Log para depuración
		} else {
			console.warn("Duración del temporizador principal no válida o no configurada.");
		}
	}
	
	_handleButtonClick(label) {
		if (this.finished) return;
		if (label === "Next") {
			this._nextCell();
		} else if (label === "." || label === "-") {
			let markerType = label === "." ? "Punto" : "Linea";
			this._addMarker(markerType);
			if (this.gameController && this.gameController.inputReceived)
				this.gameController.inputReceived(markerType);
		} else if (label === "Eliminar") {
			this._removeLastMarker();
		}
	}

	_nextCell() {
		if (this.finished) return;
		this._evaluateCurrentCell();

		// Si se reinició el trial por fallo, abortar avance del índice
		if (this.executionType === GameRunner.executionType.trial && this.trialFailed) {
			this.trialFailed = false;
			return;
		}

		// Asegurar que los marcadores no se borren antes de avanzar
		if (!this.markersByCell[this.currentIndex] || this.markersByCell[this.currentIndex].length === 0) {
			console.warn("No se encontraron marcadores para la celda actual. Asegúrate de que se hayan registrado correctamente.");
		}

		if (this.currentIndex < this.sequenceLength - 1) {
			this.currentIndex++;
			this._updateActiveCell();
		} else {
			const totalRows = Math.ceil(this.fullSequence.length / this.numbersPerRow);
			if (this.currentRowIndex < totalRows - 1) {
				this.currentRowIndex++;
				this._startRow();
			} else {
				this.finished = true;
				if (this.gameController && this.gameController.activityCompleted)
					this.gameController.activityCompleted();
			}
		}
	}

	_addMarker(label) {
		let cell = this.cellContainers[this.currentIndex];
		let markerArray = this.markersByCell[this.currentIndex];
		let spacing = 30;
		let newMarker;
		if (label === "Punto") {
			newMarker = this.scene.add.circle(0, 20, 5, 0xFF0000);
		} else if (label === "Linea") {
			newMarker = this.scene.add.line(0, 0, -10, 20, 10, 20, 0x0000FF).setLineWidth(2);
		}
		if (newMarker) {
			newMarker.markerType = label;
			markerArray.push(newMarker);
			cell.markerContainer.add(newMarker);
			let count = markerArray.length;
			let baseX = this.cellWidth / 2 - ((count - 1) * spacing) / 2;
			for (let i = 0; i < count; i++) {
				markerArray[i].x = baseX + i * spacing;
			}
		}
	}

	_removeLastMarker() {
		let markerArray = this.markersByCell[this.currentIndex];
		if (markerArray.length > 0) {
			let cell = this.cellContainers[this.currentIndex];
			let removed = markerArray.pop();
			removed.destroy();
			let spacing = 30;
			let count = markerArray.length;
			let baseX = this.cellWidth / 2 - ((count - 1) * spacing) / 2;
			for (let i = 0; i < count; i++) {
				markerArray[i].x = baseX + i * spacing;
			}
		}
	}
	_evaluateCurrentCell() {
		let markerArray = this.markersByCell[this.currentIndex];
		let number = this.currentNumbers[this.currentIndex];
		const morseMap = { "0": ".-", "1": "..", "2": "--.", "3": "-.-", "4": "...", "5": "-.", "6": "..-", "7": ".-.", "8": "-..", "9": "--" };
		let expectedSequence = morseMap[number.toString()].split('').map(ch => ch === '.' ? "Punto" : "Linea");
		let result;
		// Extraer los tipos de marcadores (Punto/Linea)
		let userMarkers = markerArray.map(marker => marker.markerType);
		if (markerArray.length === 0) {
			result = "No Answer";
		} else if (markerArray.length !== expectedSequence.length) {
			result = "Incorrect";
		} else {
			let correct = true;
			for (let i = 0; i < expectedSequence.length; i++) {
				if (markerArray[i].markerType !== expectedSequence[i]) {
					correct = false;
					break;
				}
			}
			result = correct ? "Correct" : "Incorrect";
		}
		if (this.gameController && typeof this.gameController.cellEvaluated === "function") {
			const globalIndex = this.currentRowIndex * this.numbersPerRow + this.currentIndex;
			this.gameController.cellEvaluated(globalIndex, number, expectedSequence, result, userMarkers);
		}
		// En trial, si el resultado es "Incorrect", reiniciar el trial (con mensaje de error)
		if (this.executionType === GameRunner.executionType.trial && result === "Incorrect") {
			// Se asume que el controlador puede mostrar el mensaje de error (opcional)
			if (this.gameController && this.gameController.trialFailed)
				this.gameController.trialFailed();
			this.trialFailed = true;
			this._restartTrial();
			return;
		}
		// En el main, los errores no finalizan la prueba
		if (this.executionType === GameRunner.executionType.main && result === "Incorrect") {
			// Registrar el error pero continuar con la prueba
			console.warn("Error registrado en el main, pero la prueba continúa.");
		}
	}
	_restartTrial() {
		if (this.trialTimer) this.trialTimer.remove(false);
		this.currentRowIndex = 0;
		this._startRow();
		// Iniciar de nuevo el temporizador del trial
		this.startTrialTimer();
	}

	_updateActiveCell() {
		const totalRows = Math.ceil(this.fullSequence.length / this.numbersPerRow);
		const isLastRow = (this.currentRowIndex === totalRows - 1);
		if (this.currentIndex === this.sequenceLength - 1 && isLastRow)
			this.buttons["Next"].setText("Finalizar");
		else if (this.currentIndex === this.sequenceLength - 1)
			this.buttons["Next"].setText("Siguiente fila");
		else
			this.buttons["Next"].setText("Next");
		for (let i = 0; i < this.cellContainers.length; i++) {
			const cell = this.cellContainers[i];
			if (cell.activeIndicator)
				cell.activeIndicator.visible = (i === this.currentIndex);
		}
	}
}