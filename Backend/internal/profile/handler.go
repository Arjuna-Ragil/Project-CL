package profile

import (
	"personal-erp-backend/database"

	"github.com/gin-gonic/gin"
)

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
