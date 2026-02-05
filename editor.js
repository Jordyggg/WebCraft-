// ==========================================
// WebCraft SaaS - Visual Editor
// ==========================================

class VisualEditor {
    constructor() {
        this.canvas = null;
        this.selectedComponent = null;
        this.components = [];
        this.init();
    }

    init() {
        this.canvas = document.getElementById('canvas');
        this.renderComponentsList();
        this.setupDragAndDrop();
        this.setupComponentControls();
        this.setupCategoryFilters();
    }

    renderComponentsList() {
        const list = document.getElementById('componentsList');
        if (!list) return;

        list.innerHTML = COMPONENT_LIBRARY.map(component => `
            <div class="component-item" draggable="true" data-component-id="${component.id}">
                <div class="component-name">${component.name}</div>
                <div class="component-desc">${component.description}</div>
            </div>
        `).join('');
    }

    setupCategoryFilters() {
        document.querySelectorAll('.category').forEach(category => {
            category.addEventListener('click', (e) => {
                // Update active state
                document.querySelectorAll('.category').forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');

                // Filter components
                const selectedCategory = e.target.dataset.category;
                this.filterComponents(selectedCategory);
            });
        });
    }

    filterComponents(category) {
        const list = document.getElementById('componentsList');
        if (!list) return;

        const filtered = category === 'all' 
            ? COMPONENT_LIBRARY 
            : COMPONENT_LIBRARY.filter(c => c.category === category);

        list.innerHTML = filtered.map(component => `
            <div class="component-item" draggable="true" data-component-id="${component.id}">
                <div class="component-name">${component.name}</div>
                <div class="component-desc">${component.description}</div>
            </div>
        `).join('');
    }

