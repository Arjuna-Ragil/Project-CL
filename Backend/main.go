package main

import (
	"fmt"
	auth2 "personal-erp-backend/controller/auth"
	"personal-erp-backend/database"
	"personal-erp-backend/internal/academic"
	"personal-erp-backend/internal/finance"
	"personal-erp-backend/internal/profile"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	database.ConnectDB()
	database.InitBucket()

	err := database.DB.AutoMigrate(
		&profile.User{},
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
		AllowOrigins:     []string{"http://localhost:5173", "http://100.111.195.90:3001", "https://core-life-dev.arjunaa.my.id", "https://core-life.arjunaa.my.id"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	unprotected := r.Group("/api")
	{
		unprotected.POST("/register", auth2.Register)
		unprotected.POST("/login", auth2.Login)
		unprotected.POST("/logout", auth2.Logout)
	}

	protected := r.Group("/api")
	protected.Use(auth2.RequireAuth)
	{
		profile.RegisterRouter(protected)
		academic.RegisterRoutes(protected)
		finance.RegisterRouter(protected)
	}

	err = r.Run(":8080")
	if err != nil {
		return
	}
}
