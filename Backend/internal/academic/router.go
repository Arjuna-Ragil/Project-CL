package academic

import "github.com/gin-gonic/gin"

func RegisterRoutes(r *gin.RouterGroup) {
	academic := r.Group("/academic")
	{
		academic.POST("/subjects", CreateSubject)
		academic.GET("/subjects", GetSubject)
		academic.PUT("/subjects/:id", UpdateSubject)
		academic.DELETE("/subjects/:id", DeleteSubject)

		academic.POST("/tasks", CreateTask)
		academic.GET("/tasks", GetTask)
		academic.PUT("/tasks/:id", UpdateTask)
		academic.DELETE("/tasks/:id", DeleteTask)

		academic.POST("/notes", CreateNote)
		academic.GET("/notes", GetNotes)
		academic.PUT("/notes/:id", UpdateNote)
		academic.DELETE("/notes/:id", DeleteNote)
	}
}
