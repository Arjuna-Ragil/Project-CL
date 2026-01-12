package profile

import "github.com/gin-gonic/gin"

func RegisterRouter(r *gin.RouterGroup) {
	profile := r.Group("/profile")
	{
		profile.GET("/user", GetUser)
		profile.POST("/user", UpdateUser)
	}
}
