/**
 * visualization.js
 * Manages the visualization of the data on the canvas using Chart.js.
 */

let chart = null; // Variable to store the Chart.js instance

function drawChart(context, data) {
    const labels = Object.keys(data);
    const values = Object.values(data);

    const chartConfig = {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sports Statistics',
                data: values,
                backgroundColor: generateColorPalette(values.length),
                borderColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            tooltips: {
                callbacks: {
                    label: function(tooltipItem, data) {
                        return `${data.labels[tooltipItem.index]}: ${tooltipItem.value}`;
                    }
                }
            }
        }
    };

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(context, chartConfig);
}

function updateCanvas(data) {
    if (!chart) {
        console.error('Chart has not been initialized. Call drawChart() first.');
        return;
    }

    const labels = Object.keys(data);
    const values = Object.values(data);

    chart.data.labels = labels;
    chart.data.datasets[0].data = values;
    chart.update();
}

function generateColorPalette(size) {
    const colors = [];
    for (let i = 0; i < size; i++) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        colors.push(`rgba(${r}, ${g}, ${b}, 0.6)`);
    }
    return colors;
}

// Ensure the chart is drawn after the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const defaultSport = 'soccer'; // Default sport
    const canvas = document.getElementById('stats-canvas');
    const context = canvas.getContext('2d');
    const initialData = getSportStats(defaultSport);
    drawChart(context, initialData);
});

if (typeof window !== 'undefined') {
    window.drawChart = drawChart;
    window.updateCanvas = updateCanvas;
}