package database

import (
	"database/sql"
	"log"

	_ "github.com/go-sql-driver/mysql"
)

var DB *sql.DB

func InitDB() error {
	var err error

	// Update DSN with your MySQL details: user:pass@tcp(host:port)/dbname
	DSN := "root:MyDnDb6939$@tcp(127.0.0.1:3306)/student_management?parseTime=true"

	DB, err = sql.Open("mysql", DSN)
	if err != nil {
		return err
	}

	// Test the connection
	if err = DB.Ping(); err != nil {
		return err
	}

	// Create students table with all constraints and indexes
	createTableSQL := `
	CREATE TABLE IF NOT EXISTS students (
		id INT AUTO_INCREMENT PRIMARY KEY,
		student_id VARCHAR(50) UNIQUE NOT NULL,
		full_name VARCHAR(100) NOT NULL,
		email VARCHAR(100) UNIQUE NOT NULL,
		phone VARCHAR(20) NOT NULL,
		grade VARCHAR(10) NOT NULL,
		enrollment_date DATE NOT NULL,
		status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
		created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
		updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
		INDEX idx_student_id (student_id),
		INDEX idx_email (email),
		INDEX idx_status (status)
	)`

	_, err = DB.Exec(createTableSQL)
	if err != nil {
		return err
	}

	log.Println("MySQL database initialized successfully")
	return nil
}

func CloseDB() {
	if DB != nil {
		DB.Close()
	}
}
