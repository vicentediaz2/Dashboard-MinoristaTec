/**
 * ========================================================
 * BUSINESS DATA VARIABLES
 * ========================================================
 * Edit these variables to update the dashboard's data.
 * No need to modify the HTML or the charting logic below.
 */

const dashboardData = {
    // Key Performance Indicators (KPIs)
    kpi: {
        totalRevenue: 1205217840, // e.g. Dollars
        activeUsers: 3472,
        conversionRate: 8735,
    },

    // Monthly Sales Data (Line Chart)
    salesData: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        values: [12029410, 12027490, 18317260, 14191060, 16527780, 20968030, 12843360, 19435060, 8007750, 20296850, 10299380, 106877090]
    },

    // Traffic Sources (Doughnut Chart)
    trafficSources: {
        labels: ['Veronica', 'Margarita', 'Bill', 'Gonzalo', 'Javiera'],
        values: [1523, 1443, 449, 1362, 474],
        colors: ['#8b5cf6', '#06b6d4', '#8b5cf6', '#f43f5e', '#f59e0b'], // Violet, Cyan, Rose, Amber, Emerald
        info: ['Santiago', 'Concepcion', 'Santiago', 'Talcahuano', 'Temuco'] // Información adicional para cada uno
    },

    // Products Data
    productKpi: {
        topCategory: 'Pendrive',
        topSupplier: 'samsung'
    },
    topProducts: {
        labels: ['LCD 32 PULGADAS', 'LSC 40 PULGADAS', 'LED 32 PULGADAS', 'LED 40 PULGADAS', 'CAMARA 16 MP'],
        values: [1212, 1205, 1164, 1138, 658]
    },
    bottomProducts: {
        labels: ['CAM-VIDEO HD 24X', 'CAM-VIDEO HD 48X', 'DISCO DURO 320GB', 'PENDRIVE 64GB', 'DISCO DURO 2TB'],
        values: [149, 200, 264, 332, 380]
    },

    // Geography Data
    geographyKpi: {
        topRegion: 'Viña del mar (+53,333%)',
        topSucursal: 'Temuco centro - $29417950'
    },
    citySales: {
        labels: ['Santiago', 'Concepcion', 'Talcahuano', 'Viña del Mar', 'Temuco'],
        values: [460042570, 279809710, 279708640, 118764550, 66892370]
    },
    regionSales: {
        labels: ['Region Bio Bio', 'Region Metropolitana', 'Region Valparaiso', 'Region Araucania'],
        values: [559518350, 460042570, 118764550, 66892370]
    }
};

/**
 * ========================================================
 * DASHBOARD LOGIC (DO NOT EDIT UNLESS CHANGING FUNCTIONALITY)
 * ========================================================
 */

// Helper to format currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
};

// Helper to format numbers
const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
};

// Helper to format large axis numbers (M for Millions, k for thousands)
const formatAxisValue = (value) => {
    if (value >= 1000000) return '$' + (value / 1000000).toFixed(1) + 'M';
    if (value >= 1000) return '$' + (value / 1000).toFixed(0) + 'k';
    return '$' + value;
};

// 1. Populate KPIs
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('total-revenue-value').textContent = formatCurrency(dashboardData.kpi.totalRevenue);
    document.getElementById('active-users-value').textContent = formatNumber(dashboardData.kpi.activeUsers);
    document.getElementById('total-amount-value').textContent = formatNumber(dashboardData.kpi.conversionRate);

    // Geography KPIs
    document.getElementById('top-region-value').textContent = dashboardData.geographyKpi.topRegion;
    document.getElementById('top-sucursal-value').textContent = dashboardData.geographyKpi.topSucursal;

    // Product KPIs
    document.getElementById('top-category-value').textContent = dashboardData.productKpi.topCategory;
    document.getElementById('top-supplier-value').textContent = dashboardData.productKpi.topSupplier;

    // 2. Initialize Charts
    initCharts();
});

