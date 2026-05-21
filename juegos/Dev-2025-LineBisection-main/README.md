🎯 Tarea de Line Bisection

📋 **Descripción General**  
La Tarea de Line Bisection es una prueba cognitiva diseñada para evaluar la capacidad de los participantes de dividir visualmente una línea horizontal en dos partes iguales. Es ideal para evaluar:  

- 👁️ Percepción visual  
- 🧠 Atención espacial  
- ⚡ Velocidad de procesamiento  

Esta tarea es particularmente útil para detectar condiciones como:  

- **Negligencia hemisférica**: Dificultad para percibir un lado del espacio.  
- **Déficits visoespaciales**: Deterioros en la conciencia y percepción espacial.  

Al analizar el rendimiento de los participantes, esta tarea proporciona información valiosa sobre sus habilidades cognitivas y perceptuales.  

---

🕹️ **Modos de Juego**  

1️⃣ **Modo de Práctica**  
- 🔄 **Propósito**: Familiarizar a los participantes con la tarea.  
- 🧪 **Duración**: 2 secuencias.  
- ✅ **Impacto**: No afecta los resultados finales.  

2️⃣ **Modo Principal**  
- 🎯 **Propósito**: Evaluar el rendimiento real de los participantes.  
- 🕒 **Duración**: 7 secuencias.  
- 📊 **Resultados**: Se calculan métricas de precisión y tiempo de respuesta.  

---

🚀 **Cómo Funciona**  

🔄 **Flujo del Juego**  
1. 📖 **Instrucciones**: Presentadas al participante al inicio.  
2. 🧪 **Práctica**: El participante completa el modo de práctica.  
3. 🎯 **Evaluación**: El participante completa el modo principal.  
4. 📊 **Resultados**: Se muestran métricas de rendimiento al finalizar.  

🎲 **Generación de Secuencias**  
- 🔀 **Aleatoriedad**: Las posiciones de las líneas se generan de forma aleatoria.  
- 📏 **Margen de Error**: Se define un rango de tolerancia para las respuestas correctas.  

⚠️ **Gestión de Errores**  
- ❌ **Errores**: Si un participante falla consistentemente en el punto medio, se proporciona retroalimentación.  
- ⏱️ **Respuestas Perdidas**: Si el tiempo se agota, la respuesta se registra como "perdida".  

⏳ **Temporización**  
- 🕒 **Límite de Tiempo**: 10 segundos por secuencia.  
- ⏱️ **Miss**: Si no se da una respuesta dentro del tiempo límite, se registra como "perdida".  

---

📊 **Resultados y Métricas**  

📈 **Métricas Calculadas**  
1. **Tasa de Precisión**:  
   - Porcentaje de respuestas correctas.  
   - **Fórmula**: `(Respuestas Correctas / Total de Respuestas) × 100%`  

2. **Tiempo Medio de Respuesta**:  
   - El tiempo promedio para responder.  
   - **Fórmula**: `Tiempo Total de Respuesta / Número de Secuencias`  

📝 **Clasificación de Respuestas**  
- ✅ **Correctas**: Respuestas dentro del margen de error definido.  
- ❌ **Incorrectas**: Respuestas fuera del margen de error.  
- ⏱️ **Perdidas**: No se dio respuesta dentro del tiempo límite.  

📋 **Ejemplo de Resultados**  
```json
[
    {
        "lineId": "linea",
        "expectedInput": 0,
        "isCorrect": true,
        "isMissed": false,
        "userInput": 0.01,
        "responseTime": 2.5
    },
    {
        "lineId": "linea",
        "expectedInput": 0,
        "isCorrect": false,
        "isMissed": false,
        "userInput": -0.3,
        "responseTime": 3.2
    },
    {
        "lineId": "linea",
        "expectedInput": 0,
        "isCorrect": false,
        "isMissed": true,
        "userInput": null,
        "responseTime": 10.0
    }
]
```

---

🛠️ **Implementación Técnica**  

📂 **Estructura del Proyecto**  
- `src/data/lineBisection.js`: Configuración de datos y generación de secuencias.  
- `src/games/lineBisection/lineBisection-controller.js`: Lógica principal del juego.  
- `src/games/lineBisection/lineBisection-grid.js`: Gestión de la interfaz gráfica (dibujo e interacción con las líneas).  
- `src/games/lineBisection/lineBisection-results.js`: Registro y cálculo de resultados.  

🖥️ **Tecnologías Utilizadas**  
- **Phaser.js**: Framework para desarrollo de juegos.  
- **JavaScript**: Lógica del juego.  
- **CSS/HTML**: Interfaz gráfica.  

---

📝 **Cómo Ejecutar**  

