# Signature Service

A lightweight microservice for generating and validating digital signatures for documents and payloads.

## Features

- Generate secure signatures using configurable algorithms
- Validate payloads against stored or incoming signatures
- Supports JSON payload signing
- Designed for easy integration with automation workflows

## Getting Started

### Prerequisites

- Node.js 18+ or compatible runtime
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/Jesus24-Dev/signature-service.git 
cd signature-service
```

2. Install dependencies

```bash
npm install
```

### Configuration

Create a `.env` file or configure environment variables for the service.

Example variables:

```env
PORT=3000
SIGNATURE_SECRET=your-secret-key
SIGNATURE_ALGORITHM=HS256
```

## Usage

Start the service:

```bash
npm start
```

The service will run on the configured port (default `3000`).

## API

### POST /sign

Request body:

```json
{
  "payload": {
    "data": "value"
  }
}
```

Response:

```json
{
  "signature": "..."
}
```

### POST /verify

Request body:

```json
{
  "payload": {
    "data": "value"
  },
  "signature": "..."
}
```

Response:

```json
{
  "valid": true
}
```

## Development

Run tests and linting:

```bash
npm test
npm run lint
```

## Contributing

- Fork the repo
- Create a feature branch
- Submit a pull request with a clear description

## License

Specify license information here.
