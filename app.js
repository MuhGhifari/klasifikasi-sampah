/**
 * App Logic
 * Connects UI elements, handles image upload, feature extraction, and classification
 */

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Initialize LVQ Classifier
    const classifier = window.classifier;
    await classifier.loadModel();
    
    // Display model stats if loaded
    if (classifier.isLoaded) {
        document.getElementById('stat-alpha').innerText = classifier.bestAlpha.toFixed(4);
        document.getElementById('stat-epochs').innerText = classifier.bestEpochs;
    }

    // 2. Initialize PSO Chart
    if (window.PSO) {
        window.PSO.renderChart('pso-chart');
    }

    // 3. Setup UI Elements
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const previewImg = document.getElementById('preview-img');
    const previewContainer = document.getElementById('preview-container');
    
    const resultPlaceholder = document.getElementById('result-placeholder');
    const resultDisplay = document.getElementById('result-display');
    const categoryIcon = document.getElementById('category-icon');
    const predictedLabel = document.getElementById('predicted-label');
    const confidenceFill = document.getElementById('confidence-fill');
    const confidenceText = document.getElementById('confidence-text');

    // Handle Drag & Drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    // Handle Click Upload
    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Silakan pilih file gambar yang valid.');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            previewImg.src = e.target.result;
            previewImg.onload = () => {
                previewContainer.style.display = 'block';
                processImage();
            };
        };
        reader.readAsDataURL(file);
    }

    function processImage() {
        if (!classifier.isLoaded) {
            alert('Model sedang dimuat atau gagal memuat. Harap tunggu.');
            return;
        }

        // 1. Extract Features
        const features = window.FeatureExtractor.extract(previewImg);
        
        // 2. Predict using LVQ
        // Wrap in setTimeout to allow UI to update if the thread blocks
        setTimeout(() => {
            const result = window.classifier.predict(features);
            displayResult(result);
        }, 100);
    }

    function displayResult(result) {
        // Hide placeholder
        resultPlaceholder.style.display = 'none';
        
        // Show result
        resultDisplay.style.display = 'block';
        
        // Update Content
        categoryIcon.innerText = result.category.icon;
        predictedLabel.innerText = result.category.label;
        predictedLabel.style.color = result.category.color;
        
        confidenceText.innerText = `Jarak LVQ: ${result.distance.toFixed(4)}`;
        
        // Pseudo confidence bar based on distance (smaller distance = higher confidence)
        // Normalize roughly assuming max expected distance around 55.4 (sqrt of 3072) for 3072 features
        let confValue = Math.max(0, 100 - (result.distance / 55.4) * 100); 
        if(confValue > 100) confValue = 100;
        
        // reset animation
        confidenceFill.style.width = '0%';
        setTimeout(() => {
            confidenceFill.style.width = `${confValue}%`;
            confidenceFill.style.background = result.category.color;
        }, 50);
    }
});
