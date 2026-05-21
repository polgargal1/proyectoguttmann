# 🧮 Tarea de Aritmética
## 📋 Descripción General
La Tarea de Aritmética es una prueba cognitiva diseñada para evaluar la capacidad de los participantes para resolver problemas matemáticos de manera rápida y precisa. Es ideal para medir:

👁️ Capacidad de procesamiento numérico  
🧠 Razonamiento matemático  
⚡ Velocidad de cálculo mental  

Además, esta tarea evalúa habilidades como:

- Cálculo aritmético básico
- Capacidad para comprender enunciados de problemas
- Precisión en operaciones matemáticas fundamentales

Esto permite evaluar las habilidades matemáticas junto con la comprensión lectora, proporcionando información valiosa sobre el procesamiento cognitivo del participante.

## 🕹️ Modos de Juego
### 1️⃣ Modo de Práctica (Trial)
🔄 Propósito: Familiarizar al participante con la tarea.  
🧪 Duración: 1 problema de prueba.  
✅ Impacto: No afecta los resultados finales.

### 2️⃣ Modo Principal
🎯 Propósito: Evaluar el rendimiento real del participante.  
🕒 Duración: Hasta 12 problemas matemáticos.  
📊 Resultados: Se calculan métricas de precisión y tiempo.

## 🚀 Cómo Funciona
### 🔄 Flujo del Juego
📖 Instrucciones: Se presentan al participante al inicio.  
🧪 Práctica: El participante realiza el modo de práctica.  
🎯 Evaluación: El participante completa el modo principal.  
📊 Resultados: Se muestran métricas de rendimiento al finalizar.

### 🎲 Generación de Problemas
📝 Contenido: Se presentan problemas matemáticos con contexto (problemas narrados).  
🔢 Variedad: Incluye operaciones de suma, resta, multiplicación y división.  
🎯 Dificultad: Adaptada para resolverse mentalmente.

### ⚠️ Gestión de Fallos
❌ Errores consecutivos: La prueba se termina si el participante comete 3 errores consecutivos.  
⏱️ Respuestas Perdidas (Miss): Si el tiempo se agota sin respuesta, se considera un error.

### ⏳ Temporización
🕒 Visualización del problema: 10 segundos.  
🕒 Límite de tiempo total: 25 segundos por problema.  
⏱️ Miss: Si no se responde dentro del tiempo, se registra como "miss".

## 📊 Resultados y Métricas
### 📈 Métricas Calculadas
**Tasa de Precisión:**
- Porcentaje de respuestas correctas.
- Fórmula: (Respuestas Correctas / Total de Respuestas) × 100%

**Tiempo Medio de Respuesta:**
- Tiempo promedio para responder.
- Fórmula: Tiempo Total de Respuesta / Número de Problemas

### 📝 Clasificación de Respuestas
✅ Correctas: Respuestas que coinciden con la solución exacta del problema.  
❌ Incorrectas: Respuestas numéricamente incorrectas.  
⏱️ Perdidas (Miss): Respuestas no dadas dentro del límite de tiempo.

### 📋 Ejemplo de Resultados
```json
[
    {
        "shownImage": "Si vas a la tienda y compras 2 lápices a 6€ cada uno, ¿cuántos euros necesitas?",
        "inputEsperado": 12,
        "type": "Correct",
        "inputUsuario": "12",
        "responseTime": 2.5
    },
    {
        "shownImage": "Si tienes 8 manzanas y das 3 a un amigo, ¿cuántas te quedan?",
        "inputEsperado": 5,
        "type": "Correct",
        "inputUsuario": "5",
        "responseTime": 2.0
    },
    {
        "shownImage": "Si compras 7 naranjas y luego compras 2 más, ¿cuántas naranjas tienes en total?",
        "inputEsperado": 9,
        "type": "Wrong",
        "inputUsuario": "8",
        "responseTime": 3.2
    }
]
```

## 🛠️ Implementación Técnica
### 📂 Estructura del Proyecto
- **src/data/arithmetic.js**: Configuración de datos y generación de secuencias.
- **src/games/arithmetic/arithmetic-controller.js**: Lógica principal del juego.
- **src/games/arithmetic/arithmetic-grid.js**: Gestión de la interfaz gráfica (teclado numérico y display).
- **src/games/arithmetic/arithmetic-results.js**: Registro y cálculo de resultados.

### 🖥️ Tecnologías Utilizadas
- **Phaser.js**: Framework para desarrollo de juegos.
- **JavaScript**: Lógica del juego.
- **CSS/HTML**: Interfaz gráfica.
- **RexUI**: Biblioteca UI para Phaser.

