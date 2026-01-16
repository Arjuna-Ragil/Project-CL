package profile

import (
	"personal-erp-backend/database"

	"github.com/gin-gonic/gin"
)

func RegisterRouter(r *gin.RouterGroup) {
	minioClient := database.InitBucket()
	uploadHandler := NewUploadHandler(minioClient)

	profile := r.Group("/profile")
	{
		profile.GET("/user", GetUser)
		profile.PUT("/user", UpdateUser)
		profile.POST("/upload/avatar", uploadHandler.UploadAvatar)
	}
}
