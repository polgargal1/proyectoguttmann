class GameResults {
    constructor() {
        this.startDateTime = new Date().toISOString()
    }

    close() {
        this.endDateTime = new Date().toISOString()
        return this
    }
}