## 📝 Cómo Ejecutar
### 📦 Requisitos Previos
Node.js es opcional, pero recomendado si deseas usar http-server para ejecutar el proyecto.
Puedes descargarlo desde [nodejs.org](https://nodejs.org).
Si decides usar http-server, instálalo globalmente siguiendo las instrucciones a continuación.

### ▶️ Métodos para Ejecutar el Proyecto
#### Método 1: Usando http-server
Navega al directorio raíz del proyecto en tu terminal:
```bash
cd ruta/a/tu/proyecto
```
Inicia el servidor ejecutando el siguiente comando:
```bash
http-server
```
Una vez iniciado, la consola mostrará una URL similar a esta:
```
http://127.0.0.1:8080
```
Abre tu navegador web y accede a la URL proporcionada para ver y jugar el proyecto.

#### Método 2: Abrir Directamente en un Navegador
Navega al directorio del proyecto en tu sistema de archivos.
Abre el archivo index.html directamente en tu navegador.
Nota: Algunas funcionalidades pueden no funcionar correctamente debido a restricciones de seguridad del navegador.

#### Método 3: Usando Visual Studio Code
Abre el proyecto en Visual Studio Code.
Instala la extensión "Live Server" desde el marketplace de extensiones.
Haz clic derecho sobre el archivo index.html y selecciona "Open with Live Server".
El navegador se abrirá automáticamente con el proyecto cargado.

### ⚙️ Solución de Problemas
- **El puerto predeterminado está ocupado**: Si el puerto está en uso, puedes especificar otro puerto en los métodos anteriores. Por ejemplo:
```bash
http-server -p 3000
```
Luego accede a:
```
http://127.0.0.1:3000
```
- **http-server no está reconocido**: Asegúrate de que http-server esté instalado globalmente. Si no es así, repite el paso de instalación.

## 🎉 ¡Disfruta del Juego!

# 🧮 Arithmetic Task
## 📋 General Description
The Arithmetic Task is a cognitive test designed to assess participants' ability to solve mathematical problems quickly and accurately. It is ideal for measuring:

👁️ Numeric processing ability  
🧠 Mathematical reasoning  
⚡ Mental calculation speed  

Additionally, this task evaluates skills such as:

- Basic arithmetic calculation
- Ability to understand problem statements
- Accuracy in fundamental mathematical operations

This allows for the evaluation of mathematical skills along with reading comprehension, providing valuable insights into the participant's cognitive processing.

## 🕹️ Game Modes
### 1️⃣ Practice Mode (Trial)
🔄 Purpose: Familiarize the participant with the task.  
🧪 Duration: 1 test problem.  
✅ Impact: Does not affect final results.

### 2️⃣ Main Mode
🎯 Purpose: Evaluate the participant's actual performance.  
🕒 Duration: Up to 12 mathematical problems.  
📊 Results: Accuracy and time metrics are calculated.

## 🚀 How It Works
### 🔄 Game Flow
📖 Instructions: Presented to the participant at the beginning.  
🧪 Practice: The participant completes the practice mode.  
🎯 Evaluation: The participant completes the main mode.  
📊 Results: Performance metrics are displayed at the end.

### 🎲 Problem Generation
📝 Content: Mathematical problems with context (word problems).  
🔢 Variety: Includes addition, subtraction, multiplication, and division operations.  
🎯 Difficulty: Adapted to be solved mentally.

### ⚠️ Error Management
❌ Consecutive errors: The test ends if the participant makes 3 consecutive errors.  
⏱️ Missed Responses: If time runs out without a response, it is considered an error.

### ⏳ Timing
🕒 Problem visualization: 10 seconds.  
🕒 Total time limit: 25 seconds per problem.  
⏱️ Miss: If no response is given within the time limit, it is recorded as a "miss."

## 📊 Results and Metrics
### 📈 Calculated Metrics
**Accuracy Rate:**
- Percentage of correct responses.
- Formula: (Correct Responses / Total Responses) × 100%

**Average Response Time:**
- The average time taken to respond.
- Formula: Total Response Time / Number of Problems

### 📝 Response Classification
✅ Correct: Responses that match the exact solution to the problem.  
❌ Incorrect: Numerically incorrect responses.  
⏱️ Missed (Miss): Responses not given within the time limit.

### 📋 Example Results
```json
[
    {
        "shownImage": "If you go to the store and buy 2 pencils at 6€ each, how many euros do you need?",
        "inputEsperado": 12,
        "type": "Correct",
        "inputUsuario": "12",
        "responseTime": 2.5
    },
    {
        "shownImage": "If you have 8 apples and give 3 to a friend, how many do you have left?",
        "inputEsperado": 5,
        "type": "Correct",
        "inputUsuario": "5",
        "responseTime": 2.0
    },
    {
        "shownImage": "If you buy 7 oranges and then buy 2 more, how many oranges do you have in total?",
        "inputEsperado": 9,
        "type": "Wrong",
        "inputUsuario": "8",
        "responseTime": 3.2
    }
]
```

## 🛠️ Technical Implementation
### 📂 Project Structure
- **src/data/arithmetic.js**: Data configuration and sequence generation.
- **src/games/arithmetic/arithmetic-controller.js**: Main game logic.
- **src/games/arithmetic/arithmetic-grid.js**: UI management (numeric keypad and display).
- **src/games/arithmetic/arithmetic-results.js**: Recording and calculation of results.

### 🖥️ Technologies Used
- **Phaser.js**: Game development framework.
- **JavaScript**: Game logic.
- **CSS/HTML**: Graphical interface.
- **RexUI**: UI library for Phaser.

## 📝 How to Run
### 📦 Prerequisites
Node.js is optional but recommended if you want to use http-server to run the project.
You can download it from [nodejs.org](https://nodejs.org).
If you decide to use http-server, install it globally by following the instructions below.

### ▶️ Methods to Run the Project
#### Method 1: Using http-server
Navigate to the project root directory in your terminal:
```bash
cd path/to/your/project
```
Start the server by running the following command:
```bash
http-server
```
Once started, the console will display a URL similar to this:
```
http://127.0.0.1:8080
```
Open your web browser and access the provided URL to view and play the project.

#### Method 2: Open Directly in a Browser
Navigate to the project directory in your file system.
Open the index.html file directly in your browser.
Note: Some features may not work correctly due to browser security restrictions.

#### Method 3: Using Visual Studio Code
Open the project in Visual Studio Code.
Install the "Live Server" extension from the extensions marketplace.
Right-click on the index.html file and select "Open with Live Server".
The browser will automatically open with the loaded project.

### ⚙️ Troubleshooting
- **The default port is occupied**: If the port is in use, you can specify another port in the previous methods. For example:
```bash
http-server -p 3000
```
Then access:
```
http://127.0.0.1:3000
```
- **http-server is not recognized**: Ensure http-server is installed globally. If not, repeat the installation step.

## 🎉 Enjoy the Game!
