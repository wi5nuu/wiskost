package service

import (
	"context"
	"fmt"

	"github.com/google/uuid"
	"wiskost/internal/model"
	"wiskost/internal/repository"
)

// TestimonialService handles testimonial business logic
type TestimonialService struct {
	repo *repository.TestimonialRepository
}

// NewTestimonialService creates a new testimonial service
func NewTestimonialService(repo *repository.TestimonialRepository) *TestimonialService {
	return &TestimonialService{repo: repo}
}

// Create creates a new testimonial
func (s *TestimonialService) Create(ctx context.Context, req model.CreateTestimonialRequest) (*model.Testimonial, error) {
	testimonial := &model.Testimonial{
		Name:      req.Name,
		Role:      req.Role,
		Text:      req.Text,
		Rating:    req.Rating,
		AvatarURL: req.AvatarURL,
		IsActive:  true,
	}

	if err := s.repo.Create(ctx, testimonial); err != nil {
		return nil, fmt.Errorf("failed to create testimonial: %w", err)
	}

	return testimonial, nil
}

// GetByID gets a testimonial by ID
func (s *TestimonialService) GetByID(ctx context.Context, id string) (*model.Testimonial, error) {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return nil, fmt.Errorf("invalid testimonial ID")
	}

	testimonial, err := s.repo.GetByID(ctx, uuid)
	if err != nil {
		return nil, fmt.Errorf("testimonial not found")
	}

	return testimonial, nil
}

// List lists all testimonials
func (s *TestimonialService) List(ctx context.Context, onlyActive bool, page, limit int) ([]model.Testimonial, *model.PaginationMeta, error) {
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

	testimonials, total, err := s.repo.List(ctx, onlyActive, limit, offset)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to list testimonials: %w", err)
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

	return testimonials, meta, nil
}

// Update updates a testimonial
func (s *TestimonialService) Update(ctx context.Context, id string, req model.UpdateTestimonialRequest) error {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return fmt.Errorf("invalid testimonial ID")
	}

	// Check if testimonial exists
	_, err = s.repo.GetByID(ctx, uuid)
	if err != nil {
		return fmt.Errorf("testimonial not found")
	}

	if err := s.repo.Update(ctx, uuid, &req); err != nil {
		return fmt.Errorf("failed to update testimonial: %w", err)
	}

	return nil
}

// Delete deletes a testimonial
func (s *TestimonialService) Delete(ctx context.Context, id string) error {
	uuid, err := uuid.Parse(id)
	if err != nil {
		return fmt.Errorf("invalid testimonial ID")
	}

	if err := s.repo.Delete(ctx, uuid); err != nil {
		return fmt.Errorf("failed to delete testimonial: %w", err)
	}

	return nil
}
