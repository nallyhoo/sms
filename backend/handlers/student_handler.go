package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"student_api/database"
	"student_api/models"

	"github.com/gorilla/mux"
)

func GetStudents(w http.ResponseWriter, r *http.Request) {
	rows, err := database.DB.Query(`
		SELECT id, student_id, full_name, email, phone, grade, enrollment_date, status, created_at, updated_at 
		FROM students 
		ORDER BY created_at DESC
	`)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var students []models.Student
	for rows.Next() {
		var s models.Student
		err := rows.Scan(&s.ID, &s.StudentID, &s.FullName, &s.Email, &s.Phone, &s.Grade, &s.EnrollmentDate, &s.Status, &s.CreatedAt, &s.UpdatedAt)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		students = append(students, s)
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(students)
}

func GetStudent(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		http.Error(w, "Invalid student ID", http.StatusBadRequest)
		return
	}

	var s models.Student
	err = database.DB.QueryRow(`
		SELECT id, student_id, full_name, email, phone, grade, enrollment_date, status, created_at, updated_at 
		FROM students WHERE id = ?
	`, id).Scan(&s.ID, &s.StudentID, &s.FullName, &s.Email, &s.Phone, &s.Grade, &s.EnrollmentDate, &s.Status, &s.CreatedAt, &s.UpdatedAt)

	if err == sql.ErrNoRows {
		http.Error(w, "Student not found", http.StatusNotFound)
		return
	} else if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(s)
}

func CreateStudent(w http.ResponseWriter, r *http.Request) {
	var s models.Student
	if err := json.NewDecoder(r.Body).Decode(&s); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	// Validate required fields
	if s.StudentID == "" || s.FullName == "" || s.Email == "" {
		http.Error(w, "Missing required fields", http.StatusBadRequest)
		return
	}

	result, err := database.DB.Exec(`
		INSERT INTO students (student_id, full_name, email, phone, grade, enrollment_date, status)
		VALUES (?, ?, ?, ?, ?, ?, ?)
	`, s.StudentID, s.FullName, s.Email, s.Phone, s.Grade, s.EnrollmentDate, s.Status)

	if err != nil {
		if strings.Contains(err.Error(), "Duplicate entry") {
			http.Error(w, "Student ID or Email already exists", http.StatusConflict)
			return
		}
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	id, _ := result.LastInsertId()
	s.ID = int(id)

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(s)
}

func UpdateStudent(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		http.Error(w, "Invalid student ID", http.StatusBadRequest)
		return
	}

	var s models.Student
	if err := json.NewDecoder(r.Body).Decode(&s); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	_, err = database.DB.Exec(`
		UPDATE students 
		SET student_id = ?, full_name = ?, email = ?, phone = ?, grade = ?, enrollment_date = ?, status = ?
		WHERE id = ?
	`, s.StudentID, s.FullName, s.Email, s.Phone, s.Grade, s.EnrollmentDate, s.Status, id)

	if err != nil {
		if strings.Contains(err.Error(), "Duplicate entry") {
			http.Error(w, "Student ID or Email already exists", http.StatusConflict)
			return
		}
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	s.ID = id
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(s)
}

func DeleteStudent(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		http.Error(w, "Invalid student ID", http.StatusBadRequest)
		return
	}

	result, err := database.DB.Exec("DELETE FROM students WHERE id = ?", id)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	rowsAffected, _ := result.RowsAffected()
	if rowsAffected == 0 {
		http.Error(w, "Student not found", http.StatusNotFound)
		return
	}

	w.WriteHeader(http.StatusNoContent)
}

func SearchStudents(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query().Get("q")
	if query == "" {
		GetStudents(w, r)
		return
	}

	searchPattern := "%" + query + "%"
	rows, err := database.DB.Query(`
		SELECT id, student_id, full_name, email, phone, grade, enrollment_date, status, created_at, updated_at 
		FROM students 
		WHERE student_id LIKE ? OR full_name LIKE ? OR email LIKE ?
		ORDER BY created_at DESC
	`, searchPattern, searchPattern, searchPattern)

	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	var students []models.Student
	for rows.Next() {
		var s models.Student
		err := rows.Scan(&s.ID, &s.StudentID, &s.FullName, &s.Email, &s.Phone, &s.Grade, &s.EnrollmentDate, &s.Status, &s.CreatedAt, &s.UpdatedAt)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		students = append(students, s)
	}
	if err = rows.Err(); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(students)
}
