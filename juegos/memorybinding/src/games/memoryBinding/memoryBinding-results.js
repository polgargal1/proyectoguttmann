class MemoryBindingResults extends GameResults {
    constructor() {
        super();

        this.taskId = Math.random().toString(36).substr(2, 9);
        this.startDateTime = new Date().toISOString();
        this.endDateTime = null;
        this.trialPassed = false;
        this.result = {
            memoryBinding: [],
            memoryBindingTrial: []
        };
    }

    finalize() {
        this.endDateTime = new Date().toISOString();
    }

    addResult(isTrialResult, type, targetImagesInfo, time, userInput) {
        const resultArray = isTrialResult ? this.result.memoryBindingTrial : this.result.memoryBinding;
        const correctAnswers = Game.registry.get('gamedata').correctAnswers;

        // Convert time from milliseconds to seconds with 2 decimal places
        const formattedTime = (time / 1000).toFixed(2);

        // Extract information from targetImagesInfo
        const { part1Images, part2Images, targetKey, tipoEstimulo } = targetImagesInfo;

        // Check if the targetKey exists in correctAnswers
        if (!correctAnswers || !correctAnswers[targetKey]) {
            console.warn(`No correct answer found for targetKey: ${targetKey}`);
            resultArray.push({
                targetImage: {
                    part1: part1Images,
                    part2: part2Images
                },
                tipoEstimulo: tipoEstimulo,
                isCorrect: false,
                userInput: userInput,
                responseTime: formattedTime,
                expectedAnswer: null
            });
            return;
        }

        const expectedAnswer = correctAnswers[targetKey];
        const isCorrect = userInput === expectedAnswer;

        resultArray.push({
            targetImage: {
                part1: part1Images,
                part2: part2Images
            },
            tipoEstimulo: tipoEstimulo,
            isCorrect: isCorrect,
            userInput: userInput,
            responseTime: formattedTime,
            expectedAnswer: expectedAnswer
        });
    }
}