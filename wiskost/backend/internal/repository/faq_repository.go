package repository

import (
	"context"
	"fmt"
	"strings"

	"github.com/google/uuid"
	"github.com/jmoiron/sqlx"
	"wiskost/internal/model"
)

// FAQRepository handles FAQ data access
type FAQRepository struct {
	db *sqlx.DB
}

// NewFAQRepository creates a new FAQ repository
func NewFAQRepository(db *sqlx.DB) *FAQRepository {
	return &FAQRepository{db: db}
}

// Create creates a new FAQ
func (r *FAQRepository) Create(ctx context.Context, faq *model.FAQ) error {
	query := `
		INSERT INTO faqs (question, answer, category, sort_order, is_active)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, created_at, updated_at
	`

	return r.db.QueryRowxContext(ctx, query,
		faq.Question, faq.Answer, faq.Category, faq.SortOrder, faq.IsActive,
	).Scan(&faq.ID, &faq.CreatedAt, &faq.UpdatedAt)
}

// GetByID gets a FAQ by ID
func (r *FAQRepository) GetByID(ctx context.Context, id uuid.UUID) (*model.FAQ, error) {
	faq := &model.FAQ{}
	query := `
		SELECT id, question, answer, category, is_active, sort_order, created_at, updated_at
		FROM faqs WHERE id = $1
	`

	err := r.db.GetContext(ctx, faq, query, id)
	if err != nil {
		return nil, fmt.Errorf("failed to get faq: %w", err)
	}

	return faq, nil
}

// List lists all active FAQs
func (r *FAQRepository) List(ctx context.Context, category string, onlyActive bool, limit, offset int) ([]model.FAQ, int, error) {
	var conditions []string
	var args []interface{}
	argCount := 1

	if onlyActive {
		conditions = append(conditions, "is_active = true")
	}

	if category != "" {
		conditions = append(conditions, fmt.Sprintf("category = $%d", argCount))
		args = append(args, category)
		argCount++
	}

	whereClause := ""
	if len(conditions) > 0 {
		whereClause = "WHERE " + strings.Join(conditions, " AND ")
	}

	// Count total
	countQuery := "SELECT COUNT(*) FROM faqs " + whereClause
	var total int
	if err := r.db.GetContext(ctx, &total, countQuery, args[:argCount-1]...); err != nil {
		return nil, 0, fmt.Errorf("failed to count faqs: %w", err)
	}

	// Get FAQs
	query := fmt.Sprintf(`
		SELECT id, question, answer, category, is_active, sort_order, created_at, updated_at
		FROM faqs %s
		ORDER BY sort_order ASC, created_at DESC
		LIMIT $%d OFFSET $%d
	`, whereClause, argCount, argCount+1)

	args = append(args, limit, offset)

	var faqs []model.FAQ
	if err := r.db.SelectContext(ctx, &faqs, query, args...); err != nil {
		return nil, 0, fmt.Errorf("failed to list faqs: %w", err)
	}

	return faqs, total, nil
}

// Update updates a FAQ
func (r *FAQRepository) Update(ctx context.Context, id uuid.UUID, updates *model.UpdateFAQRequest) error {
	var setParts []string
	var args []interface{}
	argCount := 1

	if updates.Question != "" {
		setParts = append(setParts, fmt.Sprintf("question = $%d", argCount))
		args = append(args, updates.Question)
		argCount++
	}
	if updates.Answer != "" {
		setParts = append(setParts, fmt.Sprintf("answer = $%d", argCount))
		args = append(args, updates.Answer)
		argCount++
	}
	if updates.Category != "" {
		setParts = append(setParts, fmt.Sprintf("category = $%d", argCount))
		args = append(args, updates.Category)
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

	query := fmt.Sprintf("UPDATE faqs SET %s WHERE id = $%d",
		strings.Join(setParts, ", "), argCount)
	args = append(args, id)

	_, err := r.db.ExecContext(ctx, query, args...)
	if err != nil {
		return fmt.Errorf("failed to update faq: %w", err)
	}

	return nil
}

// Delete soft deletes a FAQ
func (r *FAQRepository) Delete(ctx context.Context, id uuid.UUID) error {
	query := "UPDATE faqs SET is_active = false WHERE id = $1"
	_, err := r.db.ExecContext(ctx, query, id)
	if err != nil {
		return fmt.Errorf("failed to delete faq: %w", err)
	}
	return nil
}
