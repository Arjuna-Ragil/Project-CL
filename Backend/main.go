package main

import (
	"fmt"
	"personal-erp-backend/database"

	"personal-erp-backend/internal/academic"

	"github.com/gin-gonic/gin"
)

func main() {
	database.ConnectDB()

	err := database.DB.AutoMigrate(&academic.Subject{}, &academic.Task{})
	if err != nil {
		fmt.Println("gagal update database: ", err)
		return
	}

	r := gin.Default()

	api := r.Group("/api")
	{
		api.POST("/subjects", academic.CreateSubject)
		api.GET("/subjects", academic.GetSubject)
		api.POST("/tasks", academic.CreateTask)
		api.GET("/tasks", academic.GetTask)
	}

	r.Run("localhost:8080")
}
