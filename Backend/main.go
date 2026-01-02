package main

import (
	"fmt"
	"personal-erp-backend/database"
	"personal-erp-backend/internal/academic"
	"personal-erp-backend/internal/auth"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	database.ConnectDB()

	err := database.DB.AutoMigrate(
		&auth.User{},
		&academic.Subject{},
		&academic.Task{},
		&academic.Note{},
	)
	if err != nil {
		fmt.Println("gagal update database: ", err)
		return
	}

	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173", "http://100.111.195.90:3000", "http://arjuna-server.taild15798.ts.net:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	api := r.Group("/api")
	api.Use(auth.Middleware())
	{
		api.POST("/subjects", academic.CreateSubject)
		api.GET("/subjects", academic.GetSubject)
		api.PUT("/subjects/:id", academic.UpdateSubject)
		api.DELETE("/subjects/:id", academic.DeleteSubject)

		api.POST("/tasks", academic.CreateTask)
		api.GET("/tasks", academic.GetTask)
		api.PUT("/tasks/:id", academic.UpdateTask)
		api.DELETE("/tasks/:id", academic.DeleteTask)

		api.POST("/notes", academic.CreateNote)
		api.GET("/notes", academic.GetNotes)
		api.PUT("/notes/:id", academic.UpdateNote)
		api.DELETE("/notes/:id", academic.DeleteNote)
	}

	r.Run(":8080")
}
