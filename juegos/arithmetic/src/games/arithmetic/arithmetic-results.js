class ArithmeticResults extends GameResults {
    constructor() {
        super();
        this.taskId = Math.random().toString(36).substr(2, 9); // MongoId random
        this.startDateTime = new Date().toISOString();
        this.endDateTime = null;
        this.trialPassed = false;
        this.completed = false;
        // New result structure
        this.result = {
            arithmeticResult: [],   // For non-trial results
            totalCorrect: 0,
            totalIncorrect: 0,
            trialResult: []         // For trial results
        };
    }    finalize() {
        // Si ya ha sido finalizado, evitamos volver a procesar
        if (this.endDateTime !== null) {
            console.log('⚠️ ADVERTENCIA: Se intentó finalizar resultados que ya habían sido finalizados');
            return;
        }
        
        this.endDateTime = new Date().toISOString();
        
        // Hacer un resumen de los resultados para el log
        const resultCount = this.result.arithmeticResult.length;
        const trialCount = this.result.trialResult.length;
        const correctCount = this.result.totalCorrect || 0;
        const incorrectCount = this.result.totalIncorrect || 0;
        
        // Mostrar estadísticas claras en consola
        console.log(`\n📊 RESUMEN DE RESULTADOS:`);
        console.log(`   - Problemas respondidos: ${resultCount + trialCount}`);
        console.log(`   - ✅ Respuestas correctas: ${correctCount}`);
        console.log(`   - ❌ Respuestas incorrectas: ${incorrectCount}`);
        
        // Mostrar confirmación de finalización
        console.log(`✅ FINALIZADO: Resultados guardados correctamente a las ${new Date().toLocaleTimeString()}`);
    }addResult(isTrialResult, type, problem, time, userInput, questionView = false) {
        // Determine expected input and shown "image" (the problem text)
        let inputEsperado = (typeof problem === 'object' && problem.answer !== undefined) ? problem.answer : "";
        let shownImage = (typeof problem === 'object' && problem.problem !== undefined) ? problem.problem : problem;        let entry = {
            shownImage,
            inputEsperado,
            type,
            inputUsuario: userInput,
            responseTime: time,
            questionView: !!questionView, // Guardar el booleano real
        };

        if(isTrialResult) {
            this.result.trialResult.push(entry);
        } else {
            this.result.arithmeticResult.push(entry);
        }

        if (type === GameRunner.answerType.correct) {
            this.result.totalCorrect = (this.result.totalCorrect || 0) + 1;
        } else {
            this.result.totalIncorrect = (this.result.totalIncorrect || 0) + 1;
        }
    }    // Método para registrar visualizaciones adicionales de la pregunta
    recordQuestionView(isTrialResult, currentProblemText) {
        // Obtenemos el array apropiado según el tipo de problema (trial o normal)
        const resultArray = isTrialResult ? this.result.trialResult : this.result.arithmeticResult;
        
        console.log(`📊 MODO: ${isTrialResult ? 'Trial (Prueba)' : 'Main (Principal)'}`);
        console.log(`📊 TOTAL PROBLEMAS GUARDADOS: ${resultArray.length}`);
        
        // Si no hay resultados aún para ese modo, no podemos actualizar nada
        if (resultArray.length === 0) {
            console.log(`📊 No hay problemas guardados en modo ${isTrialResult ? 'Trial' : 'Main'} aún`);
            return false;
        }
        
        // Si hay al menos un resultado registrado, buscamos la entrada correspondiente al problema actual
        if (resultArray.length > 0 && currentProblemText) {
            // Buscamos el problema actual en los resultados por coincidencia exacta o parcial
            let entryToUpdate = null;
            let lastIndex = resultArray.length - 1;
            
            // 1. Primero intentamos una búsqueda exacta
            for (let i = 0; i < resultArray.length; i++) {
                if (resultArray[i].shownImage === currentProblemText) {
                    entryToUpdate = resultArray[i];
                    console.log(`📊 REGISTRO: Problema encontrado por coincidencia exacta`);
                    break;
                }
            }
            
            // 2. Si no encontramos coincidencia exacta, verificamos por coincidencia parcial
            // (primeros 20 caracteres) ya que los enunciados pueden ser muy largos
            if (!entryToUpdate) {
                const shortCurrentProblem = currentProblemText.substring(0, 20);
                for (let i = 0; i < resultArray.length; i++) {
                    const shortShownImage = resultArray[i].shownImage.substring(0, 20);
                    if (shortShownImage === shortCurrentProblem) {
                        entryToUpdate = resultArray[i];
                        console.log(`📊 REGISTRO: Problema encontrado por coincidencia parcial`);
                        break;
                    }
                }
            }
              // 3. Si no encontramos coincidencia, NO actualizamos nada
            // ya que probablemente el problema aún no está en los resultados
            if (!entryToUpdate) {
                console.log(`📊 REGISTRO: No se encontró el problema actual en los resultados`);
                console.log(`   - No se actualizará ninguna entrada para evitar marcar el problema incorrecto`);
                // Retornamos false directamente aquí para evitar actualizar una entrada incorrecta
                return false;
            }
              // Si encontramos una entrada para actualizar
            if (entryToUpdate) {
                // Verificación adicional para evitar confundir problemas
                const currentProblemShort = currentProblemText.substring(0, 30);
                const entryProblemShort = entryToUpdate.shownImage.substring(0, 30);
                
                console.log(`📊 COMPARANDO:`);
                console.log(`   - Problema actual: "${currentProblemShort}..."`);
                console.log(`   - Problema encontrado: "${entryProblemShort}..."`);
                
                // Solo actualizamos si hay una buena coincidencia en los primeros caracteres
                if (currentProblemShort.substring(0, 15) === entryProblemShort.substring(0, 15)) {
                    console.log(`📊 ACTUALIZANDO: "${entryProblemShort}..." con questionView = true`);
                    
                    // Solo cambiamos a true si aún no se ha marcado como revisitada
                    if (entryToUpdate.questionView === false) {
                        entryToUpdate.questionView = true;
                        console.log(`📊 REGISTRO: Usuario revisitó la pregunta (Estado: Revisitada)`);
                        return true;
                    } else {
                        console.log(`📊 REGISTRO: La pregunta ya había sido revisitada anteriormente`);
                        return entryToUpdate.questionView; // Devolvemos el valor actual
                    }
                } else {
                    // Si los primeros caracteres no coinciden bien, no actualizamos
                    console.log(`📊 ADVERTENCIA: Posible confusión de problemas, no se actualizará`);
                    return false;
                }
            }
        }
        
        return false; // No hay entradas registradas o no se encontró el problema
    }
}