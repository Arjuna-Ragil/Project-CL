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

func UpdateSubject(c *gin.Context) {
	id := c.Param("id")
	var subject Subject
	if err := database.DB.First(&subject, id).Error; err != nil {
		c.JSON(400, gin.H{"failed update 1": err.Error()})
		return
	}
	var input Subject
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(400, gin.H{"failed update 2": err.Error()})
	}
	database.DB.Model(&subject).Updates(input)
	c.JSON(200, gin.H{"message": "OK", "subject": subject})
}

func DeleteSubject(c *gin.Context) {
	id := c.Param("id")
	var subject Subject
	if err := database.DB.First(&subject, id).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if err := database.DB.Delete(&subject).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "subject": subject})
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

func UpdateTask(c *gin.Context) {
	id := c.Param("id")
	var task Task
	if err := database.DB.First(&task, id).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if err := c.ShouldBindJSON(&task); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	database.DB.Model(&task).Updates(task)
	c.JSON(200, gin.H{"message": "OK", "task": task})
}

func DeleteTask(c *gin.Context) {
	id := c.Param("id")
	var task Task
	if err := database.DB.First(&task, id).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if err := database.DB.Delete(&task).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "task": task})
}

func GetNotes(c *gin.Context) {
	var notes []Note
	database.DB.Find(&notes)
	c.JSON(200, gin.H{"message": notes})
}

func CreateNote(c *gin.Context) {
	var note Note
	if err := c.ShouldBindJSON(&note); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if err := database.DB.Create(&note).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "note": note})
}

func UpdateNote(c *gin.Context) {
	id := c.Param("id")
	var note Note
	if err := database.DB.First(&note, id).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	var input Note
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	database.DB.Model(&note).Updates(input)
	c.JSON(200, gin.H{"message": "OK", "note": note})
}

func DeleteNote(c *gin.Context) {
	id := c.Param("id")
	var note Note
	if err := database.DB.First(&note, id).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if err := database.DB.Delete(&note).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "note": note})
}
