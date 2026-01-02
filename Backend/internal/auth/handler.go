package auth

import (
	"os"

	"github.com/gin-gonic/gin"
)

func Middleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authMode := os.Getenv("AUTH_MODE")
		if authMode == "false" {
			c.Set("userID", 1)
			c.Next()
			return
		}

		c.AbortWithStatusJSON(401, gin.H{"error": "Unauthorized"})
	}
}
