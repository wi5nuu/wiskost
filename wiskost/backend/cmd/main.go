package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	_ "github.com/lib/pq"

	"wiskost/internal/config"
	"wiskost/internal/handler"
	"wiskost/internal/middleware"
	"wiskost/internal/repository"
	"wiskost/internal/service"
)

func main() {
	// Load configuration
	cfg := config.Load()
	cfg.Validate()

	// Set Gin mode
	if cfg.IsProduction() {
		gin.SetMode(gin.ReleaseMode)
	}

	// Connect to database
	db, err := sqlx.Connect("postgres", cfg.GetDatabaseURL())
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer db.Close()

	// Test database connection
	if err := db.Ping(); err != nil {
		log.Fatalf("Failed to ping database: %v", err)
	}
	log.Println("✅ Database connected successfully")

	// Initialize repositories
	userRepo := repository.NewUserRepository(db)
	roomRepo := repository.NewRoomRepository(db)
	testimonialRepo := repository.NewTestimonialRepository(db)
	faqRepo := repository.NewFAQRepository(db)

	// Initialize services
	authService := service.NewAuthService(userRepo, cfg)
	roomService := service.NewRoomService(roomRepo)
	testimonialService := service.NewTestimonialService(testimonialRepo)
	faqService := service.NewFAQService(faqRepo)

	// Initialize handlers
	authHandler := handler.NewAuthHandler(authService)
	roomHandler := handler.NewRoomHandler(roomService)
	testimonialHandler := handler.NewTestimonialHandler(testimonialService)
	faqHandler := handler.NewFAQHandler(faqService)

	// Setup router
	router := gin.Default()

	// CORS middleware
	router.Use(middleware.CORSConfig(cfg))

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status":    "healthy",
			"timestamp": time.Now().Unix(),
		})
	})

	// API routes
	api := router.Group("/api")
	{
		// Public routes
		api.GET("/rooms", roomHandler.List)
		api.GET("/rooms/types", roomHandler.GetTypes)
		api.GET("/rooms/statuses", roomHandler.GetStatuses)
		api.GET("/rooms/:id", roomHandler.GetByID)
		api.GET("/rooms/slug/:slug", roomHandler.GetBySlug)

		api.GET("/testimonials", testimonialHandler.List)
		api.GET("/testimonials/:id", testimonialHandler.GetByID)

		api.GET("/faqs", faqHandler.List)
		api.GET("/faqs/categories", faqHandler.GetCategories)
		api.GET("/faqs/:id", faqHandler.GetByID)

		// Auth routes
		auth := api.Group("/auth")
		{
			auth.POST("/login", authHandler.Login)
			auth.POST("/logout", authHandler.Logout)
			auth.GET("/me", middleware.AuthMiddleware(authService), authHandler.Me)
		}

		// Protected admin routes
		admin := api.Group("/")
		admin.Use(middleware.AuthMiddleware(authService))
		admin.Use(middleware.AdminOnly())
		{
			// Room management
			admin.POST("/rooms", roomHandler.Create)
			admin.PUT("/rooms/:id", roomHandler.Update)
			admin.DELETE("/rooms/:id", roomHandler.Delete)
			admin.POST("/rooms/:id/images", roomHandler.AddImage)
			admin.DELETE("/rooms/images/:imageId", roomHandler.DeleteImage)

			// Testimonial management
			admin.POST("/testimonials", testimonialHandler.Create)
			admin.PUT("/testimonials/:id", testimonialHandler.Update)
			admin.DELETE("/testimonials/:id", testimonialHandler.Delete)

			// FAQ management
			admin.POST("/faqs", faqHandler.Create)
			admin.PUT("/faqs/:id", faqHandler.Update)
			admin.DELETE("/faqs/:id", faqHandler.Delete)
		}
	}

	// Create HTTP server
	srv := &http.Server{
		Addr:    cfg.ServerHost + ":" + cfg.ServerPort,
		Handler: router,
	}

	// Start server in a goroutine
	go func() {
		log.Printf("🚀 Server starting on %s", srv.Addr)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Failed to start server: %v", err)
		}
	}()

	// Wait for interrupt signal
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Println("🛑 Shutting down server...")

	// Graceful shutdown with timeout
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}

	log.Println("✅ Server exited gracefully")
}
