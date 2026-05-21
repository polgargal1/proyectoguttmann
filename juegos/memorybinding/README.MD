# 🧠 Tarea de Memory Binding

## 📋 Descripción General
La Tarea de Memory Binding está diseñada para evaluar la capacidad de los participantes para codificar o recuperar información independiente como parte de una unidad más compleja. Esta tarea mide:

- 🧠 Capacidad de asociación de memoria
- 🔄 Flexibilidad cognitiva
- ⚡ Precisión en la detección de cambios

Además, esta tarea evalúa aspectos relacionados con:
- Memoria visual
- Procesamiento de estímulos complejos
- Atención sostenida y discriminación visual

Esta tarea proporciona información valiosa sobre la capacidad de los participantes para identificar cambios en estímulos visuales.

## 🕹️ Modos de Juego
### 1️⃣ Modo de Práctica
- 🔄 Propósito: Familiarizar al participante con la tarea.
- 🧪 Duración: 1 secuencia.
- ✅ Impacto: No afecta los resultados finales.

### 2️⃣ Modo Principal
- 🎯 Propósito: Evaluar el rendimiento real del participante.
- 🕒 Duración: 12 secuencias (4 por cada tipo de cambio).
- 📊 Resultados: Se calculan métricas de precisión y tiempo.

## 🚀 Cómo Funciona
### 🔄 Flujo del Juego
1. 📖 Instrucciones: Se presentan al participante al inicio.
2. 🧪 Práctica: El participante realiza el modo de práctica.
3. 🎯 Evaluación: El participante completa el modo principal.
4. 📊 Resultados: Se muestran métricas de rendimiento al finalizar.

### 🎲 Mecánica del Juego
- 🖼️ Presentación: Aparecen dos matrices visuales consecutivas en la pantalla, primero el objetivo y luego los estímulos, separados por un breve intervalo.
- 🔄 Tipos de Cambios:
  - Cambio de forma sin colores.
  - Cambio de colores con la misma forma.
  - Cambio en la combinación de forma-color.
- 🎯 Objetivo: El participante debe decidir si hubo cambios en la segunda matriz en comparación con la primera.

## ⚠️ Gestión de Fallos
- ❌ Errores Consecutivos: Si un participante comete 3 errores consecutivos, la tarea termina.
- ⏱️ Respuestas Perdidas: Si el tiempo se agota (25 segundos), se registra como "miss" y cuenta como un fallo.

## ⏳ Temporización
- ⏱️ Duración del Primer Estímulo: 6 segundos para observar la primera matriz.
- 🕒 Límite de Tiempo de Respuesta: 25 segundos para responder tras ver la segunda matriz.
- ⏱️ Miss: Si no se responde dentro del tiempo límite, se registra como "miss".

## 📊 Resultados y Métricas
### 📈 Métricas Calculadas
**Tasa de Precisión:**
- Porcentaje de respuestas correctas.
- Fórmula: (Respuestas Correctas / Total de Respuestas) × 100%

**Tiempo Medio de Respuesta:**
- Tiempo promedio para responder.
- Fórmula: Tiempo Total de Respuesta / Número de Secsecuencias

### 📝 Clasificación de Respuestas
- ✅ Correctas: Respuestas que coinciden con el cambio esperado.
- ❌ Incorrectas: Respuestas que no coinciden con el cambio esperado.
- ⏱️ Perdidas (Miss): Respuestas no dadas dentro del límite de tiempo.

### 📋 Ejemplo de Resultados
```json
[
    {
        "targetArray": ["shape1", "color1"],
        "isCorrect": true,
        "userInput": "DIFERENTE",
        "responseTime": 2.3,
        "expectedAnswer": "DIFERENTE"
    },
    {
        "targetArray": ["shape2", "color2"],
        "isCorrect": false,
        "userInput": "IGUAL",
        "responseTime": 3.1,
        "expectedAnswer": "DIFERENTE"
    },
    {
        "targetArray": ["shape3", "color3"],
        "isCorrect": false,
        "userInput": null,
        "responseTime": 25.0,
        "expectedAnswer": "IGUAL"
    }
]
```

