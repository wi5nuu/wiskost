package repository

import (
	"context"
	"fmt"
	"strings"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"wiskost/internal/model"
)

// TestimonialRepository handles testimonial data access
type TestimonialRepository struct {
	db *sqlx.DB
}

// NewTestimonialRepository creates a new testimonial repository
func NewTestimonialRepository(db *sqlx.DB) *TestimonialRepository {
	return &TestimonialRepository{db: db}
}

// Create creates a new testimonial
func (r *TestimonialRepository) Create(ctx context.Context, testimonial *model.Testimonial) error {
	query := `
		INSERT INTO testimonials (name, role, text, rating, avatar_url, sort_order, is_active)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id, created_at, updated_at
	`

	return r.db.QueryRowxContext(ctx, query,
		testimonial.Name, testimonial.Role, testimonial.Text, testimonial.Rating,
		testimonial.AvatarURL, testimonial.SortOrder, testimonial.IsActive,
	).Scan(&testimonial.ID, &testimonial.CreatedAt, &testimonial.UpdatedAt)
}

// GetByID gets a testimonial by ID
func (r *TestimonialRepository) GetByID(ctx context.Context, id uuid.UUID) (*model.Testimonial, error) {
	testimonial := &model.Testimonial{}
	query := `
		SELECT id, name, role, text, rating, avatar_url, is_active, sort_order, created_at, updated_at
		FROM testimonials WHERE id = $1
	`

	err := r.db.GetContext(ctx, testimonial, query, id)
	if err != nil {
		return nil, fmt.Errorf("failed to get testimonial: %w", err)
	}

	return testimonial, nil
}

// List lists all active testimonials
func (r *TestimonialRepository) List(ctx context.Context, onlyActive bool, limit, offset int) ([]model.Testimonial, int, error) {
	var whereClause string
	if onlyActive {
		whereClause = "WHERE is_active = true"
	}

	// Count total
	countQuery := "SELECT COUNT(*) FROM testimonials " + whereClause
	var total int
	if err := r.db.GetContext(ctx, &total, countQuery); err != nil {
		return nil, 0, fmt.Errorf("failed to count testimonials: %w", err)
	}

	// Get testimonials
	query := fmt.Sprintf(`
		SELECT id, name, role, text, rating, avatar_url, is_active, sort_order, created_at, updated_at
		FROM testimonials %s
		ORDER BY sort_order ASC, created_at DESC
		LIMIT $1 OFFSET $2
	`, whereClause)

	var testimonials []model.Testimonial
	if err := r.db.SelectContext(ctx, &testimonials, query, limit, offset); err != nil {
		return nil, 0, fmt.Errorf("failed to list testimonials: %w", err)
	}

	return testimonials, total, nil
}

// Update updates a testimonial
func (r *TestimonialRepository) Update(ctx context.Context, id uuid.UUID, updates *model.UpdateTestimonialRequest) error {
	var setParts []string
	var args []interface{}
	argCount := 1

	if updates.Name != "" {
		setParts = append(setParts, fmt.Sprintf("name = $%d", argCount))
		args = append(args, updates.Name)
		argCount++
	}
	if updates.Role != "" {
		setParts = append(setParts, fmt.Sprintf("role = $%d", argCount))
		args = append(args, updates.Role)
		argCount++
	}
	if updates.Text != "" {
		setParts = append(setParts, fmt.Sprintf("text = $%d", argCount))
		args = append(args, updates.Text)
		argCount++
	}
	if updates.Rating > 0 {
		setParts = append(setParts, fmt.Sprintf("rating = $%d", argCount))
		args = append(args, updates.Rating)
		argCount++
	}
	if updates.AvatarURL != "" {
		setParts = append(setParts, fmt.Sprintf("avatar_url = $%d", argCount))
		args = append(args, updates.AvatarURL)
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

	query := fmt.Sprintf("UPDATE testimonials SET %s WHERE id = $%d",
		strings.Join(setParts, ", "), argCount)
	args = append(args, id)

	_, err := r.db.ExecContext(ctx, query, args...)
	if err != nil {
		return fmt.Errorf("failed to update testimonial: %w", err)
	}

	return nil
}

// Delete soft deletes a testimonial
func (r *TestimonialRepository) Delete(ctx context.Context, id uuid.UUID) error {
	query := "UPDATE testimonials SET is_active = false WHERE id = $1"
	_, err := r.db.ExecContext(ctx, query, id)
	if err != nil {
		return fmt.Errorf("failed to delete testimonial: %w", err)
	}
	return nil
}
