// Template Manager - নতুন টেমপ্লেট লোড এবং ম্যানেজ করার জন্য
class TemplateManager {
    constructor() {
        this.templates = {
            template1: 'Classic Academic',
            template2: 'Modern Minimal',
            template3: 'Elegant Gold',
            template4: 'Professional Blue'
        };
        
        this.loadTemplateList();
    }
    
    loadTemplateList() {
        console.log('Available templates:', this.templates);
    }
    
    // নতুন টেমপ্লেট রেজিস্টার করার জন্য
    registerTemplate(templateId, templateName, cssPath) {
        this.templates[templateId] = templateName;
        
        // নতুন অপশন যোগ করুন সিলেক্টরে
        this.addTemplateOption(templateId, templateName);
        
        console.log(`Template "${templateName}" registered successfully!`);
    }
    
    addTemplateOption(templateId, templateName) {
        const templateOptions = document.querySelector('.template-options');
        if (templateOptions) {
            const option = document.createElement('div');
            option.className = 'template-option';
            option.dataset.template = templateId;
            option.innerHTML = `
                <span>📄</span>
                <strong>${templateName}</strong>
                <small>Custom template</small>
            `;
            
            option.addEventListener('click', function() {
                document.querySelectorAll('.template-option').forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                document.getElementById('activeTemplateStyle').href = `templates/${templateId}.css`;
            });
            
            templateOptions.appendChild(option);
        }
    }
}

// Initialize Template Manager
const templateManager = new TemplateManager();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TemplateManager;
}