## 🛠️ Implementación Técnica
### 📂 Estructura del Proyecto
- `src/data/memoryBinding-config.js`: Archivo centralizado de configuración con parámetros ajustables.
- `src/data/memoryBinding.js`: Configuración de datos y secuencias de estímulos.
- `src/games/memoryBinding/memoryBinding-controller.js`: Lógica principal del juego.
- `src/games/memoryBinding/memoryBinding-grid.js`: Gestión de la interfaz gráfica (botones e imágenes).
- `src/games/memoryBinding/memoryBinding-results.js`: Registro y cálculo de resultados.

### 🖥️ Tecnologías Utilizadas
- **Phaser.js**: Framework para desarrollo de juegos.
- **JavaScript**: Lógica del juego.
- **CSS/HTML**: Interfaz gráfica.

## ⚙️ Parámetros Configurables
La tarea ha sido diseñada para ser fácilmente configurable a través del archivo `src/data/memoryBinding-config.js`, que centraliza los siguientes parámetros:

### ⏱️ Temporización y Límites
- **stimulusDuration**: 6000 ms (Duración de exposición del primer estímulo)
- **responseTimeout**: 25000 ms (Tiempo máximo para responder al segundo estímulo)

### 🔄 Gestión de Errores
- **maxConsecutiveMisses**: 3 (Máximo de omisiones consecutivas antes de terminar la tarea)
- **maxConsecutiveFails**: 3 (Máximo de errores consecutivos antes de terminar la tarea)

Estos parámetros pueden ser modificados fácilmente para ajustar la dificultad de la tarea o adaptarla a poblaciones específicas.

