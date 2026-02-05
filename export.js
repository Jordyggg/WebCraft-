// ==========================================
// WebCraft SaaS - Export Functionality
// ==========================================

class ExportManager {
    constructor() {
        this.init();
    }

    init() {
        // Export manager is ready
    }

    exportProject(project) {
        if (!project) {
            alert('No hay proyecto para exportar');
            return;
        }

        const format = this.showExportDialog();
        
        if (format === 'html') {
            this.exportHTML(project);
        } else if (format === 'zip') {
            this.exportZIP(project);
        }
    }

    showExportDialog() {
        const choice = confirm('¿Exportar como HTML único?\n\nOK = HTML único\nCancelar = Proyecto completo (HTML + CSS)');
        return choice ? 'html' : 'zip';
    }

    exportHTML(project) {
        const html = this.generateHTML(project);
        this.downloadFile(`${project.name}.html`, html, 'text/html');
    }

    exportZIP(project) {
        // For simplicity, we'll export separate files and let the user download them
        const html = this.generateHTML(project, false);
        const css = this.generateCSS();
        
        // Download HTML
        this.downloadFile(`${project.name}.html`, html, 'text/html');
        
        // Notify user about CSS
        setTimeout(() => {
            if (confirm('¿Descargar también el archivo CSS?')) {
                this.downloadFile('styles.css', css, 'text/css');
            }
        }, 500);
    }

    generateHTML(project, includeCSS = true) {
        const canvas = document.getElementById('canvas');
        const canvasHTML = canvas ? canvas.innerHTML : '';
        
        // Remove editor-specific elements
        const temp = document.createElement('div');
        temp.innerHTML = canvasHTML;
        
        // Remove component controls
        temp.querySelectorAll('.component-controls').forEach(control => control.remove());
        temp.querySelectorAll('.canvas-placeholder').forEach(placeholder => placeholder.remove());
        
        // Remove canvas-component class and data attributes
        temp.querySelectorAll('.canvas-component').forEach(component => {
            component.classList.remove('canvas-component', 'selected');
            delete component.dataset.component;
            component.style.border = '';
            component.style.cursor = '';
        });

        const cleanHTML = temp.innerHTML;

        if (includeCSS) {
            return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.name}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
${this.generateCSS()}
    </style>
</head>
<body>
${cleanHTML}
</body>
</html>`;
        } else {
            return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.name}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
${cleanHTML}
</body>
</html>`;
        }
    }

    generateCSS() {
        return `/* Reset & Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: #667eea;
    --secondary: #764ba2;
    --gray-50: #f9fafb;
    --gray-100: #f3f4f6;
    --gray-200: #e5e7eb;
    --gray-300: #d1d5db;
    --gray-400: #9ca3af;
    --gray-500: #6b7280;
    --gray-600: #4b5563;
    --gray-700: #374151;
    --gray-800: #1f2937;
    --gray-900: #111827;
    --white: #ffffff;
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    color: var(--gray-800);
    background: var(--white);
}

/* Header */
.wc-header {
    background: var(--white);
    padding: 1rem 2rem;
    box-shadow: var(--shadow-sm);
}

.wc-header-nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.wc-nav-brand {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--gray-900);
}

.wc-nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
}

.wc-nav-links a {
    color: var(--gray-600);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
}

.wc-nav-links a:hover {
    color: var(--primary);
}

/* Hero */
.wc-hero {
    padding: 4rem 2rem;
    text-align: center;
    background: linear-gradient(135deg, var(--gray-50), var(--white));
}

.wc-hero-title {
    font-size: 3rem;
    font-weight: 800;
    color: var(--gray-900);
    margin-bottom: 1rem;
}

.wc-hero-subtitle {
    font-size: 1.25rem;
    color: var(--gray-600);
    margin-bottom: 2rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.wc-hero-cta {
    display: inline-block;
    padding: 1rem 2rem;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: var(--white);
    text-decoration: none;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.2s;
}

.wc-hero-cta:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}

/* Cards */
.wc-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    padding: 2rem;
}

.wc-card {
    background: var(--white);
    border-radius: 12px;
    padding: 2rem;
    box-shadow: var(--shadow);
    transition: all 0.3s;
}

.wc-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
}

.wc-card-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 1rem;
}

.wc-card-content {
    color: var(--gray-600);
    line-height: 1.6;
}

/* Forms */
.wc-form {
    background: var(--white);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: var(--shadow);
    max-width: 500px;
    margin: 2rem auto;
}

.wc-form-group {
    margin-bottom: 1.5rem;
}

.wc-form-label {
    display: block;
    font-weight: 600;
    color: var(--gray-700);
    margin-bottom: 0.5rem;
}

.wc-form-input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid var(--gray-300);
    border-radius: 6px;
    font-size: 1rem;
    transition: all 0.2s;
}

.wc-form-input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.wc-form-button {
    width: 100%;
    padding: 0.875rem;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: var(--white);
    border: none;
    border-radius: 6px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.2s;
}

.wc-form-button:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-lg);
}

/* Footer */
.wc-footer {
    background: var(--gray-900);
    color: var(--gray-400);
    padding: 3rem 2rem 1rem;
}

.wc-footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
}

.wc-footer-column h4 {
    color: var(--white);
    font-weight: 600;
    margin-bottom: 1rem;
}

.wc-footer-link {
    display: block;
    color: var(--gray-400);
    text-decoration: none;
    margin-bottom: 0.5rem;
    transition: color 0.2s;
}

.wc-footer-link:hover {
    color: var(--white);
}

.wc-footer-bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid var(--gray-800);
    color: var(--gray-500);
}

/* Typography */
.wc-heading-1 {
    font-size: 3rem;
    font-weight: 800;
    color: var(--gray-900);
    margin-bottom: 1rem;
}

.wc-heading-2 {
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 1rem;
}

.wc-paragraph {
    font-size: 1rem;
    color: var(--gray-600);
    line-height: 1.6;
    margin-bottom: 1rem;
}

/* Buttons */
.wc-button-primary {
    display: inline-block;
    padding: 0.875rem 2rem;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: var(--white);
    text-decoration: none;
    border-radius: 8px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
}

.wc-button-primary:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}

.wc-button-secondary {
    display: inline-block;
    padding: 0.875rem 2rem;
    background: var(--gray-100);
    color: var(--gray-700);
    text-decoration: none;
    border-radius: 8px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
}

.wc-button-secondary:hover {
    background: var(--gray-200);
}

/* Responsive */
@media (max-width: 768px) {
    .wc-hero-title {
        font-size: 2rem;
    }
    
    .wc-cards-grid {
        grid-template-columns: 1fr;
    }
    
    .wc-nav-links {
        flex-direction: column;
        gap: 1rem;
    }
}`;
    }

    downloadFile(filename, content, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
}

// Initialize export manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.exportInstance = new ExportManager();
});
