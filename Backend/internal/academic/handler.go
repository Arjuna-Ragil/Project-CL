package academic

import (
	"personal-erp-backend/database"

	"github.com/gin-gonic/gin"
)

func CreateSubject(c *gin.Context) {
	var subject Subject
	userID, exist := c.Get("userID")
	if err := c.ShouldBindJSON(&subject); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if exist {
		subject.UserID = uint(userID.(int))
	}
	if err := database.DB.Create(&subject).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "subject": subject})
}

func GetSubject(c *gin.Context) {
	var subjects []Subject
	userID, _ := c.Get("userID")
	if err := database.DB.Where("user_id = ?", userID).Find(&subjects).Error; err != nil {
		c.JSON(404, gin.H{"message": err.Error()})
	}
	c.JSON(200, gin.H{"message": subjects})
}

func UpdateSubject(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var subject Subject
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&subject, id).Error; err != nil {
		c.JSON(404, gin.H{"failed update 1": "No data found"})
		return
	}
	var input Subject
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(400, gin.H{"failed update 2": err.Error()})
		return
	}
	database.DB.Model(&subject).Updates(input)
	c.JSON(200, gin.H{"message": "OK", "subject": subject})
}

func DeleteSubject(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var subject Subject
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&subject, id).Error; err != nil {
		c.JSON(404, gin.H{"message": err.Error()})
		return
	}
	if err := database.DB.Delete(&subject).Error; err != nil {
		c.JSON(500, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "subject": subject})
}

func CreateTask(c *gin.Context) {
	var task Task
	userID, exist := c.Get("userID")
	if err := c.ShouldBindJSON(&task); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if exist {
		task.UserID = uint(userID.(int))
	}
	if err := database.DB.Create(&task).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "task": task})
}

func GetTask(c *gin.Context) {
	var tasks []Task
	userID, _ := c.Get("userID")
	database.DB.Where("user_id = ?", userID).Find(&tasks)
	c.JSON(200, gin.H{"message": tasks})
}

func UpdateTask(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var task Task
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&task, id).Error; err != nil {
		c.JSON(404, gin.H{"error updating task": "No data found"})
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
	userID, _ := c.Get("userID")
	var task Task
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&task, id).Error; err != nil {
		c.JSON(404, gin.H{"message": err.Error()})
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
	userID, _ := c.Get("userID")
	database.DB.Where("user_id = ?", userID).Find(&notes)
	c.JSON(200, gin.H{"message": notes})
}

func CreateNote(c *gin.Context) {
	var note Note
	userID, exist := c.Get("userID")
	if err := c.ShouldBindJSON(&note); err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	if exist {
		note.UserID = uint(userID.(int))
	}
	if err := database.DB.Create(&note).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "note": note})
}

func UpdateNote(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var note Note
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&note, id).Error; err != nil {
		c.JSON(404, gin.H{"message": err.Error()})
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
	userID, _ := c.Get("userID")
	var note Note
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&note, id).Error; err != nil {
		c.JSON(404, gin.H{"message": err.Error()})
		return
	}
	if err := database.DB.Delete(&note).Error; err != nil {
		c.JSON(400, gin.H{"message": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "OK", "note": note})
}
