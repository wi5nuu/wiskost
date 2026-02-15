.PHONY: build run test migrate migrate-up migrate-down clean

# Build the application
build:
	go build -o bin/wiskost cmd/main.go

# Run the application
run:
	go run cmd/main.go

# Run tests
test:
	go test -v ./...

# Database migrations
migrate-up:
	psql $(DATABASE_URL) -f migrations/001_init_schema.sql

# Clean build artifacts
clean:
	rm -rf bin/

# Install dependencies
deps:
	go mod download
	go mod tidy

# Development mode with hot reload (requires air)
dev:
	air

# Docker commands
docker-build:
	docker build -t wiskost-backend .

docker-run:
	docker run -p 8080:8080 --env-file .env wiskost-backend
