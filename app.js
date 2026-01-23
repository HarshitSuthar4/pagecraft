let selectedSection = null;
let currentDevice = 'desktop';
let sectionCounter = 0;

// DOM Elements
const canvas = document.getElementById('canvas');
const canvasWrapper = document.getElementById('canvasWrapper');
const dynamicProperties = document.getElementById('dynamicProperties');
const exportModal = document.getElementById('exportModal');
const exportedCode = document.getElementById('exportedCode');

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeDragAndDrop();
    initializeButtons();
    initializeTemplates();
});

// DRAG AND DROP 
function initializeDragAndDrop() {
    const componentItems = document.querySelectorAll('.component-item');

    componentItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
    });

    canvas.addEventListener('dragover', handleDragOver);
    canvas.addEventListener('drop', handleDrop);
}

function handleDragStart(e) {
    e.dataTransfer.setData('component', e.currentTarget.dataset.component);
    e.dataTransfer.effectAllowed = 'copy';
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
}

function handleDrop(e) {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('component');

    if (componentType) {
        // Remove empty state
        const emptyCanvas = canvas.querySelector('.empty-canvas');
        if (emptyCanvas) {
            emptyCanvas.remove();
        }

        addComponent(componentType);
    }
}


//ADD COMPONENT
function addComponent(type) {
    sectionCounter++;
    const section = document.createElement('div');
    section.className = 'section';
    section.dataset.id = sectionCounter;

    // Add click event for selection
    section.addEventListener('click', (e) => {
        // Don't select if clicking on a control button
        if (!e.target.classList.contains('control-btn')) {
            selectSection(section);
        }
    });

    const controls = createControls(sectionCounter);

    switch (type) {
        case 'hero':
            section.classList.add('hero-section');
            section.innerHTML = controls + `
                <h1 class="hero-title" contenteditable="true">Build Amazing Landing Pages</h1>
                <p class="hero-subtitle" contenteditable="true">Create stunning landing pages without code. Drag, drop, and publish.</p>
                <button class="hero-cta">Get Started Free</button>
            `;
            break;

        case 'features':
            section.classList.add('features-section');
            section.innerHTML = controls + `
                <h2 class="section-heading" contenteditable="true">Powerful Features</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">🚀</div>
                        <h3 class="feature-title" contenteditable="true">Fast & Easy</h3>
                        <p class="feature-desc" contenteditable="true">Build professional pages in minutes, not hours.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🎨</div>
                        <h3 class="feature-title" contenteditable="true">Beautiful Design</h3>
                        <p class="feature-desc" contenteditable="true">Pre-designed templates that look amazing.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">📱</div>
                        <h3 class="feature-title" contenteditable="true">Fully Responsive</h3>
                        <p class="feature-desc" contenteditable="true">Looks perfect on all devices automatically.</p>
                    </div>
                </div>
            `;
            break;

        case 'cta':
            section.classList.add('cta-section');
            section.innerHTML = controls + `
                <h2 class="cta-title" contenteditable="true">Ready to Get Started?</h2>
                <p class="cta-text" contenteditable="true">Join thousands of users building amazing landing pages today.</p>
                <button class="cta-button">Start Building Now</button>
            `;
            break;

        case 'testimonials':
            section.innerHTML = controls + `
                <h2 class="section-heading" contenteditable="true">What Our Users Say</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <p class="feature-desc" contenteditable="true">"This tool saved me hours of work. Absolutely amazing!"</p>
                        <h4 class="feature-title" contenteditable="true" style="font-size: 16px; margin-top: 20px;">— Sarah J.</h4>
                    </div>
                    <div class="feature-card">
                        <p class="feature-desc" contenteditable="true">"The best landing page builder I've ever used. Highly recommend!"</p>
                        <h4 class="feature-title" contenteditable="true" style="font-size: 16px; margin-top: 20px;">— Mike R.</h4>
                    </div>
                    <div class="feature-card">
                        <p class="feature-desc" contenteditable="true">"Simple, powerful, and exactly what I needed for my business."</p>
                        <h4 class="feature-title" contenteditable="true" style="font-size: 16px; margin-top: 20px;">— Lisa K.</h4>
                    </div>
                </div>
            `;
            break;

        case 'pricing':
            section.innerHTML = controls + `
                <h2 class="section-heading" contenteditable="true">Simple Pricing</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <h3 class="feature-title" contenteditable="true">Starter</h3>
                        <div class="feature-icon">$9</div>
                        <p class="feature-desc" contenteditable="true">Perfect for individuals</p>
                    </div>
                    <div class="feature-card" style="transform: scale(1.05); border: 3px solid #667eea;">
                        <h3 class="feature-title" contenteditable="true">Pro</h3>
                        <div class="feature-icon">$29</div>
                        <p class="feature-desc" contenteditable="true">Best for professionals</p>
                    </div>
                    <div class="feature-card">
                        <h3 class="feature-title" contenteditable="true">Enterprise</h3>
                        <div class="feature-icon">$99</div>
                        <p class="feature-desc" contenteditable="true">For large teams</p>
                    </div>
                </div>
            `;
            break;

        case 'footer':
            section.style.background = '#1a1a1a';
            section.style.color = 'white';
            section.innerHTML = controls + `
                <div style="text-align: center;">
                    <h3 contenteditable="true" style="font-size: 24px; margin-bottom: 20px;">Your Company</h3>
                    <p contenteditable="true" style="color: #888;">© 2024 All rights reserved. Built with PageCraft.</p>
                </div>
            `;
            break;
    }

    canvas.appendChild(section);
}

