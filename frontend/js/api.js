// API configuration
const API_BASE_URL = 'http://localhost:8080/api';

// API service for student operations
class StudentAPI {
    static async getAllStudents() {
        try {
            const response = await fetch(`${API_BASE_URL}/students`);
            if (!response.ok) throw new Error('Failed to fetch students');
            return await response.json();
        } catch (error) {
            console.error('Error fetching students:', error);
            throw error;
        }
    }

    static async getStudentById(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`);
            if (!response.ok) throw new Error('Failed to fetch student');
            return await response.json();
        } catch (error) {
            console.error('Error fetching student:', error);
            throw error;
        }
    }

    static async createStudent(studentData) {
        try {
            const response = await fetch(`${API_BASE_URL}/students`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData)
            });
            if (!response.ok) throw new Error('Failed to create student');
            return await response.json();
        } catch (error) {
            console.error('Error creating student:', error);
            throw error;
        }
    }

    static async updateStudent(id, studentData) {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData)
            });
            if (!response.ok) throw new Error('Failed to update student');
            return await response.json();
        } catch (error) {
            console.error('Error updating student:', error);
            throw error;
        }
    }

    static async deleteStudent(id) {
        try {
            const response = await fetch(`${API_BASE_URL}/students/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Failed to delete student');
            return await response.json();
        } catch (error) {
            console.error('Error deleting student:', error);
            throw error;
        }
    }

    static async searchStudents(query) {
        try {
            const response = await fetch(`${API_BASE_URL}/students/search?q=${encodeURIComponent(query)}`);
            if (!response.ok) throw new Error('Failed to search students');
            return await response.json();
        } catch (error) {
            console.error('Error searching students:', error);
            throw error;
        }
    }
}