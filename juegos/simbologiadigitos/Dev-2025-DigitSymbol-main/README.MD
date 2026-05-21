# 🎨 **Tarea de Simbología de Dígitos**

--- 

## 📋 **Descripción General**
La **Prueba de Simbología de Dígitos** es una evaluación cognitiva diseñada para medir la atención, la velocidad de procesamiento y el reconocimiento numérico. Es ideal para evaluar:
- 👁️ **Atención**
- ⚡ **Velocidad de procesamiento**
- 🔢 **Reconocimiento numérico**

Esta prueba consiste en identificar correctamente los símbolos asociados a cada dígito según un código predefinido.

--- 

## 🕹️ **Modos de Juego**

### 1️⃣ **Modo de Práctica**
- 🔄 **Propósito**: Familiarizar al participante con la tarea.
- ⏱️ **Duración**: Secuencias breves de prueba.
- ✅ **Impacto**: No afecta los resultados finales.

### 2️⃣ **Modo Principal**
- 🎯 **Propósito**: Evaluar el rendimiento real del participante.
- 🕒 **Duración**: Secuencias completas de la prueba.
- 📊 **Resultados**: Se calculan métricas de precisión y tiempo.

--- 

## 🚀 **Cómo Funciona**

### 🔄 **Flujo del Juego**
1. 📖 **Instrucciones**: Se presentan al inicio.
2. 🧪 **Práctica**: El participante realiza la fase de práctica.
3. 🎯 **Evaluación**: Se ejecuta la prueba principal.
4. 📊 **Resultados**: Al finalizar, se muestran las métricas de desempeño.

### 🔢 **Código de Símbolos**
Cada dígito se asocia a un símbolo específico (por ejemplo, mediante puntos y líneas) según un mapeo predefinido.

--- 

## 📊 **Resultados y Métricas**

- **Precisión**: Porcentaje de respuestas correctas.
- **Tiempo Medio de Respuesta**: Promedio del tiempo utilizado por respuesta.
- **Errores**: Total de respuestas incorrectas.

Ejemplo de un resultado:
```json
[
    {
        "digit": "5",
        "expectedSymbol": ["Punto", "Línea"],
        "isCorrect": true,
        "responseTime": 1.25
    },
    {
        "digit": "3",
        "expectedSymbol": ["Línea", "Punto", "Punto"],
        "isCorrect": false,
        "responseTime": 2.00
    }
]
```

--- 

## 🛠️ **Implementación Técnica**

- **Lenguaje**: JavaScript
- **Framework**: Phaser.js
- **Estructura del Proyecto**:
  - `src/data/digitSymbol.js`
  - `src/games/digitSymbol/digitSymbol-controller.js`
  - `src/games/digitSymbol/digitSymbol-grid.js`
  - `src/games/digitSymbol/digitSymbol-results.js`

--- 

## 📝 **Cómo Ejecutar**

1. Asegúrate de contar con Node.js (opcional).
2. Utiliza `http-server` o abre el archivo `index.html` en tu navegador.
3. Con `http-server`:
   ```bash
   cd ruta/a/tu/proyecto
   http-server
   ```
4. Abre la URL indicada (por ejemplo, http://127.0.0.1:8080).

--- 

# 🎨 **Digit Symbol Test**

--- 

## 📋 **General Description**
The **Digit Symbol Test** is a cognitive assessment designed to measure attention, processing speed, and numerical recognition. It is ideal for evaluating:
- 👁️ **Attention**
- ⚡ **Processing Speed**
- 🔢 **Numerical Recognition**

This test involves correctly identifying the symbols associated with each digit based on a predefined mapping.

--- 

## 🕹️ **Game Modes**

### 1️⃣ **Practice Mode**
- 🔄 **Purpose**: Familiarize the participant with the test.
- ⏱️ **Duration**: Brief test sequences.
- ✅ **Impact**: Does not affect the final results.

### 2️⃣ **Main Mode**
- 🎯 **Purpose**: Evaluate the participant's actual performance.
- 🕒 **Duration**: Complete test sequences.
- 📊 **Results**: Accuracy and response time metrics are calculated.

--- 

## 🚀 **How It Works**

### 🔄 **Game Flow**
1. 📖 **Instructions**: Presented at the beginning.
2. 🧪 **Practice**: The participant completes the practice phase.
3. 🎯 **Evaluation**: The main test is executed.
4. 📊 **Results**: Performance metrics are displayed when finished.

### 🔢 **Symbol Mapping**
Each digit is mapped to a specific symbol (e.g., dots and lines) according to a predefined code.

--- 

## 📊 **Results and Metrics**

- **Accuracy**: Percentage of correct answers.
- **Average Response Time**: Mean time taken per response.
- **Errors**: Total number of incorrect responses.

Example result:
```json
[
    {
        "digit": "5",
        "expectedSymbol": ["Dot", "Line"],
        "isCorrect": true,
        "responseTime": 1.25
    },
    {
        "digit": "3",
        "expectedSymbol": ["Line", "Dot", "Dot"],
        "isCorrect": false,
        "responseTime": 2.00
    }
]
```

--- 

## 🛠️ **Technical Implementation**

- **Language**: JavaScript
- **Framework**: Phaser.js
- **File Structure**:
  - `src/data/digitSymbol.js`
  - `src/games/digitSymbol/digitSymbol-controller.js`
  - `src/games/digitSymbol/digitSymbol-grid.js`
  - `src/games/digitSymbol/digitSymbol-results.js`

--- 

## 📝 **How to Run**

1. Ensure Node.js is installed (optional).
2. Use `http-server` or open `index.html` directly in your browser.
3. With `http-server`:
   ```bash
   cd path/to/your/project
   http-server
   ```
4. Open the indicated URL (e.g., http://127.0.0.1:8080).

--- 

Enjoy the test!