// Create control buttons HTML
function createControls(id) {
    return `
        <div class="section-controls">
            <button class="control-btn" onclick="moveUp(${id})" title="Move Up">↑</button>
            <button class="control-btn" onclick="moveDown(${id})" title="Move Down">↓</button>
            <button class="control-btn" onclick="duplicateSection(${id})" title="Duplicate">📋</button>
            <button class="control-btn" onclick="deleteSection(${id})" title="Delete">🗑️</button>
        </div>
    `;
}

// SECTION  
function selectSection(section) {
    // Remove previous selection
    document.querySelectorAll('.section').forEach(s => s.classList.remove('selected'));

    // Add selection to clicked section
    section.classList.add('selected');
    selectedSection = section;

    // Show properties panel
    showProperties(section);
}

//PROPERTIES PANEL 
function showProperties(section) {
    dynamicProperties.innerHTML = `
        <div class="property-section">
            <h3 class="property-title">Section Settings</h3>
            
            <div class="property-field">
                <label class="property-label">Background Color</label>
                <div class="color-picker-group">
                    <div class="color-option" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)" onclick="changeBackground('linear-gradient(135deg, #667eea 0%, #764ba2 100%)')"></div>
                    <div class="color-option" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" onclick="changeBackground('linear-gradient(135deg, #f093fb 0%, #f5576c 100%)')"></div>
                    <div class="color-option" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" onclick="changeBackground('linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)')"></div>
                    <div class="color-option" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" onclick="changeBackground('linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)')"></div>
                    <div class="color-option" style="background: #ffffff" onclick="changeBackground('#ffffff')"></div>
                    <div class="color-option" style="background: #f8f9fa" onclick="changeBackground('#f8f9fa')"></div>
                    <div class="color-option" style="background: #2a2a2a" onclick="changeBackground('#2a2a2a')"></div>
                    <div class="color-option" style="background: #1a1a1a" onclick="changeBackground('#1a1a1a')"></div>
                </div>
            </div>

            <div class="property-field">
                <label class="property-label">Text Color</label>
                <div class="color-picker-group">
                    <div class="color-option" style="background: #ffffff" onclick="changeTextColor('#ffffff')"></div>
                    <div class="color-option" style="background: #2a2a2a" onclick="changeTextColor('#2a2a2a')"></div>
                    <div class="color-option" style="background: #667eea" onclick="changeTextColor('#667eea')"></div>
                    <div class="color-option" style="background: #f5576c" onclick="changeTextColor('#f5576c')"></div>
                </div>
            </div>

            <div class="property-field">
                <label class="property-label">Padding (px)</label>
                <div class="spacing-control">
                    <input type="number" class="property-input spacing-input" value="60" onchange="changePadding(this.value)" placeholder="px">
                </div>
            </div>

            <div class="property-field">
                <label class="property-label">Text Alignment</label>
                <div class="spacing-control">
                    <button class="control-btn" style="flex:1; height: 40px;" onclick="changeAlignment('left')">←</button>
                    <button class="control-btn" style="flex:1; height: 40px;" onclick="changeAlignment('center')">↔</button>
                    <button class="control-btn" style="flex:1; height: 40px;" onclick="changeAlignment('right')">→</button>
                </div>
            </div>
        </div>
    `;
}

function changeBackground(color) {
    if (selectedSection) {
        selectedSection.style.background = color;
    }
}

function changeTextColor(color) {
    if (selectedSection) {
        selectedSection.style.color = color;
    }
}