    setupDragAndDrop() {
        // Drag from sidebar
        document.addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('component-item')) {
                e.dataTransfer.setData('componentId', e.target.dataset.componentId);
                e.dataTransfer.effectAllowed = 'copy';
            }
        });

        // Drop on canvas
        if (this.canvas) {
            this.canvas.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'copy';
            });

            this.canvas.addEventListener('drop', (e) => {
                e.preventDefault();
                const componentId = e.dataTransfer.getData('componentId');
                this.addComponent(componentId);
            });
        }
    }

    addComponent(componentId) {
        const component = COMPONENT_LIBRARY.find(c => c.id === componentId);
        if (!component) return;

        // Remove placeholder if exists
        const placeholder = this.canvas.querySelector('.canvas-placeholder');
        if (placeholder) {
            placeholder.remove();
        }

        // Create temporary container to parse HTML
        const temp = document.createElement('div');
        temp.innerHTML = component.html.trim();
        const element = temp.firstChild;

        // Add to canvas
        this.canvas.appendChild(element);

        // Setup controls for this component
        this.setupComponentControlsForElement(element);

        // Add to components array
        this.components.push({
            id: Date.now(),
            type: componentId,
            element: element
        });
    }

    setupComponentControls() {
        // This will be called for all existing components
        this.canvas.querySelectorAll('.canvas-component').forEach(component => {
            this.setupComponentControlsForElement(component);
        });
    }

    setupComponentControlsForElement(element) {
        // Select component on click
        element.addEventListener('click', (e) => {
            if (!e.target.classList.contains('control-btn')) {
                this.selectComponent(element);
            }
        });

        // Setup control buttons
        const editBtn = element.querySelector('.edit-btn');
        const duplicateBtn = element.querySelector('.duplicate-btn');
        const deleteBtn = element.querySelector('.delete-btn');

        if (editBtn) {
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.editComponent(element);
            });
        }

        if (duplicateBtn) {
            duplicateBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.duplicateComponent(element);
            });
        }

        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteComponent(element);
            });
        }
    }

    selectComponent(element) {
        // Remove previous selection
        this.canvas.querySelectorAll('.canvas-component').forEach(c => {
            c.classList.remove('selected');
        });

        // Select new component
        element.classList.add('selected');
        this.selectedComponent = element;

        // Show properties
        this.showProperties(element);
    }

    showProperties(element) {
        const propertiesContent = document.getElementById('propertiesContent');
        if (!propertiesContent) return;

        const componentType = element.dataset.component;
        
        propertiesContent.innerHTML = `
            <div class="property-section">
                <h4 style="margin-bottom: 1rem; color: var(--gray-700);">Propiedades del Componente</h4>
                <div class="property-item" style="margin-bottom: 1rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--gray-700);">Tipo</label>
                    <input type="text" value="${componentType}" disabled style="width: 100%; padding: 0.5rem; border: 1px solid var(--gray-300); border-radius: 6px; background: var(--gray-50);">
                </div>
                <div class="property-item" style="margin-bottom: 1rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--gray-700);">Padding</label>
                    <input type="range" min="0" max="100" value="16" class="padding-slider" style="width: 100%;">
                    <span class="padding-value" style="font-size: 0.875rem; color: var(--gray-500);">16px</span>
                </div>
                <div class="property-item" style="margin-bottom: 1rem;">
                    <label style="display: block; font-weight: 600; margin-bottom: 0.5rem; color: var(--gray-700);">Margin</label>
                    <input type="range" min="0" max="100" value="16" class="margin-slider" style="width: 100%;">
                    <span class="margin-value" style="font-size: 0.875rem; color: var(--gray-500);">16px</span>
                </div>
                <div class="property-item">
                    <button class="btn btn-secondary" style="width: 100%;" onclick="window.editorInstance.editComponent(window.editorInstance.selectedComponent)">
                        Editar Contenido
                    </button>
                </div>
            </div>
        `;

        // Setup property controls
        const paddingSlider = propertiesContent.querySelector('.padding-slider');
        const paddingValue = propertiesContent.querySelector('.padding-value');
        const marginSlider = propertiesContent.querySelector('.margin-slider');
        const marginValue = propertiesContent.querySelector('.margin-value');

        if (paddingSlider) {
            paddingSlider.addEventListener('input', (e) => {
                const value = e.target.value;
                paddingValue.textContent = `${value}px`;
                element.style.padding = `${value}px`;
            });
        }

        if (marginSlider) {
            marginSlider.addEventListener('input', (e) => {
                const value = e.target.value;
                marginValue.textContent = `${value}px`;
                element.style.margin = `${value}px`;
            });
        }
    }

    editComponent(element) {
        const currentText = element.textContent.trim();
        const componentType = element.dataset.component;
        
        const newText = prompt('Editar contenido:', currentText);
        if (newText !== null) {
            // Preserve controls
            const controls = element.querySelector('.component-controls');
            element.textContent = newText;
            if (controls) {
                element.insertBefore(controls, element.firstChild);
            }
        }
    }

    duplicateComponent(element) {
        const clone = element.cloneNode(true);
        element.parentNode.insertBefore(clone, element.nextSibling);
        this.setupComponentControlsForElement(clone);
    }

    deleteComponent(element) {
        element.remove();
        
        // Clear properties panel
        const propertiesContent = document.getElementById('propertiesContent');
        if (propertiesContent) {
            propertiesContent.innerHTML = `
                <div class="no-selection">
                    <p>Selecciona un elemento para editar sus propiedades</p>
                </div>
            `;
        }

        // Check if canvas is empty
        const components = this.canvas.querySelectorAll('.canvas-component');
        if (components.length === 0) {
            this.canvas.innerHTML = `
                <div class="canvas-placeholder">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="9" x2="15" y2="9"></line>
                        <line x1="9" y1="15" x2="15" y2="15"></line>
                    </svg>
                    <p>Arrastra componentes aquí para comenzar</p>
                </div>
            `;
        }
    }

    getComponents() {
        return Array.from(this.canvas.querySelectorAll('.canvas-component')).map(el => {
            return {
                type: el.dataset.component,
                html: el.outerHTML
            };
        });
    }

    loadProject(project) {
        // Clear canvas
        this.canvas.innerHTML = '';

        if (!project.components || project.components.length === 0) {
            this.canvas.innerHTML = `
                <div class="canvas-placeholder">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="9" x2="15" y2="9"></line>
                        <line x1="9" y1="15" x2="15" y2="15"></line>
                    </svg>
                    <p>Arrastra componentes aquí para comenzar</p>
                </div>
            `;
            return;
        }

        // Load components
        project.components.forEach(component => {
            const temp = document.createElement('div');
            temp.innerHTML = component.html;
            const element = temp.firstChild;
            this.canvas.appendChild(element);
            this.setupComponentControlsForElement(element);
        });
    }
}

// Initialize editor when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.editorInstance = new VisualEditor();
});
