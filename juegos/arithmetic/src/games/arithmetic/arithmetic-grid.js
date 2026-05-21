const COLOR_TEXT_WHITE = '#FFFFFF';
const COLOR_PRIMARY = '0xF9F9F9';
const COLOR_BUTTON = '0x129A6A';
const COLOR_DARK = '0x000000';

class ArithmeticGrid extends Phaser.GameObjects.Container {    constructor(scene, x, y, width, height, gameController) {
        super(scene, x, y);

        this.scene = scene;
        this.x = x;
        this.y = y;
        this.height = height;
        this.width = width;
        this.gameController = gameController;        this.currentProblem = '';
        
        // Añadir propiedades para el control del tiempo        this.autoReturnTimer = null;
        this.isViewingQuestion = false;
        this.answerTimeRemaining = 0;
        this.isRevisitingQuestion = false;
        this.questionWasShownBefore = false; // Control para saber si ya se mostró la pregunta en este problema
        this.hasRecordedQuestionView = false; // Control para saber si ya se ha registrado una revisita para este problema
        this.wasQuestionRevisited = false; // Nueva propiedad para registrar revisita

        this._createButtonsBackground();
        this._createProblemDisplay();
        this.inputButtons = this._createInput();
        this._createViewQuestionButton();
        this._createReturnToCalculatorButton();

        // Add this container to the scene so its children are visible
        this.scene.add.existing(this);
    }

    _createProblemDisplay() {
        // Centrar el display del problema en la pantalla
        this.problemDisplay = this.scene.add.text(this.width / 2, this.height / 2, '', {
            fontFamily: 'Montserrat',
            fontSize: '50px',
            color: '#000000',
            align: 'center',
            wordWrap: { width: this.width * 0.8, useAdvancedWrap: true } // Asegura que el texto se ajuste en pantalla
        });
        this.problemDisplay.setOrigin(0.5, 0.5);
        this.problemDisplay.setVisible(false);
        this.add(this.problemDisplay);
    }    async showProblem(problem, duration) {
        // Reiniciar todas las variables de estado al iniciar un nuevo problema
        this.isViewingQuestion = false;
        this.isRevisitingQuestion = false;
        this.questionWasShownBefore = false; // Debe empezar como false para el nuevo problema
        this.hasRecordedQuestionView = false; // Reiniciar el control de registro de revisitas
        this.wasQuestionRevisited = false; // Reiniciar para cada nuevo problema
        
        // Ocultar la calculadora y su fondo mientras se muestra el problema
        this.inputButtons.setVisible(false);
        this.buttonsBackground.setVisible(false);
        this.viewQuestionButton.setVisible(false); // Asegurar que el botón siempre esté oculto durante la primera visualización
        
        // Guardar el problema actual para poder mostrarlo nuevamente
        this.currentProblem = problem;
        
        // Mostrar el problema - esta es la primera visualización
        this.problemDisplay.setText(problem).setVisible(true);
        console.log('📝 PRIMERA VISUALIZACIÓN: Mostrando problema inicial');
        
        // Esperar el tiempo de visualización
        await new Promise(resolve => this.scene.time.delayedCall(duration, resolve, [], this));
        
        // Ocultar el problema y mostrar la calculadora con su fondo
        this.problemDisplay.setVisible(false);
        this.buttonsBackground.setVisible(true);
        this.inputButtons.setVisible(true);
        
        // Mostrar el botón "Ver pregunta" solo cuando aparece la calculadora 
        // después de la primera visualización
        this.viewQuestionButton.setVisible(false); // Inicialmente oculto
        
        // Marcar que ya se ha mostrado el problema (para futuras revisitas)
        this.questionWasShownBefore = true;
    }