📦 **Requisitos Previos**  
- **Node.js** es opcional pero recomendado si deseas usar `http-server` para ejecutar el proyecto.  
- Puedes descargarlo desde [nodejs.org](https://nodejs.org).  

▶️ **Métodos para Ejecutar el Proyecto**  

**Método 1: Usando http-server**  
1. Navega al directorio raíz del proyecto en tu terminal:  
   ```bash
   cd ruta/a/tu/proyecto
   ```  
2. Inicia el servidor ejecutando el siguiente comando:  
   ```bash
   http-server
   ```  
3. Abre tu navegador web y accede a la URL proporcionada (por ejemplo, `http://127.0.0.1:8080`).  

**Método 2: Abrir Directamente en un Navegador**  
1. Navega al directorio del proyecto en tu sistema de archivos.  
2. Abre el archivo `index.html` directamente en tu navegador.  
   - Nota: Algunas funcionalidades pueden no funcionar correctamente debido a restricciones de seguridad del navegador.  

**Método 3: Usando Visual Studio Code**  
1. Abre el proyecto en Visual Studio Code.  
2. Instala la extensión "Live Server" desde el marketplace de extensiones.  
3. Haz clic derecho sobre el archivo `index.html` y selecciona "Open with Live Server".  

---

⚙️ **Solución de Problemas**  

- **El puerto predeterminado está ocupado**: Si el puerto está en uso, especifica otro puerto:  
  ```bash
  http-server -p 3000
  ```  
  Luego accede a: `http://127.0.0.1:3000`.  

- **http-server no está reconocido**: Asegúrate de que `http-server` esté instalado globalmente. Si no es así, repite el paso de instalación.  

---

🎉 **¡Disfruta del Juego!**

---

🎯 Line Bisection Task

📋 **General Description**  
The Line Bisection Task is a cognitive test designed to evaluate participants' ability to visually divide a horizontal line into two equal parts. It is ideal for assessing:  

- 👁️ Visual perception  
- 🧠 Spatial attention  
- ⚡ Processing speed  

This task is particularly useful for detecting conditions such as:  

- **Hemispatial neglect**: Difficulty perceiving one side of space.  
- **Visual-spatial deficits**: Impairments in spatial awareness and perception.  

By analyzing participants' performance, this task provides valuable insights into their cognitive and perceptual abilities.  

---

🕹️ **Game Modes**  

1️⃣ **Practice Mode**  
- 🔄 **Purpose**: Familiarize participants with the task.  
- 🧪 **Duration**: 2 sequences.  
- ✅ **Impact**: Does not affect final results.  

2️⃣ **Main Mode**  
- 🎯 **Purpose**: Evaluate participants' actual performance.  
- 🕒 **Duration**: 7 sequences.  
- 📊 **Results**: Accuracy and response time metrics are calculated.  

---

🚀 **How It Works**  

🔄 **Game Flow**  
1. 📖 **Instructions**: Presented to the participant at the beginning.  
2. 🧪 **Practice**: The participant completes the practice mode.  
3. 🎯 **Evaluation**: The participant completes the main mode.  
4. 📊 **Results**: Performance metrics are displayed at the end.  

🎲 **Sequence Generation**  
- 🔀 **Randomization**: Line positions are generated randomly.  
- 📏 **Error Margin**: A tolerance range is defined for correct responses.  

⚠️ **Error Management**  
- ❌ **Errors**: If a participant consistently misses the midpoint, feedback is provided.  
- ⏱️ **Missed Responses**: If time runs out, the response is recorded as "missed."  

⏳ **Timing**  
- 🕒 **Time Limit**: 10 seconds per sequence.  
- ⏱️ **Miss**: If no response is given within the time limit, it is recorded as a "miss."  

---

📊 **Results and Metrics**  

📈 **Calculated Metrics**  
1. **Accuracy Rate**:  
   - Percentage of correct responses.  
   - **Formula**: `(Correct Responses / Total Responses) × 100%`  

2. **Average Response Time**:  
   - The average time taken to respond.  
   - **Formula**: `Total Response Time / Number of Sequences`  

📝 **Response Classification**  
- ✅ **Correct**: Responses within the defined error margin.  
- ❌ **Incorrect**: Responses outside the error margin.  
- ⏱️ **Missed**: No response within the time limit.  

📋 **Example Results**  
```json
[
    {
        "lineId": "linea",
        "expectedInput": 0,
        "isCorrect": true,
        "isMissed": false,
        "userInput": 0.01,
        "responseTime": 2.5
    },
    {
        "lineId": "linea",
        "expectedInput": 0,
        "isCorrect": false,
        "isMissed": false,
        "userInput": -0.3,
        "responseTime": 3.2
    },
    {
        "lineId": "linea",
        "expectedInput": 0,
        "isCorrect": false,
        "isMissed": true,
        "userInput": null,
        "responseTime": 10.0
    }
]
```  

---

🛠️ **Technical Implementation**  

📂 **Project Structure**  
- `src/data/lineBisection.js`: Configuration of data and sequence generation.  
- `src/games/lineBisection/lineBisection-controller.js`: Main game logic.  
- `src/games/lineBisection/lineBisection-grid.js`: UI management (line drawing and interaction).  
- `src/games/lineBisection/lineBisection-results.js`: Recording and calculation of results.  

🖥️ **Technologies Used**  
- **Phaser.js**: Game development framework.  
- **JavaScript**: Game logic.  
- **CSS/HTML**: Graphical interface.  

---

📝 **How to Run**  

📦 **Prerequisites**  
- **Node.js** is optional but recommended if you want to use `http-server` to run the project.  
- You can download it from [nodejs.org](https://nodejs.org).  

▶️ **Methods to Run the Project**  

**Method 1: Using http-server**  
1. Navigate to the project root directory in your terminal:  
   ```bash
   cd path/to/your/project
   ```  
2. Start the server by running the following command:  
   ```bash
   http-server
   ```  
3. Open your web browser and access the provided URL (e.g., `http://127.0.0.1:8080`).  

**Method 2: Open Directly in a Browser**  
1. Navigate to the project directory in your file system.  
2. Open the `index.html` file directly in your browser.  
   - Note: Some features may not work correctly due to browser security restrictions.  

**Method 3: Using Visual Studio Code**  
1. Open the project in Visual Studio Code.  
2. Install the "Live Server" extension from the extensions marketplace.  
3. Right-click on the `index.html` file and select "Open with Live Server".  

---

⚙️ **Troubleshooting**  

- **The default port is occupied**: If the port is in use, specify another port:  
  ```bash
  http-server -p 3000
  ```  
  Then access: `http://127.0.0.1:3000`.  

- **http-server is not recognized**: Ensure `http-server` is installed globally. If not, repeat the installation step.  

---

🎉 **Enjoy the Game!**
