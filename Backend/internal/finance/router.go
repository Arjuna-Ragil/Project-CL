package finance

import "github.com/gin-gonic/gin"

func RegisterRouter(r *gin.RouterGroup) {
	finance := r.Group("/finance")
	{
		finance.GET("/category", GetCategory)
		finance.POST("/category", CreateCategory)
		finance.PUT("/category/:id", UpdateCategory)
		finance.DELETE("/category/:id", DeleteCategory)

		finance.GET("/transaction", GetTransaction)
		finance.POST("/transaction", CreateTransaction)
		finance.PUT("/transaction/:id", UpdateTransaction)
		finance.DELETE("/transaction/:id", DeleteTransaction)

		finance.GET("/goal", GetGoal)
		finance.POST("/goal", CreateGoal)
		finance.PUT("/goal/:id", UpdateGoal)
		finance.DELETE("/goal/:id", DeleteGoal)
	}
}
