window.memoryBindingConfig = {
    // Configuración de tiempos y parámetros del juego
    gameSettings: {
        stimulusDuration: 6000,        // Duración de la primera parte del estímulo (en ms)
        responseTimeout: 25000,        // Tiempo máximo para responder (en ms)
        maxConsecutiveMisses: 3,       // Máximo de omisiones consecutivas permitidas
        maxConsecutiveFails: 3         // Máximo de fallos consecutivos permitidos
    },
    trialSequences: [
        {
            part1: ['trial1.1', 'trial1.2'],
            part2: ['trial2.1', 'trial2.2']
        }
    ],
    mainSequences: [
        // Secsecuencias de COLOR
        {
            part1: ['color_seq1_part1_1', 'color_seq1_part1_2'],
            part2: ['color_seq1_part2_1', 'color_seq1_part2_2']
        },
        {
            part1: ['color_seq2_part1_1', 'color_seq2_part1_2'],
            part2: ['color_seq2_part2_1', 'color_seq2_part2_2']
        },
        {
            part1: ['color_seq3_part1_1', 'color_seq3_part1_2'],
            part2: ['color_seq3_part2_1', 'color_seq3_part2_2']
        },
        {
            part1: ['color_seq4_part1_1', 'color_seq4_part1_2'],
            part2: ['color_seq4_part2_1', 'color_seq4_part2_2']
        },
        // Secsecuencias de FORMA
        {
            part1: ['shape_seq1_part1_1', 'shape_seq1_part1_2'],
            part2: ['shape_seq1_part2_1', 'shape_seq1_part2_2']
        },
        {
            part1: ['shape_seq2_part1_1', 'shape_seq2_part1_2'],
            part2: ['shape_seq2_part2_1', 'shape_seq2_part2_2']
        },
        {
            part1: ['shape_seq3_part1_1', 'shape_seq3_part1_2'],
            part2: ['shape_seq3_part2_1', 'shape_seq3_part2_2']
        },
        {
            part1: ['shape_seq4_part1_1', 'shape_seq4_part1_2'],
            part2: ['shape_seq4_part2_1', 'shape_seq4_part2_2']
        },
        // Secsecuencias de FORMA-COLOR
        {
            part1: ['shapecolor_seq1_part1_1', 'shapecolor_seq1_part1_2'],
            part2: ['shapecolor_seq1_part2_1', 'shapecolor_seq1_part2_2']
        },
        {
            part1: ['shapecolor_seq2_part1_1', 'shapecolor_seq2_part1_2'],
            part2: ['shapecolor_seq2_part2_1', 'shapecolor_seq2_part2_2']
        },
        {
            part1: ['shapecolor_seq3_part1_1', 'shapecolor_seq3_part1_2'],
            part2: ['shapecolor_seq3_part2_1', 'shapecolor_seq3_part2_2']
        },
        {
            part1: ['shapecolor_seq4_part1_1', 'shapecolor_seq4_part1_2'],
            part2: ['shapecolor_seq4_part2_1', 'shapecolor_seq4_part2_2']
        }
    ],
    
    correctAnswers: {
        // Trial sequences
        'trial1.1,trial1.2': 'DIFERENTE',

        // Color sequences
        'color_seq1_part1_1,color_seq1_part1_2': 'IGUAL',
        'color_seq2_part1_1,color_seq2_part1_2': 'DIFERENTE',
        'color_seq3_part1_1,color_seq3_part1_2': 'DIFERENTE',
        'color_seq4_part1_1,color_seq4_part1_2': 'IGUAL',

        // Shape sequences
        'shape_seq1_part1_1,shape_seq1_part1_2': 'IGUAL',
        'shape_seq2_part1_1,shape_seq2_part1_2': 'DIFERENTE',
        'shape_seq3_part1_1,shape_seq3_part1_2': 'IGUAL',
        'shape_seq4_part1_1,shape_seq4_part1_2': 'IGUAL',

        // Shape-Color sequences
        'shapecolor_seq1_part1_1,shapecolor_seq1_part1_2': 'IGUAL',
        'shapecolor_seq2_part1_1,shapecolor_seq2_part1_2': 'DIFERENTE',
        'shapecolor_seq3_part1_1,shapecolor_seq3_part1_2': 'DIFERENTE',
        'shapecolor_seq4_part1_1,shapecolor_seq4_part1_2': 'IGUAL'
    },
   
};