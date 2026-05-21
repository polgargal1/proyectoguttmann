window.arithmeticConfig = {
    // Datos de presentación del juego
    presentation: {
        label: "Arithmetic",
        message: "Deberás resolver los problemas matemáticos que se te presenten."
    },

    // Mensajes de tutorial
    tutorial: [
        {
            message: "Se te presentarán una serie de problemas matemáticos. Deberás escribir la respuesta en la ventana de entrada."
        },
        {
            message: "Trata de responder lo más RÁPIDO posible."
        }
    ],    // Enunciados de los problemas
    sequences: {
        trial: [
            { 
                problem: "Si compras 17 naranjas y luego compras 5 más, ¿cuántas naranjas tienes en total?", 
                answer: 22,
                displayTime: 10000,    // Tiempo de visualización en milisegundos (10 segundos)
                answerTime: 15000      // Tiempo para responder en milisegundos (15 segundos)
            }
        ],
        main: [
            { 
                problem: "Si tienes 24 manzanas y das 5 a un amigo y 2 a otro, ¿cuántas te quedan?", 
                answer: 17,
                displayTime: 8000,     // Problema sencillo: 8 segundos para ver, 12 para responder
                answerTime: 12000
            },
            { 
                problem: "Si compras 8 camisetas a 6€ cada una, ¿cuántos euros gastas en total?", 
                answer: 48,
                displayTime: 10000,    // Multiplicación simple: 10 segundos para ver, 15 para responder
                answerTime: 15000
            },
            { 
                problem: "Si vas a la tienda y compras 12 plantas a 3€ cada una, ¿cuántos euros necesitas?", 
                answer: 36,
                displayTime: 10000,    // Multiplicación simple: 10 segundos para ver, 15 para responder
                answerTime: 15000
            },
            { 
                problem: "Una biblioteca quiere guardar 1.200 libros en cajas. Si cada caja contiene 40 libros, ¿cuántas cajas se necesitan?", 
                answer: 30,
                displayTime: 12000,    // División: 12 segundos para ver, 18 para responder
                answerTime: 18000
            },
            { 
                problem: "Ana tiene las tres cuartas partes de los discos que tiene su hermana Marta. Si Ana tiene 24 discos, ¿cuántos tiene Marta?", 
                answer: 32,
                displayTime: 15000,    // Fracciones: 15 segundos para ver, 20 para responder
                answerTime: 20000
            },
            { 
                problem: "Un grupo de 60 alumnos lleva 3 cajas con 20 meriendas cada una. En el descanso de la mañana se reparten 35 meriendas. En el descanso de la tarde, otras 20. ¿Cuántas meriendas quedan sin repartir?", 
                answer: 5,
                displayTime: 18000,    // Problema complejo: 18 segundos para ver, 22 para responder
                answerTime: 22000
            },
            { 
                problem: "8 personas limpian un edificio en 6 días. ¿Cuántas personas se necesitarán para limpiar el mismo edificio en 2 días?", 
                answer: 24,
                displayTime: 15000,    // Regla de tres: 15 segundos para ver, 20 para responder
                answerTime: 20000
            },
            { 
                problem: "Un trabajador gana 15 € por cada hora trabajada de lunes a viernes y 20 € por cada hora trabajada el sábado. Si trabaja 6 horas cada día de lunes a viernes y 4 horas el sábado, ¿cuánto gana en una semana?", 
                answer: 530,
                displayTime: 18000,    // Problema complejo: 18 segundos para ver, 25 para responder
                answerTime: 25000
            },
            { 
                problem: "Un tren recorre 90 km en 1 hora y 30 minutos. Si mantiene la misma velocidad, ¿cuántos kilómetros recorrerá en 4 horas?", 
                answer: 240,
                displayTime: 15000,    // Regla de tres: 15 segundos para ver, 20 para responder
                answerTime: 20000
            },
            { 
                problem: "Si de 40 personas, el 15 % han aprobado. ¿Cuántas personas han suspendido?", 
                answer: 34,
                displayTime: 12000,    // Porcentaje: 12 segundos para ver, 18 para responder
                answerTime: 18000
            },
            { 
                problem: "Un videojuego tiene 25 fases. Cada fase necesita 280 puntos para completarse. Lucas gana 1.800 puntos por hora. Si juega 1 hora y 45 minutos sin interrupciones, ¿cuántas fases le quedarán por completar?", 
                answer: 14,
                displayTime: 20000,    // Problema muy complejo: 20 segundos para ver, 30 para responder
                answerTime: 30000
            },
            { 
                problem: "Si compras 17 naranjas y luego compras 5 más, ¿cuántas naranjas tienes en total?", 
                answer: 22,
                displayTime: 10000,    // Tiempo de visualización en milisegundos (10 segundos)
                answerTime: 15000      // Tiempo para responder en milisegundos (15 segundos)
            }
        ]
    },    // Mensajes de feedback
    feedback: {
        trial: {
            error: "Recuerda que tienes que resolver el problema matemático. Vuelve a intentarlo...",
            success: "Has respondido correctamente. Comencemos con la prueba."
        },
        main: {
            message: "Has resuelto correctamente {0} {0plural:problema:problemas} en un tiempo medio de {1} {1plural:segundo:segundos}."
        }
    },// Parámetros de configuración
    settings: {
        timeout: 25000,               // Tiempo predeterminado si no se especifica en el problema
        displayTime: 10000,           // Tiempo predeterminado de visualización si no se especifica en el problema
        maxConsecutiveMisses: 3,
        maxConsecutiveErrors: 3
    }
};
