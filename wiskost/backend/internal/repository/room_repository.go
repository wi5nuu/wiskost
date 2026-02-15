package repository

import (
	"context"
	"fmt"
	"strings"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"wiskost/internal/model"
)

// RoomRepository handles room data access
type RoomRepository struct {
	db *sqlx.DB
}

// NewRoomRepository creates a new room repository
func NewRoomRepository(db *sqlx.DB) *RoomRepository {
	return &RoomRepository{db: db}
}

// Create creates a new room
func (r *RoomRepository) Create(ctx context.Context, room *model.Room) error {
	query := `
		INSERT INTO rooms (name, slug, description, room_type, price_per_month, size_sqm, 
			occupancy_limit, status, facilities, sort_order, is_active)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
		RETURNING id, created_at, updated_at
	`

	// Generate slug from name
	slug := strings.ToLower(strings.ReplaceAll(room.Name, " ", "-"))
	
	err := r.db.QueryRowxContext(ctx, query,
		room.Name, slug, room.Description, room.RoomType, room.PricePerMonth,
		room.SizeSqm, room.OccupancyLimit, room.Status, 
		pqArray(room.Facilities), room.SortOrder, room.IsActive,
	).Scan(&room.ID, &room.CreatedAt, &room.UpdatedAt)

	if err != nil {
		return fmt.Errorf("failed to create room: %w", err)
	}

	return nil
}

// GetByID gets a room by ID with its images
func (r *RoomRepository) GetByID(ctx context.Context, id uuid.UUID) (*model.Room, error) {
	room := &model.Room{}
	query := `
		SELECT id, name, slug, description, room_type, price_per_month, size_sqm,
			occupancy_limit, status, facilities, sort_order, is_active, created_at, updated_at
		FROM rooms WHERE id = $1
	`

	err := r.db.GetContext(ctx, room, query, id)
	if err != nil {
		return nil, fmt.Errorf("failed to get room: %w", err)
	}

	// Load images
	images, err := r.GetRoomImages(ctx, id)
	if err != nil {
		return nil, err
	}
	room.Images = images

	return room, nil
}

// GetBySlug gets a room by slug with its images
func (r *RoomRepository) GetBySlug(ctx context.Context, slug string) (*model.Room, error) {
	room := &model.Room{}
	query := `
		SELECT id, name, slug, description, room_type, price_per_month, size_sqm,
			occupancy_limit, status, facilities, sort_order, is_active, created_at, updated_at
		FROM rooms WHERE slug = $1 AND is_active = true
	`

	err := r.db.GetContext(ctx, room, query, slug)
	if err != nil {
		return nil, fmt.Errorf("failed to get room: %w", err)
	}

	// Load images
	images, err := r.GetRoomImages(ctx, room.ID)
	if err != nil {
		return nil, err
	}
	room.Images = images

	return room, nil
}

// List lists all active rooms with optional filtering
func (r *RoomRepository) List(ctx context.Context, roomType string, status string, limit, offset int) ([]model.Room, int, error) {
	var conditions []string
	var args []interface{}
	argCount := 1

	conditions = append(conditions, "is_active = true")

	if roomType != "" {
		conditions = append(conditions, fmt.Sprintf("room_type = $%d", argCount))
		args = append(args, roomType)
		argCount++
	}

	if status != "" {
		conditions = append(conditions, fmt.Sprintf("status = $%d", argCount))
		args = append(args, status)
		argCount++
	}

	whereClause := ""
	if len(conditions) > 0 {
		whereClause = "WHERE " + strings.Join(conditions, " AND ")
	}

	// Count total
	countQuery := "SELECT COUNT(*) FROM rooms " + whereClause
	var total int
	if err := r.db.GetContext(ctx, &total, countQuery, args...); err != nil {
		return nil, 0, fmt.Errorf("failed to count rooms: %w", err)
	}

	// Get rooms
	query := fmt.Sprintf(`
		SELECT id, name, slug, description, room_type, price_per_month, size_sqm,
			occupancy_limit, status, facilities, sort_order, is_active, created_at, updated_at
		FROM rooms %s
		ORDER BY sort_order ASC, created_at DESC
		LIMIT $%d OFFSET $%d
	`, whereClause, argCount, argCount+1)

	args = append(args, limit, offset)

	var rooms []model.Room
	if err := r.db.SelectContext(ctx, &rooms, query, args...); err != nil {
		return nil, 0, fmt.Errorf("failed to list rooms: %w", err)
	}

	// Load images for each room
	for i := range rooms {
		images, err := r.GetRoomImages(ctx, rooms[i].ID)
		if err != nil {
			return nil, 0, err
		}
		rooms[i].Images = images
	}

	return rooms, total, nil
}

