package service

import (
	"context"
	"fmt"

	"github.com/google/uuid"
	"wiskost/internal/model"
	"wiskost/internal/repository"
)

// FAQService handles FAQ business logic
type FAQService struct {
	repo *repository.FAQRepository
}

// NewFAQService creates a new FAQ service
func NewFAQService(repo *repository.FAQRepository) *FAQService {
	return &FAQService{repo: repo}
}

// Create creates a new FAQ
func (s *FAQService) Create(ctx context.Context, req model.CreateFAQRequest) (*model.FAQ, error) {
	faq := &model.FAQ{
		Question: req.Question,
		Answer:   req.Answer,
		Category: req.Category,
		IsActive: true,
	}

	if err := s.repo.Create(ctx, faq); err != nil {
		return nil, fmt.Errorf("failed to create faq: %w", err)
	}

	return faq, nil
}

// GetByID gets a FAQ by ID
func (s *FAQService) GetByID(ctx context.Context, id string) (*model.FAQ, error) {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return nil, fmt.Errorf("invalid faq ID")
	}

	faq, err := s.repo.GetByID(ctx, uuid)
	if err != nil {
		return nil, fmt.Errorf("faq not found")
	}

	return faq, nil
}

// List lists all FAQs
func (s *FAQService) List(ctx context.Context, category string, onlyActive bool, page, limit int) ([]model.FAQ, *model.PaginationMeta, error) {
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

	faqs, total, err := s.repo.List(ctx, category, onlyActive, limit, offset)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to list faqs: %w", err)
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

	return faqs, meta, nil
}

// Update updates a FAQ
func (s *FAQService) Update(ctx context.Context, id string, req model.UpdateFAQRequest) error {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return fmt.Errorf("invalid faq ID")
	}

	// Check if faq exists
	_, err = s.repo.GetByID(ctx, uuid)
	if err != nil {
		return fmt.Errorf("faq not found")
	}

	if err := s.repo.Update(ctx, uuid, &req); err != nil {
		return fmt.Errorf("failed to update faq: %w", err)
	}

	return nil
}

// Delete deletes a FAQ
func (s *FAQService) Delete(ctx context.Context, id string) error {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return fmt.Errorf("invalid faq ID")
	}

	if err := s.repo.Delete(ctx, uuid); err != nil {
		return fmt.Errorf("failed to delete faq: %w", err)
	}

	return nil
}

// GetCategories returns available FAQ categories
func (s *FAQService) GetCategories() []map[string]string {
	return []map[string]string{
		{"value": "general", "label": "Umum"},
		{"value": "payment", "label": "Pembayaran"},
		{"value": "rules", "label": "Peraturan"},
		{"value": "facilities", "label": "Fasilitas"},
	}
}
