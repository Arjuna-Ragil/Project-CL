package main

import (
	"fmt"
	"personal-erp-backend/database"
	"personal-erp-backend/internal/academic"
	"personal-erp-backend/internal/auth"
	"personal-erp-backend/internal/finance"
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
		&finance.Category{},
		&finance.Transaction{},
		&finance.Goal{},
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
		academic.RegisterRoutes(api)
		finance.RegisterRouter(api)
	}

	r.Run(":8080")
}
