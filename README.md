# Lit Bloom Instructor Dashboard POC


## 📔 Table of Contents

- [Project Overview](#lit-bloom-instructor-dashboard-poc)
- [API Documentation](#api-documentation)
- [Configuration](#configuration)
- [Development Process](docs/DEVELOPING.md)
- [Deployment Process](docs/DEPLOYMENT.md)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [License](#license)

This project aims to develop an Instructor Dashboard that delivers daily insights to instructors, identifying students who may require additional support. These insights are derived from skill gaps observed in lesson activities.

It includes a React frontend and a Koa.js backend, and is managed via a comprehensive `Makefile` that serves as the primary entrypoint for all operations.

The application is containerized and designed to be compatible with both **Docker** and **Podman**.

---

## API Documentation

The backend application automatically generates an OpenAPI 3.1 specification, available at [backend/spec/openapi.json](backend/spec/openapi.json). This specification serves as the source for generating the frontend API client. Comprehensive API documentation is accessible by navigating to the backend application's `/doc` route in your browser.

## Configuration

The project uses environment variables for configuration, managed through a `.env` file. Before running or deploying the application:

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your specific configuration values:
   - **ECR_REGISTRY**: Your AWS ECR registry URL
   - **BACKEND_IMAGE_NAME** / **FRONTEND_IMAGE_NAME**: Docker image names
   - **IMAGE_TAG**: Version tag for Docker images
   - **VITE_API_URL**: Backend API URL for the frontend
   - **BACKEND_SERVICE_ARN** / **FRONTEND_SERVICE_ARN**: AWS App Runner service ARNs
   - **KNOWLEDGE_BASE_BUCKET**: S3 bucket name for knowledge base documents

The Makefile automatically loads these variables from `.env`, but they can still be overridden via command-line arguments:
```bash
make build-push-backend IMAGE_TAG=v1.2.3
```

## Tech Stack

This project is built on the following open source technologies.

### Backend
* [Ts.ED](https://tsed.dev/)
* [Koa.js](https://koajs.com/)

### Frontend
* [React](https://react.dev/)
* [Tailwind](https://tailwindcss.com/)

### Tools
* [Docker](https://www.docker.com/)
* [Typescript](https://www.typescriptlang.org/)
* [Playwright](https://playwright.dev/)
* [Vite](https://vite.dev/)

## Project Structure

```
/
├── backend/
│   ├── src/Server.ts               # Main Server app entry point
│   ├── package.json                # node.js dependencies
|   ├── Dockerfile                  # Dockerfile for the backend
├── frontend/
│   ├── src/
│   │   ├── App.tsx                 # Main React component
│   │   └── App.css                 # CSS styles
│   ├── package.json                # Frontend dependencies
|   ├── Dockerfile                  # Dockerfile for the frontend
├── docs/                           # Supporting documentation for this project
├── .env.example                    # Example environment variables template
├── .env                            # Local environment variables (not in git)
├── apprunner-backend.json          # App Runner configuration for the backend
├── apprunner-frontend.json         # App Runner configuration for the frontend
├── iam-policy.json                 # IAM policy required for App Runner access to Bedrock/ECR
├── docker-compose.yml              # Docker compose file to run the front end and back end, in Docker containers, locally
├── Makefile                        # Entrypoint for all development and deployment commands
└── README.md                       # Project documentation (this file)
```

# License

Distrubuted under the Apache 2.0 License.  See [LICENSE](LICENSE) for more information.