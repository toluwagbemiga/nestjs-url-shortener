# NestJS URL Shortener Backend

A NestJS-based URL shortener API with TypeScript support.

## Features

- URL shortening with random short codes
- Click tracking and analytics
- Optional expiration dates
- In-memory storage (easily extensible to database)
- RESTful API endpoints
- CORS enabled for frontend integration
- Input validation with class-validator

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3001`

## API Endpoints

- `GET /api/v1/urls` - List all URLs
- `POST /api/v1/urls` - Create a new short URL
- `GET /api/v1/urls/{shortCode}` - Get URL details
- `GET /api/v1/urls/{shortCode}/stats` - Get URL statistics
- `GET /{shortCode}` - Redirect to original URL

## Request/Response Format

### Create URL
```json
POST /api/v1/urls
{
  "originalUrl": "https://example.com/very-long-url",
  "expiresAt": "2024-12-31T23:59:59Z" // optional
}
```

### Response Format
```json
{
  "success": true,
  "data": {
    "id": 1,
    "originalUrl": "https://example.com/very-long-url",
    "shortCode": "abc123",
    "shortUrl": "http://localhost:3001/abc123",
    "clicks": 0,
    "expiresAt": "2024-12-31T23:59:59Z",
    "createdAt": "2024-01-06T10:00:00Z"
  }
}
```

## Development

- `npm run start` - Start production server
- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run test` - Run tests

## Architecture

- **Controller**: Handles HTTP requests and responses
- **Service**: Contains business logic for URL operations
- **Entity**: Defines the URL data structure
- **DTO**: Data Transfer Objects for request validation