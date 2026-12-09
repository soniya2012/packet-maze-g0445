
/* Packet Maze - Game Statistics */

const GameStats = {
    gamesPlayed: 0,
    levelsCompleted: 0,
    totalScore: 0,
    bestScore: 0,

    startGame() {
        this.gamesPlayed++;
    },

    completeLevel(score) {
        this.levelsCompleted++;
        this.totalScore += score;

        if (score > this.bestScore) {
            this.bestScore = score;
        }
    },

    getAverageScore() {
        if (this.levelsCompleted === 0) {
            return 0;
        }

        return Math.round(
            this.totalScore / this.levelsCompleted
        );
    },

    getSummary() {
        return {
            gamesPlayed: this.gamesPlayed,
            levelsCompleted: this.levelsCompleted,
            totalScore: this.totalScore,
            bestScore: this.bestScore,
            averageScore: this.getAverageScore()
        };
    },

    reset() {
        this.gamesPlayed = 0;
        this.levelsCompleted = 0;
        this.totalScore = 0;
        this.bestScore = 0;
    }
};