    _createInput() {
        // Initialize input display as before
        this.inputValue = "";
        this.inputDisplay = this.scene.add.text(0, 0, "", {
            fontFamily: 'Montserrat',
            fontSize: '100px',
            color: '#000000',
            align: 'center'
        }).setOrigin(0.5, 0.5);  // Centrar el texto de entrada

        const createButton = (label) => {
            let btn = this.scene.rexUI.add.label({
                width: 100,
                height: 60,
                background: this.scene.rexUI.add.roundRectangle(0, 0, 0, 0, 10, COLOR_BUTTON),
                text: this.scene.add.text(0, 0, label, {
                    fontFamily: 'Montserrat',
                    color: COLOR_TEXT_WHITE,
                    fontSize: '25px',
                    align: 'center'
                }),
                align: 'center',
                space: { left: 5, right: 5 }
            });
            btn.setInteractive();
            // Remove special handling for OK – all buttons will be disabled initially.
            btn.on('pointerup', () => {
                if (label === 'OK') {
                    this.inputButtons.emit('button.click', btn, this.inputValue);
                    this.inputValue = "";
                    this.inputDisplay.setText("");
                } else if (label === 'Del') {
                    this.inputValue = this.inputValue.slice(0, -1);
                    this.inputDisplay.setText(this.inputValue);
                } else if (label === "No se") {
                    this.inputButtons.emit('button.click', btn, undefined);
                    this.inputValue = "";
                    this.inputDisplay.setText("");
                } else {
                    this.inputValue += label;
                    this.inputDisplay.setText(this.inputValue);
                }
            });
            return btn;
        };
        // Create the keypad layout
        const labelsRow1 = ['1', '2', '3', '4', '5'];
        const labelsRow2 = ['6', '7', '8', '9', '0'];
        const labelsRow3 = ['Del', "No se", 'OK'];

        const createRow = (labels) => {
            let row = this.scene.rexUI.add.sizer({
                orientation: 'horizontal',
                space: { item: 10 }
            });
            labels.forEach(label => {
                row.add(createButton(label), { proportion: 0 });
            });
            return row;
        };

        const row1 = createRow(labelsRow1);
        const row2 = createRow(labelsRow2);
        const row3 = createRow(labelsRow3);

        let keypadSizer = this.scene.rexUI.add.sizer({
            orientation: 'vertical',
            space: { item: 10 }
        });
        keypadSizer.add(this.inputDisplay, { proportion: 0 });
        keypadSizer.add(row1, { proportion: 0 });
        keypadSizer.add(row2, { proportion: 0 });
        keypadSizer.add(row3, { proportion: 0 });

        // Centrar la calculadora en la pantalla
        keypadSizer.setPosition(this.width / 2, this.height / 2);
        keypadSizer.layout();
        keypadSizer.setVisible(false);
        return keypadSizer;
    }    showInput() {
        // No mostrar la calculadora aún, solo prepararla
        // La calculadora se mostrará después de que desaparezca la pregunta
        
        // Disable all buttons initially.
        this.disableInput();
        // Los botones se habilitarán desde el controlador cuando termine el tiempo de visualización
    }    hideInput() {
        this.inputButtons.setVisible(false);
        this.buttonsBackground.setVisible(false);
        this.viewQuestionButton.setVisible(false);
        this.returnToCalculatorButton.setVisible(false);
    }    enableInput() {
        this.inputButtons.getAllChildren().forEach(button => {
            button.setInteractive();
            button.setAlpha(1);
        });
        
        // Mostrar y habilitar el botón "Ver pregunta" después de la primera visualización
        if (this.questionWasShownBefore) {
            this.viewQuestionButton.setVisible(true);
            this.viewQuestionButton.setInteractive();
            this.viewQuestionButton.setAlpha(1);
            this._makeButtonResponsive(this.viewQuestionButton);
            console.log('👁️ Botón "Ver pregunta" disponible');
        }
        
        // Habilitar el botón de volver a calculadora si está visible
        if (this.returnToCalculatorButton.visible) {
            this.returnToCalculatorButton.setInteractive();
            this.returnToCalculatorButton.setAlpha(1);
        }
    }disableInput() {
        this.inputButtons.getAllChildren().forEach(button => {
            button.disableInteractive();
            button.setAlpha(0.7);
        });
        
        // Deshabilitar el botón de ver pregunta solo si está visible
        if (this.viewQuestionButton.visible) {
            this.viewQuestionButton.disableInteractive();
            this.viewQuestionButton.setAlpha(0.7);
        }
        
        // Deshabilitar el botón de volver a calculadora solo si está visible
        if (this.returnToCalculatorButton.visible) {
            this.returnToCalculatorButton.disableInteractive();
            this.returnToCalculatorButton.setAlpha(0.7);
        }
    }

    listen(callback) {
        this.inputButtons.once('button.click', (button, userInput) => {
            callback(userInput);
        });
    }

