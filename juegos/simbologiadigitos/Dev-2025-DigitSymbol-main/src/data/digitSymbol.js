Game.registry.set('gamedata', {
	color: "#F2B100",
	controller: DigitSymbolController,
	resultsObject: DigitSymbolResults,
	presentation: {
		label: "Digit Symbol",
		message: "Selecciona la señal correspondiente para cada número mostrado en la secuencia."
	},	tutorial: [
		{ message: "Observa la secuencia de números que se muestran en la pantalla." },
		{ message: "Utiliza los botones 'Punto' y 'Linea' para marcar cada número según la correspondencia mostrada." },
		{ message: "Presiona 'Next' para pasar al siguiente número. La fase de práctica dura 60 segundos, mientras que la prueba principal dura 120 segundos." }
	],	settings: {
		trial: {
			durationSeconds: window.digitSymbolConfig.trial.durationSeconds, 
			attempts: 100,
			feedback: {
				error: "Recuerda asociar correctamente los símbolos con los números. Vuelve a intentarlo...",
				success: "¡Felicidades! Has superado la práctica con éxito. Ahora comencemos con la evaluación real."
			},
			sequences: [
				{
					totalNumbers: window.digitSymbolConfig.trial.totalNumbers,
				}
			]
		},		main: {
			durationSeconds: window.digitSymbolConfig.main.durationSeconds, 
			feedback: {
				message: "Has completado la prueba con {0} respuestas correctas. Tiempo: {2}",
				replacer: function(results) {
					if (!results || !results.parametros) return [0, 12, "00:00"];
					const totalItems = Game.registry.get('gamedata').settings.main.sequences[0].totalNumbers;
					// Usar timePrueba si existe, si no usar timeTrial como fallback
					const tiempo = results.parametros.timePrueba || results.parametros.timeTrial || "00:00";
					return [results.parametros.totalCorrectPrueba, totalItems, tiempo];
				}
			},
			sequences: [
				{
					totalNumbers: window.digitSymbolConfig.main.totalNumbers
				}
			],
			allowErrors: true // Permitir errores sin finalizar la prueba
		}
	},
	preload: function(scene) {}
});