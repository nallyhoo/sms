// UI management and DOM operations
class UIManager {
    static studentsContainer = document.getElementById('students-container');
    static emptyState = document.getElementById('empty-state');
    static limitWarning = document.getElementById('limit-warning');

    // Render students list
    static renderStudents(students) {
        this.studentsContainer.innerHTML = '';
        
        if (students.length === 0) {
            this.showEmptyState();
            return;
        }
        
        this.hideEmptyState();
        
        students.forEach(student => {
            const studentCard = this.createStudentCard(student);
            this.studentsContainer.appendChild(studentCard);
        });
    }

    // Create individual student card
    static createStudentCard(student) {
        const card = document.createElement('div');
        card.className = 'student-card bg-white rounded-lg shadow-md p-6';
        card.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="text-lg font-semibold text-gray-800">${student.full_name}</h3>
                    <p class="text-sm text-gray-600">ID: ${student.student_id}</p>
                </div>
                <span class="status-badge px-2 py-1 rounded-full text-xs font-medium ${student.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${student.status}
                </span>
            </div>
            
            <div class="space-y-2 text-sm text-gray-600">
                <div class="flex items-center gap-2">
                    <span>📧</span>
                    <span>${student.email}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span>📞</span>
                    <span>${student.phone}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span>🎓</span>
                    <span>${student.grade}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span>📅</span>
                    <span>${new Date(student.enrollment_date).toLocaleDateString()}</span>
                </div>
            </div>
            
            <div class="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                <button class="edit-btn flex-1 py-2 px-3 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition" data-id="${student.id}">
                    Edit
                </button>
                <button class="delete-btn flex-1 py-2 px-3 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition" data-id="${student.id}">
                    Delete
                </button>
            </div>
        `;
        
        return card;
    }

    // Show/hide empty state
    static showEmptyState() {
        this.emptyState.classList.remove('hidden');
        this.studentsContainer.classList.add('hidden');
    }

    static hideEmptyState() {
        this.emptyState.classList.add('hidden');
        this.studentsContainer.classList.remove('hidden');
    }

    // Show/hide limit warning
    static showLimitWarning() {
        this.limitWarning.classList.remove('hidden');
    }

    static hideLimitWarning() {
        this.limitWarning.classList.add('hidden');
    }

    // Modal management
    static openModal(student = null) {
        const modal = document.getElementById('student-modal');
        const title = document.getElementById('modal-title');
        const form = document.getElementById('student-form');
        
        if (student) {
            title.textContent = 'Edit Student';
            this.populateForm(student);
            form.dataset.editId = student.id;
        } else {
            title.textContent = 'Add New Student';
            this.clearForm();
            delete form.dataset.editId;
        }
        
        modal.classList.remove('hidden');
    }

    static closeModal() {
        const modal = document.getElementById('student-modal');
        modal.classList.add('hidden');
        this.clearForm();
    }

    // Form management
    static populateForm(student) {
        document.getElementById('student-id-input').value = student.student_id;
        document.getElementById('full-name-input').value = student.full_name;
        document.getElementById('email-input').value = student.email;
        document.getElementById('phone-input').value = student.phone;
        document.getElementById('grade-input').value = student.grade;
        document.getElementById('enrollment-date-input').value = student.enrollment_date;
        document.getElementById('status-input').value = student.status;
    }

    static clearForm() {
        document.getElementById('student-form').reset();
    }

    static getFormData() {
        return {
            student_id: document.getElementById('student-id-input').value,
            full_name: document.getElementById('full-name-input').value,
            email: document.getElementById('email-input').value,
            phone: document.getElementById('phone-input').value,
            grade: document.getElementById('grade-input').value,
            enrollment_date: document.getElementById('enrollment-date-input').value,
            status: document.getElementById('status-input').value
        };
    }

    // Toast notifications
    static showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`;
        
        // Show toast
        setTimeout(() => {
            toast.classList.remove('translate-x-full');
        }, 100);
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.add('translate-x-full');
        }, 3000);
    }

    // Loading states
    static showLoading() {
        // Implement loading indicator
        this.studentsContainer.innerHTML = '<div class="col-span-full text-center py-8"><div class="loading mx-auto"></div><p class="mt-2 text-gray-600">Loading students...</p></div>';
    }

    static hideLoading() {
        // Loading state is cleared when students are rendered
    }
}