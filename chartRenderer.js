import { Chart } from 'chart.js/auto';

export class ChartRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.chart = null;
    }

    // Create line chart
    createLineChart(data, xColumn, yColumns) {
        if (this.chart) {
            this.chart.destroy();
        }

        const datasets = yColumns.map((column, index) => ({
            label: column,
            data: data[column].values,
            borderColor: this.getColor(index),
            backgroundColor: this.getColor(index, 0.1),
            tension: 0.1
        }));

        this.chart = new Chart(this.canvas, {
            type: 'line',
            data: {
                labels: data[xColumn].values,
                datasets: datasets
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Line Chart - Sales Data'
                    }
                }
            }
        });
    }

    // Create bar chart
    createBarChart(data, xColumn, yColumn) {
        if (this.chart) {
            this.chart.destroy();
        }

        this.chart = new Chart(this.canvas, {
            type: 'bar',
            data: {
                labels: data[xColumn].values,
                datasets: [{
                    label: yColumn,
                    data: data[yColumn].values,
                    backgroundColor: this.getColor(0, 0.6),
                    borderColor: this.getColor(0),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Bar Chart - Monthly Data'
                    }
                }
            }
        });
    }

    // Create pie chart
    createPieChart(data, labelColumn, valueColumn) {
        if (this.chart) {
            this.chart.destroy();
        }

        const colors = data[labelColumn].values.map((_, index) => 
            this.getColor(index, 0.7)
        );

        this.chart = new Chart(this.canvas, {
            type: 'pie',
            data: {
                labels: data[labelColumn].values,
                datasets: [{
                    data: data[valueColumn].values,
                    backgroundColor: colors,
                    borderColor: colors.map(color => color.replace('0.7', '1')),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Pie Chart - Distribution'
                    }
                }
            }
        });
    }

    // Helper function to generate colors
    getColor(index, alpha = 1) {
        const colors = [
            `rgba(255, 99, 132, ${alpha})`,
            `rgba(54, 162, 235, ${alpha})`,
            `rgba(255, 206, 86, ${alpha})`,
            `rgba(75, 192, 192, ${alpha})`,
            `rgba(153, 102, 255, ${alpha})`,
            `rgba(255, 159, 64, ${alpha})`
        ];
        return colors[index % colors.length];
    }

    // Destroy chart
    destroy() {
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
    }
}