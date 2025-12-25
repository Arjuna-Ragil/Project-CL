package academic

import (
	"personal-erp-backend/database"

	"github.com/gin-gonic/gin"
)

func CreateSubject(c *gin.Context) {
	var subject Subject

	if err := c.ShouldBindJSON(&subject); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}

	if err := database.DB.Create(&subject).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}

	c.JSON(200, gin.H{"message": "OK", "subject": subject})
}

func GetSubject(c *gin.Context) {
	var subjects []Subject
	database.DB.Find(&subjects)
	c.JSON(200, gin.H{"message": subjects})
}

func CreateTask(c *gin.Context) {
	var task Task

	if err := c.ShouldBindJSON(&task); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}

	if err := database.DB.Create(&task).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}

	c.JSON(200, gin.H{"message": "OK", "task": task})
}

func GetTask(c *gin.Context) {
	var tasks []Task
	database.DB.Find(&tasks)
	c.JSON(200, gin.H{"message": tasks})
}
