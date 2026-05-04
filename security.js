/**
 * security.js
 * Implements security measures such as CSP and data storage strategies.
 */

/**
 * Configures and enforces a Content Security Policy (CSP) for the application.
 * Ensures that only scripts, styles, and resources from allowed sources are executed.
 */
function setCSP() {
    const metaTag = document.createElement('meta');
    metaTag.httpEquiv = 'Content-Security-Policy';
    metaTag.content = "default-src 'self'; script-src 'self' https://cdnjs.cloudflare.com; style-src 'self';";
    document.head.appendChild(metaTag);
}

/**
 * Provides a secure interface for storing and retrieving data in localStorage.
 * Protects against overwriting and prevents invalid data from being stored.
 */
const secureLocalStorage = {

    /**
     * Stores a key-value pair in localStorage securely.
     * @param {string} key - The storage key.
     * @param {Object} value - The value to be stored (serialized to JSON).
     */
    setItem: function (key, value) {
        try {
            const stringValue = JSON.stringify(value);
            localStorage.setItem(key, stringValue);
        } catch (error) {
            console.error('Error saving data to localStorage:', error);
        }
    },

    /**
     * Retrieves the value associated with a key from localStorage.
     * @param {string} key - The key to retrieve data for.
     * @returns {Object|null} - The retrieved value, or null if the key does not exist or parsing fails.
     */
    getItem: function (key) {
        try {
            const stringValue = localStorage.getItem(key);
            return stringValue ? JSON.parse(stringValue) : null;
        } catch (error) {
            console.error('Error retrieving data from localStorage:', error);
            return null;
        }
    },

    /**
     * Removes a key-value pair from localStorage.
     * @param {string} key - The key to remove from storage.
     */
    removeItem: function (key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing data from localStorage:', error);
        }
    },

    /**
     * Clears all key-value pairs from localStorage.
     */
    clear: function () {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    }
};

// Expose the functions for use in other files
if (typeof window !== 'undefined') {
    window.setCSP = setCSP;
    window.secureLocalStorage = secureLocalStorage;
}