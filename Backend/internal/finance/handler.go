package finance

import (
	"personal-erp-backend/database"

	"github.com/gin-gonic/gin"
)

func GetCategory(c *gin.Context) {
	var category []Category
	userID, _ := c.Get("userID")
	if err := database.DB.Where("user_id = ?", userID).Find(&category).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"fetch success": category})
}

func CreateCategory(c *gin.Context) {
	var category Category
	userID, exist := c.Get("userID")
	if err := c.BindJSON(&category); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	if exist {
		category.UserID = uint(userID.(int))
	}
	if err := database.DB.Create(&category).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"create": category})
}

func UpdateCategory(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var category Category
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&category).Error; err != nil {
		c.JSON(404, gin.H{"error": err.Error()})
		return
	}
	if err := c.BindJSON(&category); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	if err := database.DB.Model(&category).Updates(category).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"update": category})
}

func DeleteCategory(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var category Category
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&category).Error; err != nil {
		c.JSON(404, gin.H{"error": err.Error()})
		return
	}
	if err := database.DB.Delete(&category).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"delete": category})
}

func GetTransaction(c *gin.Context) {
	var transaction []Transaction
	userID, _ := c.Get("userID")
	if err := database.DB.Where("user_id = ?", userID).Find(&transaction).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"fetch success": transaction})
}

func CreateTransaction(c *gin.Context) {
	var transaction Transaction
	userID, exist := c.Get("userID")
	if err := c.BindJSON(&transaction); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	if exist {
		transaction.UserID = uint(userID.(int))
	}
	if err := database.DB.Create(&transaction).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"create": transaction})
}

func UpdateTransaction(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var transaction Transaction
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&transaction).Error; err != nil {
		c.JSON(404, gin.H{"error": err.Error()})
		return
	}
	if err := c.BindJSON(&transaction); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	if err := database.DB.Model(&transaction).Updates(transaction).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"update": transaction})
}

func DeleteTransaction(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var transaction Transaction
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&transaction).Error; err != nil {
		c.JSON(404, gin.H{"error": err.Error()})
		return
	}
	if err := database.DB.Delete(&transaction).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"delete": transaction})
}

func GetGoal(c *gin.Context) {
	var goal []Goal
	userID, _ := c.Get("userID")
	if err := database.DB.Where("user_id = ?", userID).Find(&goal).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"goals": goal})
}

func CreateGoal(c *gin.Context) {
	var goal Goal
	userID, exist := c.Get("userID")
	if err := c.BindJSON(&goal); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	if exist {
		goal.UserID = uint(userID.(int))
	}
	if err := database.DB.Create(&goal).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"create": goal})
}

func UpdateGoal(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var goal Goal
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&goal).Error; err != nil {
		c.JSON(404, gin.H{"error": err.Error()})
		return
	}
	if err := c.BindJSON(&goal); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	if err := database.DB.Model(&goal).Updates(goal).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"update": goal})
}

func DeleteGoal(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")
	var goal Goal
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&goal).Error; err != nil {
		c.JSON(404, gin.H{"error": err.Error()})
		return
	}
	if err := database.DB.Delete(&goal).Error; err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"delete": goal})
}
