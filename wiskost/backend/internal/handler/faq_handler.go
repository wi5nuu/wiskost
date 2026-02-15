package handler

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"wiskost/internal/model"
	"wiskost/internal/service"
)

// FAQHandler handles FAQ HTTP requests
type FAQHandler struct {
	service *service.FAQService
}

// NewFAQHandler creates a new FAQ handler
func NewFAQHandler(service *service.FAQService) *FAQHandler {
	return &FAQHandler{service: service}
}

// Create creates a new FAQ
// @Summary Create FAQ
// @Description Create a new FAQ (Admin only)
// @Tags faqs
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param faq body model.CreateFAQRequest true "FAQ data"
// @Success 201 {object} model.APIResponse
// @Router /api/faqs [post]
func (h *FAQHandler) Create(c *gin.Context) {
	var req model.CreateFAQRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.APIResponse{
			Success: false,
			Error:   "Invalid request: " + err.Error(),
		})
		return
	}

	faq, err := h.service.Create(c.Request.Context(), req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, model.APIResponse{
		Success: true,
		Message: "FAQ created successfully",
		Data:    faq,
	})
}

// GetByID gets a FAQ by ID
// @Summary Get FAQ by ID
// @Description Get a single FAQ by its ID
// @Tags faqs
// @Produce json
// @Param id path string true "FAQ ID"
// @Success 200 {object} model.APIResponse
// @Router /api/faqs/{id} [get]
func (h *FAQHandler) GetByID(c *gin.Context) {
	id := c.Param("id")
	faq, err := h.service.GetByID(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusNotFound, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    faq,
	})
}

// List lists all FAQs
// @Summary List FAQs
// @Description List all FAQs with optional filtering
// @Tags faqs
// @Produce json
// @Param category query string false "Category filter"
// @Param active_only query bool false "Show only active FAQs"
// @Param page query int false "Page number" default(1)
// @Param limit query int false "Items per page" default(10)
// @Success 200 {object} model.ListResponse
// @Router /api/faqs [get]
func (h *FAQHandler) List(c *gin.Context) {
	category := c.Query("category")
	activeOnly := c.Query("active_only") == "true"
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))

	faqs, meta, err := h.service.List(c.Request.Context(), category, activeOnly, page, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.ListResponse{
		Success: true,
		Data:    faqs,
		Meta:    *meta,
	})
}

// Update updates a FAQ
// @Summary Update FAQ
// @Description Update an existing FAQ (Admin only)
// @Tags faqs
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param id path string true "FAQ ID"
// @Param faq body model.UpdateFAQRequest true "FAQ updates"
// @Success 200 {object} model.APIResponse
// @Router /api/faqs/{id} [put]
func (h *FAQHandler) Update(c *gin.Context) {
	id := c.Param("id")
	
	var req model.UpdateFAQRequest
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
		Message: "FAQ updated successfully",
	})
}

// Delete deletes a FAQ
// @Summary Delete FAQ
// @Description Soft delete a FAQ (Admin only)
// @Tags faqs
// @Produce json
// @Security BearerAuth
// @Param id path string true "FAQ ID"
// @Success 200 {object} model.APIResponse
// @Router /api/faqs/{id} [delete]
func (h *FAQHandler) Delete(c *gin.Context) {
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
		Message: "FAQ deleted successfully",
	})
}

// GetCategories returns available FAQ categories
// @Summary Get FAQ categories
// @Description Get list of available FAQ categories
// @Tags faqs
// @Produce json
// @Success 200 {object} model.APIResponse
// @Router /api/faqs/categories [get]
func (h *FAQHandler) GetCategories(c *gin.Context) {
	categories := h.service.GetCategories()
	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    categories,
	})
}
