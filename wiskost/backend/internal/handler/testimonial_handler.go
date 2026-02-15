package handler

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"wiskost/internal/model"
	"wiskost/internal/service"
)

// TestimonialHandler handles testimonial HTTP requests
type TestimonialHandler struct {
	service *service.TestimonialService
}

// NewTestimonialHandler creates a new testimonial handler
func NewTestimonialHandler(service *service.TestimonialService) *TestimonialHandler {
	return &TestimonialHandler{service: service}
}

// Create creates a new testimonial
// @Summary Create testimonial
// @Description Create a new testimonial (Admin only)
// @Tags testimonials
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param testimonial body model.CreateTestimonialRequest true "Testimonial data"
// @Success 201 {object} model.APIResponse
// @Router /api/testimonials [post]
func (h *TestimonialHandler) Create(c *gin.Context) {
	var req model.CreateTestimonialRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.APIResponse{
			Success: false,
			Error:   "Invalid request: " + err.Error(),
		})
		return
	}

	testimonial, err := h.service.Create(c.Request.Context(), req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, model.APIResponse{
		Success: true,
		Message: "Testimonial created successfully",
		Data:    testimonial,
	})
}

// GetByID gets a testimonial by ID
// @Summary Get testimonial by ID
// @Description Get a single testimonial by its ID
// @Tags testimonials
// @Produce json
// @Param id path string true "Testimonial ID"
// @Success 200 {object} model.APIResponse
// @Router /api/testimonials/{id} [get]
func (h *TestimonialHandler) GetByID(c *gin.Context) {
	id := c.Param("id")
	testimonial, err := h.service.GetByID(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusNotFound, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    testimonial,
	})
}

// List lists all testimonials
// @Summary List testimonials
// @Description List all testimonials
// @Tags testimonials
// @Produce json
// @Param active_only query bool false "Show only active testimonials"
// @Param page query int false "Page number" default(1)
// @Param limit query int false "Items per page" default(10)
// @Success 200 {object} model.ListResponse
// @Router /api/testimonials [get]
func (h *TestimonialHandler) List(c *gin.Context) {
	activeOnly := c.Query("active_only") == "true"
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))

	testimonials, meta, err := h.service.List(c.Request.Context(), activeOnly, page, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.ListResponse{
		Success: true,
		Data:    testimonials,
		Meta:    *meta,
	})
}

// Update updates a testimonial
// @Summary Update testimonial
// @Description Update an existing testimonial (Admin only)
// @Tags testimonials
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param id path string true "Testimonial ID"
// @Param testimonial body model.UpdateTestimonialRequest true "Testimonial updates"
// @Success 200 {object} model.APIResponse
// @Router /api/testimonials/{id} [put]
func (h *TestimonialHandler) Update(c *gin.Context) {
	id := c.Param("id")
	
	var req model.UpdateTestimonialRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.APIResponse{
			Success: false,
			Error:   "Invalid request: " + err.Error(),
		})
		return
	}

	if err := h.service.Update(c.Request.Context(), id, req); err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Message: "Testimonial updated successfully",
	})
}

// Delete deletes a testimonial
// @Summary Delete testimonial
// @Description Soft delete a testimonial (Admin only)
// @Tags testimonials
// @Produce json
// @Security BearerAuth
// @Param id path string true "Testimonial ID"
// @Success 200 {object} model.APIResponse
// @Router /api/testimonials/{id} [delete]
func (h *TestimonialHandler) Delete(c *gin.Context) {
	id := c.Param("id")
	
	if err := h.service.Delete(c.Request.Context(), id); err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Message: "Testimonial deleted successfully",
	})
}
