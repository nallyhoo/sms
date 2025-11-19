
// Main application initialization
class StudentManagementApp {
    static async init() {
        try {
            // Initialize event listeners
            EventManager.init();
            
            // Load initial data
            await this.loadInitialData();
            
            console.log('Student Management System initialized successfully');
        } catch (error) {
            console.error('Failed to initialize application:', error);
            UIManager.showToast('Failed to initialize application', 'error');
        }
    }

    static async loadInitialData() {
        UIManager.showLoading();
        
        try {
            const students = await StudentAPI.getAllStudents();
            UIManager.renderStudents(students);
            
            // Check for limit warning
            if (students.length >= 999) {
                UIManager.showLimitWarning();
            }
        } catch (error) {
            UIManager.showToast('Error loading students', 'error');
            UIManager.showEmptyState();
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    StudentManagementApp.init();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { StudentManagementApp, EventManager, UIManager, StudentAPI };
}