// Update updates a room
func (r *RoomRepository) Update(ctx context.Context, id uuid.UUID, updates *model.UpdateRoomRequest) error {
	var setParts []string
	var args []interface{}
	argCount := 1

	if updates.Name != "" {
		setParts = append(setParts, fmt.Sprintf("name = $%d", argCount))
		args = append(args, updates.Name)
		argCount++
		// Update slug when name changes
		slug := strings.ToLower(strings.ReplaceAll(updates.Name, " ", "-"))
		setParts = append(setParts, fmt.Sprintf("slug = $%d", argCount))
		args = append(args, slug)
		argCount++
	}
	if updates.Description != "" {
		setParts = append(setParts, fmt.Sprintf("description = $%d", argCount))
		args = append(args, updates.Description)
		argCount++
	}
	if updates.RoomType != "" {
		setParts = append(setParts, fmt.Sprintf("room_type = $%d", argCount))
		args = append(args, updates.RoomType)
		argCount++
	}
	if updates.PricePerMonth > 0 {
		setParts = append(setParts, fmt.Sprintf("price_per_month = $%d", argCount))
		args = append(args, updates.PricePerMonth)
		argCount++
	}
	if updates.SizeSqm > 0 {
		setParts = append(setParts, fmt.Sprintf("size_sqm = $%d", argCount))
		args = append(args, updates.SizeSqm)
		argCount++
	}
	if updates.OccupancyLimit > 0 {
		setParts = append(setParts, fmt.Sprintf("occupancy_limit = $%d", argCount))
		args = append(args, updates.OccupancyLimit)
		argCount++
	}
	if updates.Status != "" {
		setParts = append(setParts, fmt.Sprintf("status = $%d", argCount))
		args = append(args, updates.Status)
		argCount++
	}
	if updates.Facilities != nil {
		setParts = append(setParts, fmt.Sprintf("facilities = $%d", argCount))
		args = append(args, pqArray(updates.Facilities))
		argCount++
	}
	if updates.IsActive != nil {
		setParts = append(setParts, fmt.Sprintf("is_active = $%d", argCount))
		args = append(args, *updates.IsActive)
		argCount++
	}

	if len(setParts) == 0 {
		return fmt.Errorf("no fields to update")
	}

	query := fmt.Sprintf("UPDATE rooms SET %s WHERE id = $%d",
		strings.Join(setParts, ", "), argCount)
	args = append(args, id)

	_, err := r.db.ExecContext(ctx, query, args...)
	if err != nil {
		return fmt.Errorf("failed to update room: %w", err)
	}

	return nil
}

// Delete soft deletes a room (sets is_active to false)
func (r *RoomRepository) Delete(ctx context.Context, id uuid.UUID) error {
	query := "UPDATE rooms SET is_active = false WHERE id = $1"
	_, err := r.db.ExecContext(ctx, query, id)
	if err != nil {
		return fmt.Errorf("failed to delete room: %w", err)
	}
	return nil
}

// AddRoomImage adds an image to a room
func (r *RoomRepository) AddRoomImage(ctx context.Context, image *model.RoomImage) error {
	query := `
		INSERT INTO room_images (room_id, image_url, caption, is_primary, sort_order)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, created_at
	`

	// If this is primary, unset other primary images
	if image.IsPrimary {
		_, err := r.db.ExecContext(ctx, 
			"UPDATE room_images SET is_primary = false WHERE room_id = $1", 
			image.RoomID)
		if err != nil {
			return fmt.Errorf("failed to update primary images: %w", err)
		}
	}

	return r.db.QueryRowxContext(ctx, query,
		image.RoomID, image.ImageURL, image.Caption, image.IsPrimary, image.SortOrder,
	).Scan(&image.ID, &image.CreatedAt)
}

// GetRoomImages gets all images for a room
func (r *RoomRepository) GetRoomImages(ctx context.Context, roomID uuid.UUID) ([]model.RoomImage, error) {
	query := `
		SELECT id, room_id, image_url, caption, is_primary, sort_order, created_at
		FROM room_images
		WHERE room_id = $1
		ORDER BY is_primary DESC, sort_order ASC, created_at DESC
	`

	var images []model.RoomImage
	err := r.db.SelectContext(ctx, &images, query, roomID)
	if err != nil {
		return nil, fmt.Errorf("failed to get room images: %w", err)
	}

	return images, nil
}

// DeleteRoomImage deletes a room image
func (r *RoomRepository) DeleteRoomImage(ctx context.Context, imageID uuid.UUID) error {
	query := "DELETE FROM room_images WHERE id = $1"
	_, err := r.db.ExecContext(ctx, query, imageID)
	if err != nil {
		return fmt.Errorf("failed to delete room image: %w", err)
	}
	return nil
}

// Helper function for PostgreSQL arrays
func pqArray(arr []string) interface{} {
	if arr == nil {
		return "{}"
	}
	return "{" + strings.Join(arr, ",") + "}"
}
