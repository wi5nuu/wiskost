package service

import (
	"context"
	"fmt"

	"github.com/google/uuid"
	"wiskost/internal/model"
	"wiskost/internal/repository"
)

// RoomService handles room business logic
type RoomService struct {
	roomRepo *repository.RoomRepository
}

// NewRoomService creates a new room service
func NewRoomService(roomRepo *repository.RoomRepository) *RoomService {
	return &RoomService{roomRepo: roomRepo}
}

// Create creates a new room
func (s *RoomService) Create(ctx context.Context, req model.CreateRoomRequest) (*model.Room, error) {
	room := &model.Room{
		Name:           req.Name,
		Description:    req.Description,
		RoomType:       req.RoomType,
		PricePerMonth:  req.PricePerMonth,
		SizeSqm:        req.SizeSqm,
		OccupancyLimit: req.OccupancyLimit,
		Status:         "available",
		Facilities:     req.Facilities,
		IsActive:       true,
	}

	if room.OccupancyLimit == 0 {
		room.OccupancyLimit = 1
	}

	if err := s.roomRepo.Create(ctx, room); err != nil {
		return nil, fmt.Errorf("failed to create room: %w", err)
	}

	return room, nil
}

// GetByID gets a room by ID
func (s *RoomService) GetByID(ctx context.Context, id string) (*model.Room, error) {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return nil, fmt.Errorf("invalid room ID")
	}

	room, err := s.roomRepo.GetByID(ctx, uuid)
	if err != nil {
		return nil, fmt.Errorf("room not found")
	}

	return room, nil
}

// GetBySlug gets a room by slug
func (s *RoomService) GetBySlug(ctx context.Context, slug string) (*model.Room, error) {
	room, err := s.roomRepo.GetBySlug(ctx, slug)
	if err != nil {
		return nil, fmt.Errorf("room not found")
	}

	return room, nil
}

// List lists all rooms with filtering
func (s *RoomService) List(ctx context.Context, roomType, status string, page, limit int) ([]model.Room, *model.PaginationMeta, error) {
	if page < 1 {
		page = 1
	}
	if limit < 1 {
		limit = 10
	}
	if limit > 100 {
		limit = 100
	}

	offset := (page - 1) * limit

	rooms, total, err := s.roomRepo.List(ctx, roomType, status, limit, offset)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to list rooms: %w", err)
	}

	pages := total / limit
	if total%limit > 0 {
		pages++
	}

	meta := &model.PaginationMeta{
		Total: total,
		Page:  page,
		Limit: limit,
		Pages: pages,
	}

	return rooms, meta, nil
}

// Update updates a room
func (s *RoomService) Update(ctx context.Context, id string, req model.UpdateRoomRequest) error {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return fmt.Errorf("invalid room ID")
	}

	// Check if room exists
	_, err = s.roomRepo.GetByID(ctx, uuid)
	if err != nil {
		return fmt.Errorf("room not found")
	}

	if err := s.roomRepo.Update(ctx, uuid, &req); err != nil {
		return fmt.Errorf("failed to update room: %w", err)
	}

	return nil
}

// Delete deletes a room
func (s *RoomService) Delete(ctx context.Context, id string) error {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return fmt.Errorf("invalid room ID")
	}

	if err := s.roomRepo.Delete(ctx, uuid); err != nil {
		return fmt.Errorf("failed to delete room: %w", err)
	}

	return nil
}

// AddImage adds an image to a room
func (s *RoomService) AddImage(ctx context.Context, roomID string, imageURL, caption string, isPrimary bool) (*model.RoomImage, error) {
	uuid, err := uuid.Parse(roomID)
	if err != nil {
		return nil, fmt.Errorf("invalid room ID")
	}

	// Check if room exists
	_, err = s.roomRepo.GetByID(ctx, uuid)
	if err != nil {
		return nil, fmt.Errorf("room not found")
	}

	image := &model.RoomImage{
		RoomID:    uuid,
		ImageURL:  imageURL,
		Caption:   caption,
		IsPrimary: isPrimary,
	}

	if err := s.roomRepo.AddRoomImage(ctx, image); err != nil {
		return nil, fmt.Errorf("failed to add image: %w", err)
	}

	return image, nil
}

// DeleteImage deletes a room image
func (s *RoomService) DeleteImage(ctx context.Context, imageID string) error {
	uuid, err := uuid.Parse(imageID)
	if err != nil {
		return fmt.Errorf("invalid image ID")
	}

	if err := s.roomRepo.DeleteRoomImage(ctx, uuid); err != nil {
		return fmt.Errorf("failed to delete image: %w", err)
	}

	return nil
}

// GetRoomTypes returns available room types
func (s *RoomService) GetRoomTypes() []map[string]string {
	return []map[string]string{
		{"value": "standard", "label": "Standard Room", "description": "Kamar standar dengan fasilitas dasar"},
		{"value": "executive", "label": "Executive Room", "description": "Kamar eksekutif dengan fasilitas premium"},
		{"value": "large", "label": "Large Room", "description": "Kamar luas untuk 2-3 orang"},
	}
}

// GetStatuses returns available room statuses
func (s *RoomService) GetStatuses() []map[string]string {
	return []map[string]string{
		{"value": "available", "label": "Tersedia", "color": "green"},
		{"value": "full", "label": "Penuh", "color": "red"},
		{"value": "maintenance", "label": "Perbaikan", "color": "yellow"},
	}
}