## 📝 Cómo Ejecutar
### 📦 Requisitos Previos
Node.js es opcional, pero recomendado si deseas usar http-server para ejecutar el proyecto.
Puedes descargarlo desde [nodejs.org](https://nodejs.org).

Si decides usar http-server, instálalo globalmente con el comando:
```
npm install -g http-server
```

### ▶️ Métodos para Ejecutar el Proyecto
#### Método 1: Usando http-server
1. Navega al directorio raíz del proyecto en tu terminal:
```
cd ruta/a/Dev-2025-SemanticAssociation-main
```

2. Inicia el servidor ejecutando el siguiente comando:
```
http-server
```

3. Una vez iniciado, la consola mostrará una URL similar a esta:
```
http://127.0.0.1:8080
```

4. Abre tu navegador web y accede a la URL proporcionada para ver y jugar el proyecto.

#### Método 2: Abrir Directamente en un Navegador
1. Navega al directorio del proyecto en tu sistema de archivos.
2. Abre el archivo `index.html` directamente en tu navegador.

**Nota:** Algunas funcionalidades pueden no funcionar correctamente debido a restricciones de seguridad del navegador.

#### Método 3: Usando Visual Studio Code
1. Abre el proyecto en Visual Studio Code.
2. Instala la extensión "Live Server" desde el marketplace de extensiones.
3. Haz clic derecho sobre el archivo `index.html` y selecciona "Open with Live Server".
4. El navegador se abrirá automáticamente con el proyecto cargado.

### ⚙️ Solución de Problemas
- **El puerto predeterminado está ocupado**: Si el puerto está en uso, puedes especificar otro puerto:
  ```
  http-server -p 3000
  ```
  Luego accede a: `http://127.0.0.1:3000`

- **http-server no está reconocido**: Asegúrate de que http-server esté instalado globalmente. Si no es así, repite el paso de instalación.

## 🎉 ¡Disfruta del Juego!

---

# 🧠 Memory Binding Task

## 📋 General Description
The Memory Binding Task is designed to evaluate participants' ability to encode or retrieve independent information as part of a more complex unit. This task measures:

- 🧠 Memory association capacity
- 🔄 Cognitive flexibility
- ⚡ Accuracy in change detection

Additionally, this task evaluates aspects related to:
- Visual memory
- Complex stimulus processing
- Sustained attention and visual discrimination

This task provides valuable information about participants' ability to identify changes in visual stimuli.

## 🕹️ Game Modes
### 1️⃣ Practice Mode
- 🔄 Purpose: To familiarize the participant with the task.
- 🧪 Duration: 1 sequence.
- ✅ Impact: Does not affect final results.

### 2️⃣ Main Mode
- 🎯 Purpose: To evaluate the participant's actual performance.
- 🕒 Duration: 12 sequences (4 for each type of change).
- 📊 Results: Accuracy and time metrics are calculated.

## 🚀 How It Works
### 🔄 Game Flow
1. 📖 Instructions: Presented to the participant at the start.
2. 🧪 Practice: The participant completes the practice mode.
3. 🎯 Assessment: The participant completes the main mode.
4. 📊 Results: Performance metrics are displayed at the end.

### 🎲 Game Mechanics
- 🖼️ Presentation: Two consecutive visual matrices appear on the screen, first the target and then the stimuli, separated by a brief interval.
- 🔄 Types of Changes:
  - Shape change without colors.
  - Color change with the same shape.
  - Change in shape-color combination.
- 🎯 Objective: The participant must decide whether there were changes in the second matrix compared to the first.

## ⚠️ Failure Management
- ❌ Consecutive Errors: If a participant makes 3 consecutive errors, the task ends.
- ⏱️ Missed Responses: If time runs out (25 seconds), it is registered as a "miss" and counts as a failure.

## ⏳ Timing
- ⏱️ First Stimulus Duration: 6 seconds to observe the first matrix.
- 🕒 Response Time Limit: 25 seconds to respond after seeing the second matrix.
- ⏱️ Miss: If no response is given within the time limit, it is recorded as a "miss".

## 📊 Results and Metrics
### 📈 Calculated Metrics
**Accuracy Rate:**
- Percentage of correct responses.
- Formula: (Correct Responses / Total Responses) × 100%

**Average Response Time:**
- Average time to respond.
- Formula: Total Response Time / Number of Sequences

### 📝 Response Classification
- ✅ Correct: Responses that match the expected change.
- ❌ Incorrect: Responses that do not match the expected change.
- ⏱️ Missed: Responses not given within the time limit.

## 🛠️ Technical Implementation
### 📂 Project Structure
- `src/data/memoryBinding-config.js`: Centralized configuration file with adjustable parameters.
- `src/data/memoryBinding.js`: Data configuration and stimulus sequences.
- `src/games/memoryBinding/memoryBinding-controller.js`: Main game logic.
- `src/games/memoryBinding/memoryBinding-grid.js`: Graphical interface management (buttons and images).
- `src/games/memoryBinding/memoryBinding-results.js`: Results recording and calculation.

### 🖥️ Technologies Used
- **Phaser.js**: Game development framework.
- **JavaScript**: Game logic.
- **CSS/HTML**: Graphical interface.

## ⚙️ Configurable Parameters
The task has been designed to be easily configurable through the `src/data/memoryBinding-config.js` file, which centralizes the following parameters:

### ⏱️ Timing and Limits
- **stimulusDuration**: 6000 ms (First stimulus exposure duration)
- **responseTimeout**: 25000 ms (Maximum time to respond to the second stimulus)

### 🔄 Error Management
- **maxConsecutiveMisses**: 3 (Maximum consecutive missed responses before ending the task)
- **maxConsecutiveFails**: 3 (Maximum consecutive errors before ending the task)

These parameters can be easily modified to adjust the difficulty of the task or adapt it to specific populations.

## 📝 How to Run
### 📦 Prerequisites
Node.js is optional but recommended if you want to use http-server to run the project.
You can download it from [nodejs.org](https://nodejs.org).

If you decide to use http-server, install it globally with the command:
```
npm install -g http-server
```

### ▶️ Methods to Run the Project
#### Method 1: Using http-server
1. Navigate to the project's root directory in your terminal:
```
cd path/to/Dev-2025-MemoryBinding
```

2. Start the server by running the following command:
```
http-server
```

3. Once started, the console will display a URL similar to this:
```
http://127.0.0.1:8080
```

4. Open your web browser and access the provided URL to view and play the project.

#### Method 2: Opening Directly in a Browser
1. Navigate to the project directory in your file system.
2. Open the `index.html` file directly in your browser.

**Note:** Some functionality may not work correctly due to browser security restrictions.

#### Method 3: Using Visual Studio Code
1. Open the project in Visual Studio Code.
2. Install the "Live Server" extension from the extensions marketplace.
3. Right-click on the `index.html` file and select "Open with Live Server".
4. The browser will automatically open with the project loaded.

### ⚙️ Troubleshooting
- **The default port is occupied**: If the port is in use, you can specify another port:
  ```
  http-server -p 3000
  ```
  Then access: `http://127.0.0.1:3000`

- **http-server is not recognized**: Make sure http-server is installed globally. If not, repeat the installation step.

## 🎉 Enjoy the Game!
