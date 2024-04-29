import { DataProcessor } from './dataProcessor.js';
import { ChartRenderer } from './chartRenderer.js';

// Initialize components
const dataProcessor = new DataProcessor();
const chartRenderer = new ChartRenderer('myChart');

// Load sample data on startup
document.addEventListener('DOMContentLoaded', async () => {
    // Create sample data
    const sampleData = dataProcessor.createSampleData();
    
    // Display sample data
    document.getElementById('sampleData').textContent = 
        JSON.stringify(sampleData.to_json(), null, 2);
    
    // Show initial statistics
    showStatistics();
});

// Chart creation functions
window.createLineChart = function() {
    const data = dataProcessor.data;
    chartRenderer.createLineChart(data, 'Month', ['Sales', 'Expenses', 'Profit']);
    updateDataInfo('Line Chart showing Sales, Expenses, and Profit over time');
};

window.createBarChart = function() {
    const data = dataProcessor.data;
    chartRenderer.createBarChart(data, 'Month', 'Sales');
    updateDataInfo('Bar Chart showing Monthly Sales data');
};

window.createPieChart = function() {
    const data = dataProcessor.data;
    chartRenderer.createPieChart(data, 'Month', 'Sales');
    updateDataInfo('Pie Chart showing Sales distribution by Month');
};

window.showStatistics = function() {
    const stats = dataProcessor.getStatistics();
    if (stats) {
        updateDataInfo(`
            Data Statistics:
            - Columns: ${stats.columns.join(', ')}
            - Shape: ${JSON.stringify(stats.shape)}
            - Summary: ${JSON.stringify(stats.describe, null, 2)}
        `);
    }
};

// Helper function to update data info display
function updateDataInfo(info) {
    document.getElementById('dataInfo').textContent = info;
}

// Example of loading CSV data
window.loadCSVData = async function(csvString) {
    try {
        await dataProcessor.loadFromCSV(csvString);
        showStatistics();
        alert('CSV data loaded successfully!');
    } catch (error) {
        alert('Error loading CSV data: ' + error.message);
    }
};