package middleware

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"wiskost/internal/model"
	"wiskost/internal/service"
)

// AuthMiddleware creates a new auth middleware
func AuthMiddleware(authService *service.AuthService) gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, model.APIResponse{
				Success: false,
				Error:   "Authorization header required",
			})
			c.Abort()
			return
		}

		// Extract Bearer token
		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || strings.ToLower(parts[0]) != "bearer" {
			c.JSON(http.StatusUnauthorized, model.APIResponse{
				Success: false,
				Error:   "Invalid authorization header format",
			})
			c.Abort()
			return
		}

		tokenString := parts[1]
		claims, err := authService.ValidateToken(tokenString)
		if err != nil {
			c.JSON(http.StatusUnauthorized, model.APIResponse{
				Success: false,
				Error:   "Invalid or expired token",
			})
			c.Abort()
			return
		}

		// Set user info in context
		c.Set("userID", claims.UserID)
		c.Set("username", claims.Username)
		c.Set("role", claims.Role)

		c.Next()
	}
}

// AdminOnly middleware ensures only admin/superadmin can access
func AdminOnly() gin.HandlerFunc {
	return func(c *gin.Context) {
		role, exists := c.Get("role")
		if !exists {
			c.JSON(http.StatusForbidden, model.APIResponse{
				Success: false,
				Error:   "Access denied",
			})
			c.Abort()
			return
		}

		roleStr, ok := role.(string)
		if !ok || (roleStr != "admin" && roleStr != "superadmin") {
			c.JSON(http.StatusForbidden, model.APIResponse{
				Success: false,
				Error:   "Admin access required",
			})
			c.Abort()
			return
		}

		c.Next()
	}
}

// SuperAdminOnly middleware ensures only superadmin can access
func SuperAdminOnly() gin.HandlerFunc {
	return func(c *gin.Context) {
		role, exists := c.Get("role")
		if !exists {
			c.JSON(http.StatusForbidden, model.APIResponse{
				Success: false,
				Error:   "Access denied",
			})
			c.Abort()
			return
		}

		roleStr, ok := role.(string)
		if !ok || roleStr != "superadmin" {
			c.JSON(http.StatusForbidden, model.APIResponse{
				Success: false,
				Error:   "Superadmin access required",
			})
			c.Abort()
			return
		}

		c.Next()
	}
}
