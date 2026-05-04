# Sports Stats Visualizer

### Overview
The **Sports Stats Visualizer** is an interactive web-based tool designed to generate and display synthetic sports statistics in real-time. It allows users to explore various sports data, such as soccer, basketball, baseball, and tennis, using intuitive controls and a dynamic visualization canvas powered by Chart.js. The application is ideal for educational purposes, offering a clean and interactive interface for understanding statistical data in sports.

---

## How It Works

The application is built as a static web project that utilizes JavaScript, HTML, CSS, and external libraries like [Lodash](https://lodash.com/) and [Chart.js](https://www.chartjs.org/). Below is a summary of its operation:

1. **Synthetic Data Generation**
   - The application simulates sports data for four different sports: Soccer, Basketball, Baseball, and Tennis.
   - Synthetic data is generated on the fly using randomized values within realistic ranges for each sport.

2. **Interactive User Interface**
   - Users can select a sport from a dropdown menu.
   - The interface has a refresh button to generate new random statistics for the selected sport.

3. **Dynamic Visualization**
   - The data is visualized in real-time on an HTML5 `<canvas>` element using Chart.js.
   - The app employs bar charts to represent sports statistics visually, with labels and tooltips for better data exploration.

4. **Detailed Statistics**
   - In addition to the graphical visualization, a text area below the canvas displays a detailed breakdown of the statistics in plain text format.

5. **Security Measures**
   - A stringent Content Security Policy (CSP) is applied to ensure that only trusted sources are allowed to load scripts and styles.
   - A secure localStorage interface is provided for storing and retrieving data if needed in the future.

---

## Features
- **Dropdown for Sport Selection**: Choose from Soccer, Basketball, Baseball, or Tennis.
- **Refresh Button**: Generate new random statistics for the selected sport dynamically.
- **Real-Time Bar Chart**: View sports data visualized instantly on a responsive canvas.
- **Detailed Statistics**: Access the raw data in a text area for deeper insights.
- **Modern Design**: A clean, responsive interface with a vibrant blue and green color palette.
- **Lightweight and Fast**: The application runs entirely in the browser and requires no server-side backend.

---

## Controls
1. **Sport Selector**:
   - Use the dropdown menu at the top of the page to select a sport (Soccer, Basketball, Baseball, or Tennis).

2. **Refresh Stats Button**:
   - Click this button to generate a new set of synthetic statistics for the selected sport.

3. **Interactive Chart**:
   - Hover over the bars in the chart to view detailed tooltips showing specific data points.

4. **Detailed Stats Area**:
   - Review all statistics in a readable text format in the text area below the chart.

---

## Technical Notes

### Libraries Used
- [Lodash v4.17.21](https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js): Utility library for generating random numbers and simplifying data manipulation.
- [Chart.js v2.9.4](https://cdnjs.cloudflare.com/ajax/libs/chart.js/2.9.4/Chart.min.js): Library for creating flexible and responsive charts.

### File Structure
The project is organized according to the following structure:

```
- index.html         # Main HTML structure for the application
- data.js            # Handles synthetic sports statistics generation
- visualization.js   # Manages data visualization using Chart.js
- controls.js        # Manages user input and event handling
- styles.css         # Provides the visual layout and design
- security.js        # Implements security features like CSP and secure localStorage
- README.md          # Documentation and project overview
```

### Data Flow
1. On page load, the application initializes the Content Security Policy, sets up controls, and renders an initial chart with default soccer statistics.
2. When users select a sport or click the refresh button, the `generateData()` function is called to fetch new statistics for the selected sport.
3. The `drawChart()` or `updateCanvas()` function updates the chart with the new data, while `updateDetailedStats()` updates the textual stats display.

### Responsiveness
The application is fully responsive, making it accessible on desktop, tablet, and mobile devices. The canvas adjusts dynamically to ensure a consistent user experience on various screen sizes.

### Security Measures
- **Content Security Policy (CSP)**: Restricts the sources of scripts, styles, and other resources to prevent unauthorized code execution.
- **Secure Local Storage Interface**: Ensures safe storage and retrieval of data using `secureLocalStorage` methods to mitigate risks like data corruption or unauthorized access.

---

## Safety Statement
This project is built with security and user safety in mind. By enforcing a strict Content Security Policy and using safe data-handling practices, we ensure that the application remains secure while providing a seamless user experience. The project does not collect or store any personal user data, ensuring privacy and compliance with best practices.

---

## Getting Started

Follow these steps to run the application locally:

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project folder:
   ```bash
   cd sports-stats-visualizer
   ```

3. Open `index.html` in any modern web browser:
   ```
   Open the file directly or serve it using a lightweight static server.
   ```

4. Explore the interactive features by selecting a sport, refreshing statistics, and analyzing the bar charts and detailed stats.

---

## Future Enhancements
- Add more sports and expand the range of statistics.
- Include more visualization options such as line charts and pie charts.
- Add the ability to save and share generated statistics.
- Introduce player performance comparisons and team performance trackers.

---

Happy Visualizing! 🎯