function changePadding(value) {
    if (selectedSection) {
        selectedSection.style.padding = `${value}px 40px`;
    }
}

function changeAlignment(align) {
    if (selectedSection) {
        selectedSection.style.textAlign = align;
    }
}

// Control of section 
function deleteSection(id) {
    const section = document.querySelector(`[data-id="${id}"]`);
    if (section && confirm('Delete this section?')) {
        section.remove();
        selectedSection = null;
        dynamicProperties.innerHTML = '';

        // Show empty state if no sections
        const remainingSections = canvas.querySelectorAll('.section');
        if (remainingSections.length === 0) {
            canvas.innerHTML = `
                <div class="empty-canvas">
                    <div class="empty-icon">🎨</div>
                    <div class="empty-title">Start Building Your Landing Page</div>
                    <div class="empty-text">Drag components from the left panel or choose a template</div>
                </div>
            `;
        }
    }
}

function duplicateSection(id) {
    const section = document.querySelector(`[data-id="${id}"]`);
    if (section) {
        const clone = section.cloneNode(true);
        sectionCounter++;
        clone.dataset.id = sectionCounter;

        //
        const controls = clone.querySelector('.section-controls');
        controls.innerHTML = createControls(sectionCounter).replace('<div class="section-controls">', '').replace('</div>', '');

        // Add event listener
        clone.addEventListener('click', (e) => {
            if (!e.target.classList.contains('control-btn')) {
                selectSection(clone);
            }
        });

        section.after(clone);
    }
}

function moveUp(id) {
    const section = document.querySelector(`[data-id="${id}"]`);
    if (section && section.previousElementSibling) {
        section.previousElementSibling.before(section);
    }
}

function moveDown(id) {
    const section = document.querySelector(`[data-id="${id}"]`);
    if (section && section.nextElementSibling) {
        section.nextElementSibling.after(section);
    }
}

// change Device View
function initializeButtons() {
    // Device switcher
    const deviceButtons = document.querySelectorAll('.device-btn');
    deviceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const device = btn.dataset.device;
            switchDevice(device);
        });
    });

    // Top action buttons
    document.getElementById('previewBtn').addEventListener('click', previewPage);
    document.getElementById('exportBtn').addEventListener('click', exportHTML);
    document.getElementById('publishBtn').addEventListener('click', publishPage);
    document.getElementById('closeExportModal').addEventListener('click', closeExportModal);
    document.getElementById('copyCodeBtn').addEventListener('click', copyCode);
}

function switchDevice(device) {
    currentDevice = device;

    // Update active button
    document.querySelectorAll('.device-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-device="${device}"]`).classList.add('active');

    // Update canvas wrapper
    canvasWrapper.className = `canvas-wrapper ${device}`;
}

// TEMPLATES 
function initializeTemplates() {
    const templateCards = document.querySelectorAll('.template-card');
    templateCards.forEach(card => {
        card.addEventListener('click', () => {
            const template = card.dataset.template;
            loadTemplate(template);
        });
    });
}

function loadTemplate(template) {
    if (canvas.querySelectorAll('.section').length > 0) {
        if (!confirm('This will replace your current page. Continue?')) return;
    }

    canvas.innerHTML = '';

    switch (template) {
        // EXISTING TEMPLATES
        case 'startup':
            addComponent('hero');
            addComponent('features');
            addComponent('cta');
            break;

        case 'saas':
            addComponent('hero');
            addComponent('features');
            addComponent('pricing');
            addComponent('cta');
            break;

        case 'agency':
            addComponent('hero');
            addComponent('features');
            addComponent('testimonials');
            addComponent('cta');
            break;

        case 'ecommerce':
            addComponent('hero');
            addComponent('features');
            addComponent('pricing');
            addComponent('testimonials');
            addComponent('cta');
            break;
    }
}

//  Preview logic to see how the page is looking 
function previewPage() {
    const html = generateHTML();
    const previewWindow = window.open('', '_blank');

    if (previewWindow) {
        previewWindow.document.open();
        previewWindow.document.write(html);
        previewWindow.document.close();
    } else {
        showToast('Please allow pop-ups to preview your page.');
    }
}

// Export HTML logic to let user download or copy the code 
function exportHTML() {
    const html = generateHTML();
    exportedCode.querySelector('code').textContent = html;
    exportModal.classList.add('active');
}

function closeExportModal() {
    exportModal.classList.remove('active');
}

function copyCode() {
    const code = exportedCode.querySelector('code').textContent;

    navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById('copyCodeBtn');
        btn.textContent = '✅ Copied!';
        setTimeout(() => {
            btn.textContent = '📋 Copy to Clipboard';
        }, 2000);
    }).catch(err => {
        showToast('Failed to copy. Please select and copy manually.');
    });
}

