package models

import "time"

type Student struct {
	ID             int       `json:"id"`
	StudentID      string    `json:"student_id"`
	FullName       string    `json:"full_name"`
	Email          string    `json:"email"`
	Phone          string    `json:"phone"`
	Grade          string    `json:"grade"`
	EnrollmentDate string    `json:"enrollment_date"` // Keep as string for JSON, MySQL will handle DATE
	Status         string    `json:"status"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}
