package profile

import (
	"personal-erp-backend/database"

	"github.com/gin-gonic/gin"
	"github.com/minio/minio-go/v7"
)

type UploadHandler struct {
	minioClient *minio.Client
}

func NewUploadHandler(client *minio.Client) *UploadHandler {
	return &UploadHandler{minioClient: client}
}

func GetUser(c *gin.Context) {
	var user User
	userID, _ := c.Get("userID")
	if err := database.DB.Where("id = ?", userID).Find(&user).Error; err != nil {
		c.JSON(404, gin.H{"message": err})
		return
	}
	c.JSON(200, gin.H{"Success": user})
}

func UpdateUser(c *gin.Context) {
	var user User
	userID, _ := c.Get("userID")
	if err := database.DB.Where("id = ?", userID).First(&user).Error; err != nil {
		c.JSON(404, gin.H{"message": err})
		return
	}
	if err := c.ShouldBind(&user); err != nil {
		c.JSON(400, gin.H{"message": err})
		return
	}
	if err := database.DB.Model(&user).Updates(&user).Error; err != nil {
		c.JSON(404, gin.H{"message": err})
		return
	}
	c.JSON(200, gin.H{"Success": user})
}

func (h *UploadHandler) UploadAvatar(c *gin.Context) {
	file, err := c.FormFile("avatar")
	if err != nil {
		c.JSON(400, gin.H{"message": err})
		return
	}
	fileURL, err := database.UploadFile(h.minioClient, file)
	if err != nil {
		c.JSON(400, gin.H{"message": err})
		return
	}
	var user User
	userID, _ := c.Get("userID")
	if err := database.DB.Where("id = ?", userID).First(&user).Error; err != nil {
		c.JSON(404, gin.H{"message": err})
		return
	}
	if err := database.DB.Model(&user).Update("profile_url", fileURL).Error; err != nil {
		c.JSON(404, gin.H{"message": err})
		return
	}
	c.JSON(200, gin.H{"Success": fileURL})
}