function initCharts() {
    // Chart.js Global Defaults for Light Theme
    Chart.defaults.color = '#475569';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // --- Line Chart (Monthly Sales) ---
    const ctxSales = document.getElementById('salesChart').getContext('2d');

    // Create gradient for line chart
    const gradientSales = ctxSales.createLinearGradient(0, 0, 0, 400);
    gradientSales.addColorStop(0, 'rgba(139, 92, 246, 0.5)'); // Violet
    gradientSales.addColorStop(1, 'rgba(139, 92, 246, 0.0)');

    new Chart(ctxSales, {
        type: 'line',
        data: {
            labels: dashboardData.salesData.labels,
            datasets: [{
                label: 'Ingresos Mensuales ($)',
                data: dashboardData.salesData.values,
                borderColor: '#8b5cf6', // Violet 500
                backgroundColor: gradientSales,
                borderWidth: 3,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#8b5cf6',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.1  // Smooth curves
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // Hide legend for cleaner look
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    padding: 12,
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function (context) {
                            return formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        callback: function (value) {
                            return formatAxisValue(value);
                        }
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });

    // --- Doughnut Chart (Traffic Sources) ---
    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');

    new Chart(ctxTraffic, {
        type: 'doughnut',
        data: {
            labels: dashboardData.trafficSources.labels,
            datasets: [{
                data: dashboardData.trafficSources.values,
                backgroundColor: dashboardData.trafficSources.colors || [
                    '#8b5cf6', // Violet
                    '#06b6d4', // Cyan
                    '#f43f5e', // Rose
                    '#f59e0b', // Amber
                    '#10b981'  // Emerald
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%', // Make it a thin ring
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        color: '#475569'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    padding: 12,
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function (context) {
                            let label = ` ${context.label}: ${context.raw}`; // Valor

                            // Mostrar la información extra si existe
                            let infoArray = dashboardData.trafficSources.info;
                            if (infoArray && infoArray[context.dataIndex]) {
                                return [label, ` Info: ${infoArray[context.dataIndex]}`];
                            }
                            return label;
                        }
                    }
                }
            }
        }
    });

    // --- Bar Chart (City Sales) ---
    const ctxCity = document.getElementById('cityChart').getContext('2d');
    new Chart(ctxCity, {
        type: 'bar',
        data: {
            labels: dashboardData.citySales.labels,
            datasets: [{
                label: 'Ventas por Ciudad ($)',
                data: dashboardData.citySales.values,
                backgroundColor: '#06b6d4', // Cyan
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    padding: 12,
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function (context) {
                            return formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: {
                        callback: function (value) {
                            return formatAxisValue(value);
                        }
                    }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // --- Pie Chart (Region Sales) ---
    const ctxRegion = document.getElementById('regionChart').getContext('2d');
    new Chart(ctxRegion, {
        type: 'pie',
        data: {
            labels: dashboardData.regionSales.labels,
            datasets: [{
                data: dashboardData.regionSales.values,
                backgroundColor: [
                    '#8b5cf6', // Violet
                    '#f43f5e', // Rose
                    '#06b6d4', // Cyan
                    '#10b981'  // Emerald
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        color: '#475569'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    padding: 12,
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function (context) {
                            return ` ${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            }
        }
    });

    // --- Horizontal Bar Chart (Top Products) ---
    const ctxTopProducts = document.getElementById('topProductsChart').getContext('2d');
    new Chart(ctxTopProducts, {
        type: 'bar',
        data: {
            labels: dashboardData.topProducts.labels,
            datasets: [{
                label: 'Unidades Vendidas',
                data: dashboardData.topProducts.values,
                backgroundColor: '#10b981', // Emerald
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y', // Make it horizontal
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    padding: 12,
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' }
                },
                y: {
                    grid: { display: false }
                }
            }
        }
    });

    // --- Horizontal Bar Chart (Bottom Products) ---
    const ctxBottomProducts = document.getElementById('bottomProductsChart').getContext('2d');
    new Chart(ctxBottomProducts, {
        type: 'bar',
        data: {
            labels: dashboardData.bottomProducts.labels,
            datasets: [{
                label: 'Unidades Vendidas',
                data: dashboardData.bottomProducts.values,
                backgroundColor: '#f43f5e', // Rose
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y', // Make it horizontal
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    titleColor: '#0f172a',
                    bodyColor: '#0f172a',
                    padding: 12,
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' }
                },
                y: {
                    grid: { display: false }
                }
            }
        }
    });
}

// 3. Navbar Tab Switching Logic
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a[data-target]');
    const sections = document.querySelectorAll('.dashboard-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all nav items
            document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));

            // Add active class to the clicked one
            e.target.parentElement.classList.add('active');

            // Hide all sections
            sections.forEach(sec => sec.style.display = 'none');

            // Show target section
            const targetId = e.target.getAttribute('data-target');
            if (targetId) {
                document.getElementById(targetId).style.display = 'block';
            }
        });
    });
});
