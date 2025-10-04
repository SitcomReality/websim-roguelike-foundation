export class Random {
    static int(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static float(min, max) {
        return Math.random() * (max - min) + min;
    }

    static chance(probability) {
        return Math.random() < probability;
    }

    static choice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    static weightedChoice(weights) {
        const total = Object.values(weights).reduce((sum, w) => sum + w, 0);
        let random = Math.random() * total;
        
        for (const [key, weight] of Object.entries(weights)) {
            random -= weight;
            if (random <= 0) return key;
        }
        
        return Object.keys(weights)[0];
    }

    static shuffle(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

