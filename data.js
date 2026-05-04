/**
 * data.js
 * Handles the synthetic data generation logic for various sports statistics.
 */

/**
 * Generates random data for a given sport type.
 * @param {string} sport - The type of sport for which to generate data.
 * @returns {Object|null} - An object representing the generated statistics or null if sport is unknown.
 */
function generateData(sport) {
    switch (sport) {
        case 'soccer':
            return generateSoccerStats();
        case 'basketball':
            return generateBasketballStats();
        case 'baseball':
            return generateBaseballStats();
        case 'tennis':
            return generateTennisStats();
        default:
            console.error('Unknown sport type:', sport);
            return null;
    }
}

/**
 * Retrieves statistics for a specified sport.
 * This is a wrapper for generateData to abstract data generation.
 * @param {string} sport - The sport to fetch statistics for.
 * @returns {Object|null} - A statistics object for the specified sport or null if sport is unknown.
 */
function getSportStats(sport) {
    return generateData(sport);
}

/**
 * Generates synthetic soccer statistics.
 * @returns {Object} - An object with soccer-related stats.
 */
function generateSoccerStats() {
    return {
        goals: _.random(0, 5),
        shots: _.random(5, 20),
        possession: _.random(40, 60),
        fouls: _.random(5, 20),
        yellowCards: _.random(0, 5),
        redCards: _.random(0, 2),
    };
}

/**
 * Generates synthetic basketball statistics.
 * @returns {Object} - An object with basketball-related stats.
 */
function generateBasketballStats() {
    return {
        points: _.random(80, 120),
        rebounds: _.random(20, 50),
        assists: _.random(10, 30),
        steals: _.random(5, 15),
        blocks: _.random(3, 10),
    };
}

/**
 * Generates synthetic baseball statistics.
 * @returns {Object} - An object with baseball-related stats.
 */
function generateBaseballStats() {
    return {
        runs: _.random(0, 10),
        hits: _.random(5, 15),
        errors: _.random(0, 3),
        strikeouts: _.random(5, 15),
        homeRuns: _.random(0, 5),
    };
}

/**
 * Generates synthetic tennis statistics.
 * @returns {Object} - An object with tennis-related stats.
 */
function generateTennisStats() {
    return {
        aces: _.random(0, 20),
        doubleFaults: _.random(0, 10),
        winners: _.random(10, 50),
        unforcedErrors: _.random(10, 30),
        breakPointsWon: _.random(0, 10),
    };
}

// Expose the functions for use in other files
if (typeof window !== 'undefined') {
    window.generateData = generateData;
    window.getSportStats = getSportStats;
}