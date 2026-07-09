/**
 * PSO Reference Implementation (For visualization)
 * Generates mock convergence data for the Chart.js dashboard
 */

const PSO = {
    simulateConvergence(iterations = 20) {
        let fitness = 0.3; // start low
        const history = [];
        
        for (let i = 0; i < iterations; i++) {
            // Simulate learning improvement
            if (i < 5) {
                fitness += Math.random() * 0.1;
            } else if (i < 15) {
                fitness += Math.random() * 0.05;
            } else {
                fitness += Math.random() * 0.01;
            }
            
            // Cap at 0.95
            if (fitness > 0.95) fitness = 0.95;
            
            history.push({
                iteration: i + 1,
                fitness: parseFloat(fitness.toFixed(4))
            });
        }
        
        return history;
    },
    
    renderChart(canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        const data = this.simulateConvergence(20);
        
        const labels = data.map(d => `It ${d.iteration}`);
        const values = data.map(d => d.fitness);
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Akurasi Terbaik PSO',
                    data: values,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    pointBackgroundColor: '#8b5cf6',
                    pointRadius: 4,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#e2e8f0' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8' }
                    }
                }
            }
        });
    }
};

window.PSO = PSO;
