package handler

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"wiskost/internal/model"
	"wiskost/internal/service"
)

// RoomHandler handles room HTTP requests
type RoomHandler struct {
	roomService *service.RoomService
}

// NewRoomHandler creates a new room handler
func NewRoomHandler(roomService *service.RoomService) *RoomHandler {
	return &RoomHandler{roomService: roomService}
}

// Create creates a new room
// @Summary Create room
// @Description Create a new room (Admin only)
// @Tags rooms
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param room body model.CreateRoomRequest true "Room data"
// @Success 201 {object} model.APIResponse
// @Failure 400 {object} model.APIResponse
// @Router /api/rooms [post]
func (h *RoomHandler) Create(c *gin.Context) {
	var req model.CreateRoomRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.APIResponse{
			Success: false,
			Error:   "Invalid request: " + err.Error(),
		})
		return
	}

	room, err := h.roomService.Create(c.Request.Context(), req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, model.APIResponse{
		Success: true,
		Message: "Room created successfully",
		Data:    room,
	})
}

// GetByID gets a room by ID
// @Summary Get room by ID
// @Description Get a single room by its ID
// @Tags rooms
// @Produce json
// @Param id path string true "Room ID"
// @Success 200 {object} model.APIResponse
// @Failure 404 {object} model.APIResponse
// @Router /api/rooms/{id} [get]
func (h *RoomHandler) GetByID(c *gin.Context) {
	id := c.Param("id")
	room, err := h.roomService.GetByID(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusNotFound, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    room,
	})
}

// GetBySlug gets a room by slug
// @Summary Get room by slug
// @Description Get a single room by its slug
// @Tags rooms
// @Produce json
// @Param slug path string true "Room slug"
// @Success 200 {object} model.APIResponse
// @Failure 404 {object} model.APIResponse
// @Router /api/rooms/slug/{slug} [get]
func (h *RoomHandler) GetBySlug(c *gin.Context) {
	slug := c.Param("slug")
	room, err := h.roomService.GetBySlug(c.Request.Context(), slug)
	if err != nil {
		c.JSON(http.StatusNotFound, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    room,
	})
}

// List lists all rooms
// @Summary List rooms
// @Description List all rooms with optional filtering
// @Tags rooms
// @Produce json
// @Param type query string false "Room type filter"
// @Param status query string false "Status filter"
// @Param page query int false "Page number" default(1)
// @Param limit query int false "Items per page" default(10)
// @Success 200 {object} model.ListResponse
// @Router /api/rooms [get]
func (h *RoomHandler) List(c *gin.Context) {
	roomType := c.Query("type")
	status := c.Query("status")
	
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))

	rooms, meta, err := h.roomService.List(c.Request.Context(), roomType, status, page, limit)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.ListResponse{
		Success: true,
		Data:    rooms,
		Meta:    *meta,
	})
}

// Update updates a room
// @Summary Update room
// @Description Update an existing room (Admin only)
// @Tags rooms
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param id path string true "Room ID"
// @Param room body model.UpdateRoomRequest true "Room updates"
// @Success 200 {object} model.APIResponse
// @Failure 400 {object} model.APIResponse
// @Router /api/rooms/{id} [put]
func (h *RoomHandler) Update(c *gin.Context) {
	id := c.Param("id")
	
	var req model.UpdateRoomRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.APIResponse{
			Success: false,
			Error:   "Invalid request: " + err.Error(),
		})
		return
	}

	if err := h.roomService.Update(c.Request.Context(), id, req); err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Message: "Room updated successfully",
	})
}

// Delete deletes a room
// @Summary Delete room
// @Description Soft delete a room (Admin only)
// @Tags rooms
// @Produce json
// @Security BearerAuth
// @Param id path string true "Room ID"
// @Success 200 {object} model.APIResponse
// @Failure 404 {object} model.APIResponse
// @Router /api/rooms/{id} [delete]
func (h *RoomHandler) Delete(c *gin.Context) {
	id := c.Param("id")
	
	if err := h.roomService.Delete(c.Request.Context(), id); err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Message: "Room deleted successfully",
	})
}

// GetTypes returns available room types
// @Summary Get room types
// @Description Get list of available room types
// @Tags rooms
// @Produce json
// @Success 200 {object} model.APIResponse
// @Router /api/rooms/types [get]
func (h *RoomHandler) GetTypes(c *gin.Context) {
	types := h.roomService.GetRoomTypes()
	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    types,
	})
}

// GetStatuses returns available room statuses
// @Summary Get room statuses
// @Description Get list of available room statuses
// @Tags rooms
// @Produce json
// @Success 200 {object} model.APIResponse
// @Router /api/rooms/statuses [get]
func (h *RoomHandler) GetStatuses(c *gin.Context) {
	statuses := h.roomService.GetStatuses()
	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Data:    statuses,
	})
}

// AddImage adds an image to a room
// @Summary Add room image
// @Description Add an image to a room (Admin only)
// @Tags rooms
// @Accept json
// @Produce json
// @Security BearerAuth
// @Param id path string true "Room ID"
// @Param image body object true "Image data"
// @Success 201 {object} model.APIResponse
// @Router /api/rooms/{id}/images [post]
func (h *RoomHandler) AddImage(c *gin.Context) {
	roomID := c.Param("id")
	
	var req struct {
		ImageURL  string `json:"image_url" binding:"required"`
		Caption   string `json:"caption"`
		IsPrimary bool   `json:"is_primary"`
	}
	
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.APIResponse{
			Success: false,
			Error:   "Invalid request: " + err.Error(),
		})
		return
	}

	image, err := h.roomService.AddImage(c.Request.Context(), roomID, req.ImageURL, req.Caption, req.IsPrimary)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, model.APIResponse{
		Success: true,
		Message: "Image added successfully",
		Data:    image,
	})
}

// DeleteImage deletes a room image
// @Summary Delete room image
// @Description Delete an image from a room (Admin only)
// @Tags rooms
// @Produce json
// @Security BearerAuth
// @Param imageId path string true "Image ID"
// @Success 200 {object} model.APIResponse
// @Router /api/rooms/images/{imageId} [delete]
func (h *RoomHandler) DeleteImage(c *gin.Context) {
	imageID := c.Param("imageId")
	
	if err := h.roomService.DeleteImage(c.Request.Context(), imageID); err != nil {
		c.JSON(http.StatusInternalServerError, model.APIResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, model.APIResponse{
		Success: true,
		Message: "Image deleted successfully",
	})
}