//  HTML GENERATION LOGIC (used AI for this:) )
function generateHTML() {
    const sections = Array.from(canvas.querySelectorAll('.section')).map(section => {
        const clone = section.cloneNode(true);

        // Remove controls
        const controls = clone.querySelector('.section-controls');
        if (controls) controls.remove();

        // Remove classes and attributes
        clone.classList.remove('selected');
        clone.removeAttribute('data-id');
        clone.style.border = 'none';
        clone.style.cursor = 'default';

        // Remove contenteditable
        clone.querySelectorAll('[contenteditable]').forEach(el => {
            el.removeAttribute('contenteditable');
        });

        return clone.outerHTML;
    }).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Landing Page - Built with PageCraft</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .section { padding: 60px 40px; }
        
        /* Hero Section */
        .hero-section { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center; }
        .hero-title { font-size: clamp(32px, 5vw, 56px); font-weight: 800; margin-bottom: 20px; line-height: 1.2; }
        .hero-subtitle { font-size: clamp(16px, 3vw, 20px); margin-bottom: 30px; opacity: 0.9; }
        .hero-cta { padding: 16px 40px; font-size: 18px; font-weight: 600; background: white; color: #667eea; border: none; border-radius: 10px; cursor: pointer; transition: transform 0.3s; }
        .hero-cta:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2); }
        
        /* Features Section */
        .features-section { background: #f8f9fa; }
        .section-heading { text-align: center; font-size: clamp(28px, 4vw, 42px); font-weight: 700; color: #2a2a2a; margin-bottom: 50px; }
        .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; }
        .feature-card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08); transition: transform 0.3s; }
        .feature-card:hover { transform: translateY(-5px); box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15); }
        .feature-icon { font-size: 48px; margin-bottom: 20px; }
        .feature-title { font-size: 22px; font-weight: 700; color: #2a2a2a; margin-bottom: 12px; }
        .feature-desc { font-size: 15px; color: #666; line-height: 1.6; }
        
        /* CTA Section */
        .cta-section { background: #2a2a2a; color: white; text-align: center; }
        .cta-title { font-size: clamp(28px, 4vw, 38px); font-weight: 700; margin-bottom: 20px; }
        .cta-text { font-size: 18px; margin-bottom: 30px; opacity: 0.9; }
        .cta-button { padding: 16px 40px; font-size: 18px; font-weight: 600; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 10px; cursor: pointer; transition: transform 0.3s; }
        .cta-button:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4); }
        
        /* Responsive */
        @media (max-width: 768px) { 
            .section { padding: 40px 20px; }
        }
    </style>
</head>
<body>
${sections}
</body>
</html>`;
}

// Able to undo/redo actions (worked for once while devlopment then It stoped working and am not able to figure it out why)
function publishPage() {
    showToast('🚀 Publishing Feature \n Is In production, \nFor now, use Export to download your HTML!');
}

// Able to undo/redo actions

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        undo();
    }
    if (e.ctrlKey && e.key === 'y') {
        e.preventDefault();
        redo();
    }
});

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? '#43e97b' : '#f5576c'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

window.addEventListener('beforeunload', (e) => {
    const sections = canvas.querySelectorAll('.section');
    if (sections.length > 0) {
        e.preventDefault();
        // e.returnValue = '';
    }
});

function updateSectionCount() {
    const count = canvas.querySelectorAll('.section').length;
    // Display somewhere in UI
}

function autoSave() {
    const data = {
        html: canvas.innerHTML,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('pagecraft_autosave', JSON.stringify(data));
    showToast('Auto-saved!', 'success');
}

// Auto-save every 30 seconds
setInterval(autoSave, 30000);

// what should be Load on startup 
window.addEventListener('load', () => {
    const saved = localStorage.getItem('pagecraft_autosave');
    if (saved && confirm('Found auto-saved work. Restore?')) {
        const data = JSON.parse(saved);
        canvas.innerHTML = data.html;
        // Re-attach event listeners
    }
});

function downloadHTML() {
    const html = generateHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'landing-page.html';
    a.click();
    URL.revokeObjectURL(url);
}
// Debounce auto-save
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}
try {
    const debouncedAutoSave = debounce(autoSave, 2000);
    canvas.addEventListener('input', debouncedAutoSave);
} catch (error) {
    showToast('Something went wrong. Please try again.', 'error');
    console.error(error);
}