/**
 * LVQ Classifier Module
 * Loads prototype vectors and classifies extracted features.
 */

class LVQClassifier {
    constructor() {
        this.prototypes = null;
        this.labels = null;
        this.isLoaded = false;
        
        // Category mapping
        this.categoryMap = {
            0: { label: 'Bisa Didaur Ulang', icon: '♻️', color: '#3b82f6' },
            1: { label: 'Elektronik', icon: '💻', color: '#8b5cf6' },
            2: { label: 'Organik', icon: '🍎', color: '#10b981' }
        };
    }

    async loadModel(url = 'prototypes.json') {
        try {
            const response = await fetch(url);
            const data = await response.json();
            
            this.prototypes = data.prototypes;
            this.labels = data.labels;
            this.bestAlpha = data.best_alpha;
            this.bestEpochs = data.best_epochs;
            
            this.isLoaded = true;
            console.log('LVQ Model Loaded:', data);
            return true;
        } catch (error) {
            console.error('Failed to load LVQ model:', error);
            return false;
        }
    }

    euclideanDistance(vec1, vec2) {
        let sum = 0;
        for (let i = 0; i < vec1.length; i++) {
            const diff = vec1[i] - vec2[i];
            sum += diff * diff;
        }
        return Math.sqrt(sum);
    }

    predict(features) {
        if (!this.isLoaded) throw new Error("Model not loaded");
        
        let minDistance = Infinity;
        let predictedLabel = -1;
        
        for (let i = 0; i < this.prototypes.length; i++) {
            const dist = this.euclideanDistance(features, this.prototypes[i]);
            if (dist < minDistance) {
                minDistance = dist;
                predictedLabel = this.labels[i];
            }
        }
        
        return {
            classId: predictedLabel,
            category: this.categoryMap[predictedLabel],
            distance: minDistance
        };
    }
}

window.classifier = new LVQClassifier();
