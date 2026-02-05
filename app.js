// ==========================================
// WebCraft SaaS - Main Application
// ==========================================

class WebCraftApp {
    constructor() {
        this.currentView = 'landing';
        this.projects = this.loadProjects();
        this.currentProject = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSavedState();
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('startBtn')?.addEventListener('click', () => this.showDashboard());
        document.getElementById('heroStartBtn')?.addEventListener('click', () => this.showDashboard());
        document.getElementById('ctaStartBtn')?.addEventListener('click', () => this.showDashboard());
        document.getElementById('loginBtn')?.addEventListener('click', () => this.showDashboard());
        
        // Dashboard buttons
        document.getElementById('newProjectBtn')?.addEventListener('click', () => this.createNewProject());
        
        // Editor buttons
        document.getElementById('backToDashboard')?.addEventListener('click', () => this.showDashboard());
        document.getElementById('saveBtn')?.addEventListener('click', () => this.saveProject());
        document.getElementById('exportBtn')?.addEventListener('click', () => this.exportProject());
        
        // Preview mode buttons
        document.getElementById('previewDesktopBtn')?.addEventListener('click', () => this.setPreviewMode('desktop'));
        document.getElementById('previewTabletBtn')?.addEventListener('click', () => this.setPreviewMode('tablet'));
        document.getElementById('previewMobileBtn')?.addEventListener('click', () => this.setPreviewMode('mobile'));

        // Watch demo button
        document.getElementById('watchDemoBtn')?.addEventListener('click', () => {
            alert('Demo video coming soon! 🎥');
        });
    }

    loadProjects() {
        const saved = localStorage.getItem('webcraft_projects');
        return saved ? JSON.parse(saved) : [];
    }

    saveProjects() {
        localStorage.setItem('webcraft_projects', JSON.stringify(this.projects));
    }

    loadSavedState() {
        const savedView = localStorage.getItem('webcraft_current_view');
        if (savedView === 'dashboard') {
            this.showDashboard();
        }
    }

    showView(viewName) {
        // Hide all views
        document.getElementById('landingView').style.display = 'none';
        document.getElementById('dashboardView').style.display = 'none';
        document.getElementById('editorView').style.display = 'none';

        // Show selected view
        if (viewName === 'landing') {
            document.getElementById('landingView').style.display = 'block';
            this.currentView = 'landing';
        } else if (viewName === 'dashboard') {
            document.getElementById('dashboardView').style.display = 'block';
            this.currentView = 'dashboard';
            this.renderProjects();
        } else if (viewName === 'editor') {
            document.getElementById('editorView').style.display = 'block';
            this.currentView = 'editor';
        }

        localStorage.setItem('webcraft_current_view', viewName);
    }

    showDashboard() {
        this.showView('dashboard');
    }

    showEditor() {
        this.showView('editor');
    }

    createNewProject() {
        const project = {
            id: Date.now(),
            name: 'Proyecto Sin Título',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            components: []
        };

        this.projects.push(project);
        this.saveProjects();
        this.openProject(project);
    }

    openProject(project) {
        this.currentProject = project;
        this.showEditor();
        
        // Set project name
        document.getElementById('projectName').value = project.name;
        
        // Load project components if editor exists
        if (window.editorInstance) {
            window.editorInstance.loadProject(project);
        }
    }

    saveProject() {
        if (!this.currentProject) return;

        // Update project name
        this.currentProject.name = document.getElementById('projectName').value || 'Proyecto Sin Título';
        this.currentProject.updatedAt = new Date().toISOString();

        // Save components from editor
        if (window.editorInstance) {
            this.currentProject.components = window.editorInstance.getComponents();
        }

        // Update in projects array
        const index = this.projects.findIndex(p => p.id === this.currentProject.id);
        if (index !== -1) {
            this.projects[index] = this.currentProject;
        }

        this.saveProjects();
        this.showNotification('Proyecto guardado exitosamente', 'success');
    }

    exportProject() {
        if (window.exportInstance) {
            window.exportInstance.exportProject(this.currentProject);
        }
    }

    deleteProject(projectId) {
        if (!confirm('¿Estás seguro de que deseas eliminar este proyecto?')) {
            return;
        }

        this.projects = this.projects.filter(p => p.id !== projectId);
        this.saveProjects();
        this.renderProjects();
        this.showNotification('Proyecto eliminado', 'success');
    }

    renderProjects() {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;

        if (this.projects.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem;">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" style="color: var(--gray-300); margin-bottom: 1rem;">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="9" x2="15" y2="9"></line>
                        <line x1="9" y1="15" x2="15" y2="15"></line>
                    </svg>
                    <p style="color: var(--gray-500); font-size: 1.125rem;">No tienes proyectos todavía</p>
                    <p style="color: var(--gray-400); margin-top: 0.5rem;">Crea tu primer proyecto para comenzar</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = this.projects.map(project => {
            const date = new Date(project.updatedAt);
            const formattedDate = date.toLocaleDateString('es-ES', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });

            return `
                <div class="project-card" data-project-id="${project.id}">
                    <div class="project-thumbnail">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="9" y1="9" x2="15" y2="9"></line>
                            <line x1="9" y1="15" x2="15" y2="15"></line>
                        </svg>
                    </div>
                    <div class="project-info">
                        <div class="project-name">${project.name}</div>
                        <div class="project-meta">Actualizado ${formattedDate}</div>
                    </div>
                </div>
            `;
        }).join('');

        // Add click handlers
        grid.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectId = parseInt(card.dataset.projectId);
                const project = this.projects.find(p => p.id === projectId);
                if (project) {
                    this.openProject(project);
                }
            });
        });
    }

    setPreviewMode(mode) {
        const canvas = document.getElementById('canvas');
        const buttons = [
            document.getElementById('previewDesktopBtn'),
            document.getElementById('previewTabletBtn'),
            document.getElementById('previewMobileBtn')
        ];

        // Remove all mode classes
        canvas.classList.remove('desktop-view', 'tablet-view', 'mobile-view');
        buttons.forEach(btn => btn?.classList.remove('active'));

        // Add appropriate class and active state
        if (mode === 'desktop') {
            canvas.classList.add('desktop-view');
            document.getElementById('previewDesktopBtn')?.classList.add('active');
        } else if (mode === 'tablet') {
            canvas.classList.add('tablet-view');
            document.getElementById('previewTabletBtn')?.classList.add('active');
        } else if (mode === 'mobile') {
            canvas.classList.add('mobile-view');
            document.getElementById('previewMobileBtn')?.classList.add('active');
        }
    }

    showNotification(message, type = 'info') {
        // Simple notification system
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success)' : 'var(--primary)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.appInstance = new WebCraftApp();
});

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
