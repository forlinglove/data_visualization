import pandas from 'pandas-js';

export class DataProcessor {
    constructor() {
        this.data = null;
    }

    // Create sample data
    createSampleData() {
        const data = {
            'Month': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            'Sales': [120, 150, 180, 90, 210, 160],
            'Expenses': [80, 100, 120, 70, 130, 110],
            'Profit': [40, 50, 60, 20, 80, 50]
        };
        this.data = new pandas.DataFrame(data);
        return this.data;
    }

    // Load data from CSV string
    async loadFromCSV(csvString) {
        // Simple CSV parser for demo
        const lines = csvString.trim().split('\n');
        const headers = lines[0].split(',');
        
        const data = {};
        headers.forEach(header => {
            data[header.trim()] = [];
        });

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',');
            headers.forEach((header, index) => {
                data[header.trim()].push(values[index] ? values[index].trim() : '');
            });
        }

        this.data = new pandas.DataFrame(data);
        return this.data;
    }

    // Get basic statistics
    getStatistics() {
        if (!this.data) return null;
        
        return {
            columns: this.data.columns,
            shape: this.data.shape,
            describe: this.data.describe()
        };
    }

    // Filter data
    filterData(column, value) {
        if (!this.data) return null;
        return this.data.query(`${column} == "${value}"`);
    }
}