    _createButtonsBackground() {
        let buttonsBackgroundImage = this.scene.add.image(0, 0, 'pixel');
        buttonsBackgroundImage.setScale(this.width, this.height);
        buttonsBackgroundImage.setOrigin(0);
        buttonsBackgroundImage.setTint(COLOR_PRIMARY);
        buttonsBackgroundImage.setAlpha(0.9); // Semi-transparente
        buttonsBackgroundImage.setVisible(false); // Inicialmente oculto
        this.gameController.add(buttonsBackgroundImage);
        
        this.buttonsBackground = buttonsBackgroundImage;
        return buttonsBackgroundImage;
    }    _createViewQuestionButton() {
        // Crear un fondo para el botón de tipo rectángulo redondeado
        const buttonWidth = 420; // Aumentado de 250 a 320
        const buttonHeight = 80; // Aumentado de 60 a 80
        
        // En lugar de usar Rectangle con setCornerRadius, usamos un Graphics para dibujar un rectángulo redondeado
        const buttonBackground = this.scene.add.graphics();
        buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 1);
        buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15); // Aumentado radio de esquinas de 10 a 15
        
        // Crear texto para el botón
        const buttonText = this.scene.add.text(0, 0, 'VER PREGUNTA', { // Texto en mayúsculas para mejor visibilidad
            fontFamily: 'Montserrat',
            color: COLOR_TEXT_WHITE,
            fontSize: '28px', // Aumentado de 24px a 28px
            align: 'center',
            fontWeight: 'bold' // Añadido negrita para mejor visibilidad
        });
        buttonText.setOrigin(0.5, 0.5);
          // Crear un contenedor para agrupar fondo y texto
        // Posicionamos el botón debajo de la calculadora (posición vertical más baja)
        this.viewQuestionButton = this.scene.add.container(this.width / 2, this.height - 90); // Posición ligeramente más arriba para mejor visibilidad
        this.viewQuestionButton.add([buttonBackground, buttonText]);
        this.viewQuestionButton.setSize(buttonWidth, buttonHeight);
        
        // Crear una hitArea más grande para facilitar la interacción
        const hitArea = new Phaser.Geom.Rectangle(-buttonWidth/2 - 20, -buttonHeight/2 - 20, buttonWidth + 40, buttonHeight + 40); // Hitarea mucho más grande
        this.viewQuestionButton.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);        // Eventos al hacer clic - con configuración especial para respuesta inmediata
        this.viewQuestionButton.on('pointerdown', () => {
            // Añadir efecto visual para dar feedback instantáneo
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 0.5);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            
            // Efecto de escalado para feedback visual
            this.viewQuestionButton.setScale(0.98);
            
            // Llamar directamente al método para respuesta instantánea
            this.showQuestion();
            
            // Usar un callback redundante para asegurarnos de que funcione
            this.scene.time.delayedCall(10, () => {
                // Esta es una capa de seguridad por si el evento anterior no se dispara
                if (this.viewQuestionButton.visible) {
                    this.showQuestion();
                }
            }, [], this);
        });
        
        // Mantener el evento pointerup por compatibilidad con versiones móviles
        this.viewQuestionButton.on('pointerup', () => {
            // Restaurar apariencia normal
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 1);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            this.viewQuestionButton.setScale(1);
        });// Efectos visuales al interactuar
        this.viewQuestionButton.on('pointerover', () => {
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 0.8);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            // Efecto de escalado para dar feedback visual más evidente
            this.viewQuestionButton.setScale(1.05);
            buttonText.setStyle({fontSize: '30px'}); // Texto ligeramente más grande al pasar por encima
        });
        
        this.viewQuestionButton.on('pointerout', () => {
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 1);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            // Restaurar escala normal
            this.viewQuestionButton.setScale(1);
            buttonText.setStyle({
                fontFamily: 'Montserrat',
                color: COLOR_TEXT_WHITE,
                fontSize: '28px',
                align: 'center',
                fontWeight: 'bold'
            });
        });
        
        this.viewQuestionButton.setVisible(false);
        this.add(this.viewQuestionButton);
    }    _createReturnToCalculatorButton() {
        // Crear un fondo para el botón de tipo rectángulo redondeado
        const buttonWidth = 450; // Aumentado de 300 a 350
        const buttonHeight = 80; // Aumentado de 60 a 80
        
        // En lugar de usar Rectangle con setCornerRadius, usamos un Graphics para dibujar un rectángulo redondeado
        const buttonBackground = this.scene.add.graphics();
        buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 1);
        buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15); // Aumentado radio de esquinas de 10 a 15
        
        // Crear texto para el botón
        const buttonText = this.scene.add.text(0, 0, 'VOLVER A CALCULADORA', { // Texto en mayúsculas para mejor visibilidad
            fontFamily: 'Montserrat',
            color: COLOR_TEXT_WHITE,
            fontSize: '28px', // Aumentado de 24px a 28px
            align: 'center',
            fontWeight: 'bold' // Añadido negrita para mejor visibilidad
        });
        buttonText.setOrigin(0.5, 0.5);
          // Crear un contenedor para agrupar fondo y texto
        this.returnToCalculatorButton = this.scene.add.container(this.width / 2, this.height - 90); // Posición ligeramente más arriba para mejor visibilidad
        this.returnToCalculatorButton.add([buttonBackground, buttonText]);
        this.returnToCalculatorButton.setSize(buttonWidth, buttonHeight);
        
        // Crear una hitArea más grande para facilitar la interacción
        const hitArea = new Phaser.Geom.Rectangle(-buttonWidth/2 - 20, -buttonHeight/2 - 20, buttonWidth + 40, buttonHeight + 40); // Hitarea mucho más grande
        this.returnToCalculatorButton.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);
          // Eventos al hacer clic - con configuración especial para respuesta inmediata
        this.returnToCalculatorButton.on('pointerdown', () => {
            // Añadir efecto visual para dar feedback instantáneo
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 0.5);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            
            // Efecto de escalado para feedback visual
            this.returnToCalculatorButton.setScale(0.98);
            
            // Llamar directamente al método para respuesta instantánea
            this.showCalculator();
            
            // Usar un callback redundante para asegurarnos de que funcione
            this.scene.time.delayedCall(10, () => {
                // Esta es una capa de seguridad por si el evento anterior no se dispara
                if (this.returnToCalculatorButton.visible) {
                    this.showCalculator();
                }
            }, [], this);
        });
        
        // Mantener el evento pointerup por compatibilidad con versiones móviles
        this.returnToCalculatorButton.on('pointerup', () => {
            // Restaurar apariencia normal
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 1);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            this.returnToCalculatorButton.setScale(1);
        });
          // Efectos visuales al interactuar
        this.returnToCalculatorButton.on('pointerover', () => {
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 0.8);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            // Efecto de escalado para dar feedback visual más evidente
            this.returnToCalculatorButton.setScale(1.05);
            buttonText.setStyle({fontSize: '30px'}); // Texto ligeramente más grande al pasar por encima
        });
        
        this.returnToCalculatorButton.on('pointerout', () => {
            buttonBackground.clear();
            buttonBackground.fillStyle(parseInt(COLOR_BUTTON, 16), 1);
            buttonBackground.fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 15);
            // Restaurar escala normal
            this.returnToCalculatorButton.setScale(1);
            buttonText.setStyle({
                fontFamily: 'Montserrat',
                color: COLOR_TEXT_WHITE,
                fontSize: '28px',
                align: 'center',
                fontWeight: 'bold'
            });
        });
        
        this.returnToCalculatorButton.setVisible(false);
        this.add(this.returnToCalculatorButton);
    }showViewQuestionButton() {
        // Solo mostrar el botón si ya no es la primera visualización
        if (this.isRevisitingQuestion || this.questionWasShownBefore) {
            // Mostrar el botón para ver la pregunta
            this.viewQuestionButton.setVisible(true);
            // Usar nuestro nuevo método para hacerlo más receptivo
            this._makeButtonResponsive(this.viewQuestionButton);
        } else {
            // En primera visualización, no mostrar el botón
            this.viewQuestionButton.setVisible(false);
            // Marcamos que el problema ya se ha mostrado para futuras referencias
            this.questionWasShownBefore = true;
        }
        
        // Usar una solución básica que funcione en Phaser 3.55.2
        this.scene.time.delayedCall(1, () => {
            // Pequeño delay para asegurar que el botón esté listo
        });
    }

    hideViewQuestionButton() {
        // Ocultar el botón para ver la pregunta
        this.viewQuestionButton.setVisible(false);
        // Desactivar interacción para evitar conflictos
        this.viewQuestionButton.disableInteractive();
    }    showQuestion() {
        // Primero activar y mostrar los elementos necesarios
        this.problemDisplay.setText(this.currentProblem).setVisible(true);
        this.returnToCalculatorButton.setVisible(true);
        
        // Hacer que el botón sea más receptivo
        this._makeButtonResponsive(this.returnToCalculatorButton);
        
        // Capturar si el botón de "Ver pregunta" estaba visible antes de ocultarlo
        // Esto nos indica que el usuario ha hecho clic explícitamente en el botón
        const wasButtonVisible = this.viewQuestionButton.visible;
        
        // Luego ocultar los elementos que no se necesitan
        this.inputButtons.setVisible(false);
        this.buttonsBackground.setVisible(false);
        this.viewQuestionButton.setVisible(false);
        this.viewQuestionButton.disableInteractive(); // Desactivar completamente
        
        // Marcar que estamos viendo la pregunta
        this.isViewingQuestion = true;
        
        // Marcar si es una revisita (solo si el botón estaba visible antes)
        this.isRevisitingQuestion = wasButtonVisible;        // Notificar al controlador para registrar la visualización adicional
        // Solo registramos cuando es una revisita explícita (el usuario hizo clic en "Ver pregunta")
        // Y solamente la primera vez que el usuario revisita la pregunta
        if (this.gameController.recordQuestionView && this.isRevisitingQuestion && !this.hasRecordedQuestionView) {
            console.log('🔎 DETECTADO: Usuario revisitando explícitamente la pregunta');
            this.wasQuestionRevisited = true; // Marcar revisita
            this.gameController.recordQuestionView();
            this.hasRecordedQuestionView = true;
        }
        
        // Usar un pequeño delay para asegurar que el input se actualice correctamente
        this.scene.time.delayedCall(10, () => {
            // Asegurar que los eventos de interacción estén disponibles
            if (this.returnToCalculatorButton && this.returnToCalculatorButton.visible) {
                this._makeButtonResponsive(this.returnToCalculatorButton);
            }
        }, [], this);
        
        // Cancelar cualquier temporizador existente
        if (this.autoReturnTimer) {
            this.scene.time.removeEvent(this.autoReturnTimer);
        }
          // Verificar si ya queda muy poco tiempo (menos de 1 segundo)
        if (this.answerTimeRemaining <= 1000) {
            console.log('⚠️ TIEMPO CRÍTICO: Regresando a calculadora (tiempo < 1s)');
            // Si queda menos de 1 segundo, programar un regreso inmediato pero no instantáneo
            this.autoReturnTimer = this.scene.time.delayedCall(250, () => {
                if (this.isViewingQuestion) {
                    this.showCalculator();
                }
            }, [], this);
            return;
        }
        
        // Configurar el retorno automático a la calculadora cuando quede 1 segundo
        const autoReturnTime = this.answerTimeRemaining - 1000;
        console.log(`⏱️ AUTO-RETORNO: Programado en ${Math.ceil(autoReturnTime/1000)}s`);
          this.autoReturnTimer = this.scene.time.delayedCall(autoReturnTime, () => {
            if (this.isViewingQuestion) {
                console.log('⏰ AUTO-RETORNO ACTIVADO: Regresando a calculadora (1s restante)');
                this.showCalculator();
            }
        }, [], this);
    }    showCalculator() {
        // Primero activar y mostrar los elementos necesarios
        this.buttonsBackground.setVisible(true);
        this.inputButtons.setVisible(true);
        
        // Mostrar el botón "Ver pregunta" solo si ya no es la primera visualización
        // (es decir, si el usuario ya ha visto la pregunta al menos una vez)
        if (this.isRevisitingQuestion || this.questionWasShownBefore) {
            this.viewQuestionButton.setVisible(true);
            // Hacer que el botón de ver pregunta sea completamente interactivo y receptivo
            this._makeButtonResponsive(this.viewQuestionButton);
        } else {
            // Marcamos que el problema ya se ha mostrado anteriormente
            this.questionWasShownBefore = true;
            // En la primera visualización, no mostramos el botón
            this.viewQuestionButton.setVisible(false);
        }
          
        // Asegurar que todos los botones de la calculadora sean interactivos y receptivos
        this.inputButtons.getAllChildren().forEach(button => {
            button.setInteractive();
            button.setAlpha(1);
            if (button.input) {
                try {
                    button.input.cursor = 'pointer';
                } catch (e) {
                    // Ignorar errores de compatibilidad
                }
            }
        });
          
        // Luego ocultar los elementos que no se necesitan
        this.problemDisplay.setVisible(false);
        this.returnToCalculatorButton.setVisible(false);
        this.returnToCalculatorButton.disableInteractive(); // Desactivar completamente        // Marcar que ya no estamos viendo la pregunta
        this.isViewingQuestion = false;
        this.isRevisitingQuestion = false;
        
        // NOTA: No reiniciamos hasRecordedQuestionView aquí porque queremos mantener
        // el registro de si ya se ha visitado la pregunta durante todo el problema actual
        
        // Cancelar cualquier temporizador de retorno automático
        if (this.autoReturnTimer) {
            this.scene.time.removeEvent(this.autoReturnTimer);
            this.autoReturnTimer = null;
        }
        
        // Usar un pequeño delay para asegurar que el input se actualice correctamente
        this.scene.time.delayedCall(10, () => {
            // Asegurar que los eventos de interacción estén disponibles
            if (this.viewQuestionButton && this.viewQuestionButton.visible) {
                this._makeButtonResponsive(this.viewQuestionButton);
            }
        }, [], this);
    }    _makeButtonResponsive(button) {
        // La forma más básica y compatible de hacer que un botón sea responsivo
        
        // 1. Reiniciamos la interactividad
        button.disableInteractive();
        button.setInteractive();
        
        // 2. Lo hacemos completamente visible
        button.setAlpha(1);
        
        // 3. Aseguramos que responde inmediatamente
        if (button.input) {
            try {
                button.input.cursor = 'pointer';
            } catch (e) {
                // Ignoramos errores aquí - compatibilidad con distintas versiones
            }
        }
        
        return button;
    }    updateAnswerTimeRemaining(elapsedMs) {
        if (this.answerTimeRemaining > elapsedMs) {
            this.answerTimeRemaining -= elapsedMs;
            
            // Solo registrar cambios significativos para evitar spam en la consola
            if (elapsedMs >= 1000 || this.answerTimeRemaining % 1000 < 100) {
                const secondsLeft = Math.ceil(this.answerTimeRemaining/1000);
                // Personalizar el mensaje según el tiempo restante
                if (secondsLeft <= 5) {
                    console.log(`⏳ URGENTE: ${secondsLeft}s restantes`);
                } else if (secondsLeft <= 10) {
                    console.log(`⌛ ATENCIÓN: ${secondsLeft}s restantes`);
                } else {
                    // Solo mostrar cada 5 segundos para reducir mensajes
                    if (secondsLeft % 5 === 0) {
                        console.log(`⏱️ Tiempo: ${secondsLeft}s restantes`);
                    }
                }
            }
            
            // Si estamos viendo la pregunta y el temporizador está configurado, actualizarlo
            if (this.isViewingQuestion && this.autoReturnTimer) {
                this.scene.time.removeEvent(this.autoReturnTimer);
                
                // Configurar un nuevo temporizador con el tiempo actualizado
                if (this.answerTimeRemaining > 1000) {
                    const newAutoReturnTime = this.answerTimeRemaining - 1000;
                    
                    if (Math.ceil(newAutoReturnTime/1000) <= 5) {
                        console.log(`⚠️ ALERTA: Auto-retorno en ${Math.ceil(newAutoReturnTime/1000)}s`);
                    }
                    
                    this.autoReturnTimer = this.scene.time.delayedCall(newAutoReturnTime, () => {
                        if (this.isViewingQuestion) {
                            console.log('🔄 AUTO-RETORNO: Activado a 1s del límite');
                            this.showCalculator();
                        }
                    }, [], this);
                } else {
                    // Si queda menos de 1 segundo, regresar inmediatamente a la calculadora
                    console.log('⚡ AUTO-RETORNO INMEDIATO: Tiempo crítico');
                    this.showCalculator();
                }
            }
        } else {
            // Si ya no queda tiempo, simplemente asegurarnos de estar en la calculadora
            this.answerTimeRemaining = 0;
            if (this.isViewingQuestion) {
                console.log('🚨 TIEMPO AGOTADO: Regresando a calculadora');
                this.showCalculator();
            }
        }
    }
}

// Expose ArithmeticGrid globally so it can be referenced in ArithmeticController.
window.ArithmeticGrid = ArithmeticGrid;