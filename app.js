/**
 * app.js
 * Entry point of the application, initializes the setup.
 */

document.addEventListener('DOMContentLoaded', () => {
    setupControls();
    const sportSelector = document.getElementById('sport-selector');
    sportSelector.dispatchEvent(new Event('change')); // Trigger change to draw initial chart
});