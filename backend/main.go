package main

import (
	"log"
	"net/http"
	"student_api/database"
	"student_api/handlers"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

func main() {
	// Initialize database
	if err := database.InitDB(); err != nil {
		log.Fatal("Failed to initialize database:", err)
	}
	defer database.CloseDB()

	// Create router
	r := mux.NewRouter()

	// Serve static files (frontend)
	r.PathPrefix("/").Handler(http.FileServer(http.Dir("../frontend/")))

	// API routes
	api := r.PathPrefix("/api").Subrouter()

	// Student routes
	api.HandleFunc("/students", handlers.GetStudents).Methods("GET")
	api.HandleFunc("/students/{id}", handlers.GetStudent).Methods("GET")
	api.HandleFunc("/students", handlers.CreateStudent).Methods("POST")
	api.HandleFunc("/students/{id}", handlers.UpdateStudent).Methods("PUT")
	api.HandleFunc("/students/{id}", handlers.DeleteStudent).Methods("DELETE")
	api.HandleFunc("/students/search", handlers.SearchStudents).Methods("GET")

	// CORS configuration
	corsHandler := cors.New(cors.Options{
		AllowedOrigins:   []string{"*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		AllowCredentials: true,
	})

	handler := corsHandler.Handler(r)

	log.Println("🚀 Server running at http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", handler))
}
