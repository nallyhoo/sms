// Event handlers and listeners
class EventManager {
    static init() {
        this.bindSearch();
        this.bindModal();
        this.bindForm();
        this.bindStudentActions();
    }

    // Search functionality
    static bindSearch() {
        const searchInput = document.getElementById('search-input');
        let searchTimeout;

        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = e.target.value.trim();
                if (query.length >= 2 || query.length === 0) {
                    this.handleSearch(query);
                }
            }, 300);
        });
    }

    static async handleSearch(query) {
        try {
            UIManager.showLoading();
            const students = query ? 
                await StudentAPI.searchStudents(query) : 
                await StudentAPI.getAllStudents();
            UIManager.renderStudents(students);
        } catch (error) {
            UIManager.showToast('Error searching students', 'error');
            console.error('Search error:', error);
        }
    }

    // Modal management
    static bindModal() {
        const addBtn = document.getElementById('add-btn');
        const cancelBtn = document.getElementById('cancel-btn');
        const modal = document.getElementById('student-modal');

        addBtn.addEventListener('click', () => UIManager.openModal());
        cancelBtn.addEventListener('click', () => UIManager.closeModal());

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                UIManager.closeModal();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                UIManager.closeModal();
            }
        });
    }

    // Form submission
    static bindForm() {
        const form = document.getElementById('student-form');
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleFormSubmit();
        });
    }

    static async handleFormSubmit() {
        const form = document.getElementById('student-form');
        const formData = UIManager.getFormData();
        const isEdit = form.dataset.editId;

        try {
            if (isEdit) {
                await StudentAPI.updateStudent(isEdit, formData);
                UIManager.showToast('Student updated successfully');
            } else {
                await StudentAPI.createStudent(formData);
                UIManager.showToast('Student added successfully');
            }

            UIManager.closeModal();
            await this.refreshStudents();
        } catch (error) {
            UIManager.showToast('Error saving student', 'error');
            console.error('Form submission error:', error);
        }
    }

    // Student actions (edit/delete)
    static bindStudentActions() {
        // Use event delegation for dynamic elements
        document.addEventListener('click', async (e) => {
            if (e.target.classList.contains('edit-btn')) {
                const studentId = e.target.dataset.id;
                await this.handleEditStudent(studentId);
            }

            if (e.target.classList.contains('delete-btn')) {
                const studentId = e.target.dataset.id;
                await this.handleDeleteStudent(studentId);
            }
        });
    }

    static async handleEditStudent(studentId) {
        try {
            const student = await StudentAPI.getStudentById(studentId);
            UIManager.openModal(student);
        } catch (error) {
            UIManager.showToast('Error loading student data', 'error');
            console.error('Edit error:', error);
        }
    }

    static async handleDeleteStudent(studentId) {
        if (!confirm('Are you sure you want to delete this student?')) {
            return;
        }

        try {
            await StudentAPI.deleteStudent(studentId);
            UIManager.showToast('Student deleted successfully');
            await this.refreshStudents();
        } catch (error) {
            UIManager.showToast('Error deleting student', 'error');
            console.error('Delete error:', error);
        }
    }

    // Refresh students list
    static async refreshStudents() {
        try {
            UIManager.showLoading();
            const students = await StudentAPI.getAllStudents();
            UIManager.renderStudents(students);
            
            // Show/hide limit warning
            if (students.length >= 999) {
                UIManager.showLimitWarning();
            } else {
                UIManager.hideLimitWarning();
            }
        } catch (error) {
            UIManager.showToast('Error refreshing students', 'error');
            console.error('Refresh error:', error);
        }
    }
}