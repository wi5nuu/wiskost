package model

import (
	"time"

	"github.com/google/uuid"
)

// User represents an admin user
type User struct {
	ID           uuid.UUID `json:"id" db:"id"`
	Username     string    `json:"username" db:"username"`
	Email        string    `json:"email" db:"email"`
	PasswordHash string    `json:"-" db:"password_hash"`
	FullName     string    `json:"full_name" db:"full_name"`
	Role         string    `json:"role" db:"role"`
	IsActive     bool      `json:"is_active" db:"is_active"`
	LastLogin    *time.Time `json:"last_login,omitempty" db:"last_login"`
	CreatedAt    time.Time `json:"created_at" db:"created_at"`
	UpdatedAt    time.Time `json:"updated_at" db:"updated_at"`
}

// Room represents a boarding room
type Room struct {
	ID              uuid.UUID `json:"id" db:"id"`
	Name            string    `json:"name" db:"name"`
	Slug            string    `json:"slug" db:"slug"`
	Description     string    `json:"description" db:"description"`
	RoomType        string    `json:"room_type" db:"room_type"`
	PricePerMonth   float64   `json:"price_per_month" db:"price_per_month"`
	SizeSqm         int       `json:"size_sqm" db:"size_sqm"`
	OccupancyLimit  int       `json:"occupancy_limit" db:"occupancy_limit"`
	Status          string    `json:"status" db:"status"`
	Facilities      []string  `json:"facilities" db:"facilities"`
	SortOrder       int       `json:"sort_order" db:"sort_order"`
	IsActive        bool      `json:"is_active" db:"is_active"`
	CreatedAt       time.Time `json:"created_at" db:"created_at"`
	UpdatedAt       time.Time `json:"updated_at" db:"updated_at"`
	Images          []RoomImage `json:"images,omitempty"`
}

// RoomImage represents an image of a room
type RoomImage struct {
	ID         uuid.UUID `json:"id" db:"id"`
	RoomID     uuid.UUID `json:"room_id" db:"room_id"`
	ImageURL   string    `json:"image_url" db:"image_url"`
	Caption    string    `json:"caption" db:"caption"`
	IsPrimary  bool      `json:"is_primary" db:"is_primary"`
	SortOrder  int       `json:"sort_order" db:"sort_order"`
	CreatedAt  time.Time `json:"created_at" db:"created_at"`
}

// Facility represents a facility/amenity
type Facility struct {
	ID          uuid.UUID `json:"id" db:"id"`
	Name        string    `json:"name" db:"name"`
	Icon        string    `json:"icon" db:"icon"`
	Description string    `json:"description" db:"description"`
	Category    string    `json:"category" db:"category"`
	IsActive    bool      `json:"is_active" db:"is_active"`
	SortOrder   int       `json:"sort_order" db:"sort_order"`
	CreatedAt   time.Time `json:"created_at" db:"created_at"`
}

// Testimonial represents a tenant review
type Testimonial struct {
	ID        uuid.UUID `json:"id" db:"id"`
	Name      string    `json:"name" db:"name"`
	Role      string    `json:"role" db:"role"`
	Text      string    `json:"text" db:"text"`
	Rating    int       `json:"rating" db:"rating"`
	AvatarURL string    `json:"avatar_url" db:"avatar_url"`
	IsActive  bool      `json:"is_active" db:"is_active"`
	SortOrder int       `json:"sort_order" db:"sort_order"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	UpdatedAt time.Time `json:"updated_at" db:"updated_at"`
}

// FAQ represents a frequently asked question
type FAQ struct {
	ID        uuid.UUID `json:"id" db:"id"`
	Question  string    `json:"question" db:"question"`
	Answer    string    `json:"answer" db:"answer"`
	Category  string    `json:"category" db:"category"`
	IsActive  bool      `json:"is_active" db:"is_active"`
	SortOrder int       `json:"sort_order" db:"sort_order"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	UpdatedAt time.Time `json:"updated_at" db:"updated_at"`
}

// GalleryImage represents a gallery image
type GalleryImage struct {
	ID         uuid.UUID `json:"id" db:"id"`
	ImageURL   string    `json:"image_url" db:"image_url"`
	Caption    string    `json:"caption" db:"caption"`
	Category   string    `json:"category" db:"category"`
	IsActive   bool      `json:"is_active" db:"is_active"`
	SortOrder  int       `json:"sort_order" db:"sort_order"`
	CreatedAt  time.Time `json:"created_at" db:"created_at"`
}

// Setting represents a site setting
type Setting struct {
	ID          uuid.UUID `json:"id" db:"id"`
	Key         string    `json:"key" db:"key"`
	Value       string    `json:"value" db:"value"`
	Description string    `json:"description" db:"description"`
	UpdatedAt   time.Time `json:"updated_at" db:"updated_at"`
}

// Request/Response types

type LoginRequest struct {
	Username string `json:"username" binding:"required"`
	Password string `json:"password" binding:"required"`
}

type LoginResponse struct {
	Token string `json:"token"`
	User  User   `json:"user"`
}

type CreateRoomRequest struct {
	Name           string   `json:"name" binding:"required"`
	Description    string   `json:"description"`
	RoomType       string   `json:"room_type" binding:"required,oneof=standard executive large"`
	PricePerMonth  float64  `json:"price_per_month" binding:"required,gt=0"`
	SizeSqm        int      `json:"size_sqm"`
	OccupancyLimit int      `json:"occupancy_limit"`
	Facilities     []string `json:"facilities"`
}

type UpdateRoomRequest struct {
	Name           string   `json:"name"`
	Description    string   `json:"description"`
	RoomType       string   `json:"room_type" binding:"omitempty,oneof=standard executive large"`
	PricePerMonth  float64  `json:"price_per_month"`
	SizeSqm        int      `json:"size_sqm"`
	OccupancyLimit int      `json:"occupancy_limit"`
	Status         string   `json:"status" binding:"omitempty,oneof=available full maintenance"`
	Facilities     []string `json:"facilities"`
	IsActive       *bool    `json:"is_active"`
}

type CreateTestimonialRequest struct {
	Name      string `json:"name" binding:"required"`
	Role      string `json:"role"`
	Text      string `json:"text" binding:"required"`
	Rating    int    `json:"rating" binding:"required,min=1,max=5"`
	AvatarURL string `json:"avatar_url"`
}

type UpdateTestimonialRequest struct {
	Name      string `json:"name"`
	Role      string `json:"role"`
	Text      string `json:"text"`
	Rating    int    `json:"rating" binding:"omitempty,min=1,max=5"`
	AvatarURL string `json:"avatar_url"`
	IsActive  *bool  `json:"is_active"`
}

type CreateFAQRequest struct {
	Question string `json:"question" binding:"required"`
	Answer   string `json:"answer" binding:"required"`
	Category string `json:"category"`
}

type UpdateFAQRequest struct {
	Question string `json:"question"`
	Answer   string `json:"answer"`
	Category string `json:"category"`
	IsActive *bool  `json:"is_active"`
}

type APIResponse struct {
	Success bool        `json:"success"`
	Message string      `json:"message,omitempty"`
	Data    interface{} `json:"data,omitempty"`
	Error   string      `json:"error,omitempty"`
}

type ListResponse struct {
	Success bool        `json:"success"`
	Data    interface{} `json:"data"`
	Meta    PaginationMeta `json:"meta"`
}

type PaginationMeta struct {
	Total  int `json:"total"`
	Page   int `json:"page"`
	Limit  int `json:"limit"`
	Pages  int `json:"pages"`
}
