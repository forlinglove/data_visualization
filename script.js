// Sample data creation using pandas-js
function createSampleData() {
    // Sales data by product
    const salesData = {
        'Product': ['Laptops', 'Phones', 'Tablets', 'Monitors', 'Keyboards'],
        'Sales': [150, 200, 80, 60, 45],
        'Revenue': [75000, 60000, 24000, 18000, 4500]
    };

    // Monthly trend data
    const monthlyData = {
        'Month': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        'Users': [100, 120, 150, 180, 220, 250],
        'Revenue': [5000, 6000, 7500, 9000, 11000, 12500]
    };

    // Category distribution
    const categoryData = {
        'Category': ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'],
        'Percentage': [40, 25, 15, 12, 8]
    };

    // Correlation data
    const correlationData = {
        'Hours_Studied': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        'Test_Score': [50, 55, 65, 70, 75, 80, 85, 88, 92, 95]
    };

    return { salesData, monthlyData, categoryData, correlationData };
}

// Create bar chart
function createBarChart(data) {
    const ctx = document.getElementById('barChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.salesData.Product,
            datasets: [{
                label: 'Sales Quantity',
                data: data.salesData.Sales,
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }, {
                label: 'Revenue (in $1000)',
                data: data.salesData.Revenue.map(val => val / 1000),
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Product Sales and Revenue'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Create line chart
function createLineChart(data) {
    const ctx = document.getElementById('lineChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.monthlyData.Month,
            datasets: [{
                label: 'Active Users',
                data: data.monthlyData.Users,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.1)',
                tension: 0.1,
                fill: true
            }, {
                label: 'Revenue (in $1000)',
                data: data.monthlyData.Revenue.map(val => val / 1000),
                borderColor: 'rgba(153, 102, 255, 1)',
                backgroundColor: 'rgba(153, 102, 255, 0.1)',
                tension: 0.1,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Monthly User and Revenue Trends'
                }
            }
        }
    });
}

// Create pie chart
function createPieChart(data) {
    const ctx = document.getElementById('pieChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: data.categoryData.Category,
            datasets: [{
                data: data.categoryData.Percentage,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Product Category Distribution'
                },
                legend: {
                    position: 'right'
                }
            }
        }
    });
}

// Create scatter plot
function createScatterPlot(data) {
    const ctx = document.getElementById('scatterChart').getContext('2d');
    
    const scatterData = data.correlationData.Hours_Studied.map((hours, index) => ({
        x: hours,
        y: data.correlationData.Test_Score[index]
    }));

    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Hours Studied vs Test Score',
                data: scatterData,
                backgroundColor: 'rgba(255, 159, 64, 0.7)',
                borderColor: 'rgba(255, 159, 64, 1)',
                pointRadius: 8,
                pointHoverRadius: 10
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Correlation: Study Hours vs Test Scores'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Hours Studied'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Test Score'
                    }
                }
            }
        }
    });
}

// Demonstrate pandas-js functionality
function demonstratePandas(data) {
    console.log("=== Pandas-js Demonstration ===");
    
    // Create DataFrame from sales data
    const df = new pandas.DataFrame(data.salesData);
    console.log("Sales DataFrame:");
    console.log(df.toString());
    
    // Basic statistics
    console.log("\nBasic Statistics:");
    console.log("Total Sales:", df.get('Sales').sum());
    console.log("Average Revenue:", df.get('Revenue').mean());
    console.log("Max Sales Product:", df.get('Product').iloc(df.get('Sales').argmax()));
    
    // Filtering example
    const highSales = df.where(df.get('Sales').gt(100));
    console.log("\nProducts with Sales > 100:");
    console.log(highSales.toString());
}

// Initialize all charts
function initializeVisualizations() {
    const sampleData = createSampleData();
    
    createBarChart(sampleData);
    createLineChart(sampleData);
    createPieChart(sampleData);
    createScatterPlot(sampleData);
    
    demonstratePandas(sampleData);
}

// Start the application when page loads
document.addEventListener('DOMContentLoaded', initializeVisualizations);