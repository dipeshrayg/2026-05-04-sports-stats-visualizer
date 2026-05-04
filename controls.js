/**
 * controls.js
 * Handles user interactions and control logic for selecting sports and viewing stats.
 */

function setupControls() {
    const sportSelector = document.getElementById('sport-selector');
    const refreshButton = document.getElementById('refresh-stats');

    sportSelector.addEventListener('change', handleUserInput);
    refreshButton.addEventListener('click', handleUserInput);
    handleUserInput(); // Initialize with default sport
}

function handleUserInput() {
    const sportSelector = document.getElementById('sport-selector');
    const selectedSport = sportSelector.value;

    const newStats = getSportStats(selectedSport);

    const canvas = document.getElementById('stats-canvas');
    const context = canvas.getContext('2d');
    drawChart(context, newStats);
    updateDetailedStats(newStats);
}

function updateDetailedStats(data) {
    const statsDisplay = document.getElementById('stats-display');

    const detailedStats = Object.entries(data)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');

    statsDisplay.value = detailedStats;
}

// Ensure the controls are set up when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', setupControls);

if (typeof window !== 'undefined') {
    window.setupControls = setupControls;
    window.handleUserInput = handleUserInput;
}