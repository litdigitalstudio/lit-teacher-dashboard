# Makefile for Dashboard Demo Application
#
# This Makefile provides a set of commands to simplify the development,
# testing, and deployment of the application.

# Use bash for all shell commands
SHELL := /bin/bash

# ==============================================================================
# ENVIRONMENT VARIABLES
# ==============================================================================
# Load environment variables from .env file if it exists
ifneq (,$(wildcard ./.env))
    include .env
    export
endif

# ==============================================================================
# CONTAINER ENGINE DETECTION
# ==============================================================================
# Automatically detect if podman is available, otherwise default to docker.
# This can be overridden by setting CONTAINER_CLI, e.g., make build CONTAINER_CLI=docker
CONTAINER_CLI := docker
ifneq ($(shell command -v podman),)
	CONTAINER_CLI := podman
endif

# Set compose command based on the detected engine
ifeq ($(CONTAINER_CLI),podman)
	COMPOSE_CLI := $(CONTAINER_CLI) compose
else
	COMPOSE_CLI := docker compose
endif

# ==============================================================================
# CONFIGURABLE VARIABLES
# ==============================================================================
# These variables are loaded from .env file (if present) and can be overridden 
# from the command line, e.g., make build-push-backend ECR_REGISTRY=...
# Copy .env.example to .env and customize for your environment.

# Container Registry Configuration
ECR_REGISTRY ?= 1234567890.dkr.ecr.us-east-1.amazonaws.com/demo-dashboard
BACKEND_IMAGE_NAME ?= dashboard-demo-backend
FRONTEND_IMAGE_NAME ?= dashboard-demo-frontend
IMAGE_TAG ?= latest

# Frontend Build Configuration
VITE_API_URL ?= https://1234567890.us-east-1.awsapprunner.com

# App Runner Service Configuration
BACKEND_SERVICE_NAME ?= dashboard-demo-backend
FRONTEND_SERVICE_NAME ?= dashboard-demo-frontend
BACKEND_SERVICE_ARN ?= arn:aws:apprunner:us-east-1:1234567890:service/dashboard-demo-backend/1234567890
FRONTEND_SERVICE_ARN ?= arn:aws:apprunner:us-east-1:1234567890:service/dashboard-demo-frontend/1234567890

# Directory Configuration
COMPOSE_FILE ?= docker-compose.yml
FRONTEND_DIR ?= frontend
BACKEND_DIR ?= backend


# Default target
.DEFAULT_GOAL := help

# Phony targets (targets that don't represent files)
.PHONY: help install install-backend install-frontend run-local run-backend-local run-frontend-local compose-up compose-down clean build-push-backend build-push-frontend create-aws-backend update-aws-backend create-aws-frontend update-aws-frontend start-deployment-backend start-deployment-frontend sync-kb-source

help:
	@echo "Usage: make [target]"
	@echo ""
	@echo "Configuration: Variables are loaded from .env file (copy .env.example to start)"
	@echo "Detected Container CLI: $(CONTAINER_CLI)"
	@echo ""
	@echo "Targets:"
	@echo "  install                   Install all dependencies for backend and frontend"
	@echo "  install-backend           Install all dependencies for backend"
	@echo "  install-frontend          Install all dependencies for frontend"
	@echo "  run-local                 Instructions to run the app locally"
	@echo "  run-backend-local         Run the backend server directly"
	@echo "  run-frontend-local        Run the frontend React development server"
	@echo "  compose-up                Start the application using Docker/Podman Compose"
	@echo "  compose-down              Stop the application's Docker/Podman Compose containers"
	@echo "  build-push-backend        Build and push the backend Docker image to ECR"
	@echo "  build-push-frontend       Build and push the frontend Docker image to ECR"
	@echo "  create-aws-backend        Create the backend App Runner service"
	@echo "  update-aws-backend        Update the backend App Runner service"
	@echo "  create-aws-frontend       Create the frontend App Runner service"
	@echo "  update-aws-frontend       Update the frontend App Runner service"
	@echo "  start-deployment-backend  Manually trigger a deployment for the backend service"
	@echo "  start-deployment-frontend Manually trigger a deployment for the frontend service"
	@echo "  clean                     Remove generated files (node_modules, .venv, etc.)"
	@echo "  sync-kb-source            Sync local docs to S3 knowledge base bucket"

# ==============================================================================
# INSTALLATION
# ==============================================================================
install: install-backend install-frontend

install-backend:
	@echo ">>> Installing backend dependencies..."
	npm install --prefix=$(BACKEND_DIR)

install-frontend:
	@echo ">>> Installing frontend dependencies..."
	npm install --prefix=$(FRONTEND_DIR)

# ==============================================================================
# LOCAL DEVELOPMENT
# ==============================================================================
run-local:
	@echo "To run the application locally, open two separate terminal windows:"
	@echo "1. In the first terminal, run: make run-backend-local"
	@echo "2. In the second terminal, run: make run-frontend-local"

run-backend-local: install-backend
	@echo ">>> Starting backend server on http://localhost:8083"
	@cd $(BACKEND_DIR) && npm start

run-frontend-local: install-frontend
	@echo ">>> Starting frontend React dev server on http://localhost:5173"
	@cd $(FRONTEND_DIR) && VITE_API_URL=http://localhost:8083 npm run dev

run-frontend-genspec:
	@echo ">>> Generating frontend API client from OpenAPI spec"
	npm run openapi-ts --prefix=$(FRONTEND_DIR)

run-local-migrate:
	@echo ">>> Running database migrations for local development"
	@cd $(BACKEND_DIR) && DATABASE_URL=postgres://litdemodbuser:litdemodbpass@localhost:5432/litdemo npm run migrate:up

run-format:
	@echo ">>> Formatting backend and frontend code with Prettier"
	npm run test:lint:fix --prefix=$(BACKEND_DIR)
	npm run prettier --prefix=$(FRONTEND_DIR)

# ==============================================================================
# UNIT TESTS
# ==============================================================================

test-backend:
	@echo ">>> Running backend unit tests..."
	npm test --prefix=$(BACKEND_DIR)

test-frontend:
	@echo ">>> Running frontend unit tests..."
	npm test --prefix=$(FRONTEND_DIR)

# ==============================================================================
# CONTAINER COMPOSE
# ==============================================================================
compose-up:
	@echo ">>> Starting application with $(COMPOSE_CLI)..."
	@$(COMPOSE_CLI) -f $(COMPOSE_FILE) up --build

compose-down:
	@echo ">>> Stopping Compose containers..."
	@$(COMPOSE_CLI) -f $(COMPOSE_FILE) down

# ==============================================================================
# AWS DEPLOYMENT
# ==============================================================================
build-push-backend: install-backend
	@echo ">>> Building and pushing backend Docker image to $(ECR_REGISTRY)/$(BACKEND_IMAGE_NAME):$(IMAGE_TAG)..."
	@cd $(BACKEND_DIR) && $(CONTAINER_CLI) build \
		--platform linux/amd64 \
		--label com.docker.compose.project=lit-bloom-dashboard-demo \
		-t $(ECR_REGISTRY)/$(BACKEND_IMAGE_NAME):$(IMAGE_TAG) \
		-f Dockerfile .
	@$(CONTAINER_CLI) push $(ECR_REGISTRY)/$(BACKEND_IMAGE_NAME):$(IMAGE_TAG)

build-push-frontend: install-frontend
	@echo ">>> Building and pushing frontend Docker image to $(ECR_REGISTRY)/$(FRONTEND_IMAGE_NAME):$(IMAGE_TAG)..."
	@cd $(FRONTEND_DIR) && $(CONTAINER_CLI) build \
		--platform linux/amd64 \
		--build-arg VITE_API_URL=$(VITE_API_URL) \
		--label com.docker.compose.project=lit-bloom-dashboard-demo \
		-t $(ECR_REGISTRY)/$(FRONTEND_IMAGE_NAME):$(IMAGE_TAG) \
		-f Dockerfile .
	@$(CONTAINER_CLI) push $(ECR_REGISTRY)/$(FRONTEND_IMAGE_NAME):$(IMAGE_TAG)

render-apprunner-backend:
	@echo ">>> Rendering backend App Runner config (apprunner-backend.tmpl.json -> apprunner-backend.json)"
	@envsubst < apprunner-backend.tmpl.json > apprunner-backend.json
	@echo ">>> Render complete. Preview of key variables:"
	@grep -E 'ImageIdentifier|AccessRoleArn|InstanceRoleArn|MODEL_ID|POSTGRES_DB|USE_PARALLEL_LLM' apprunner-backend.json || true

render-apprunner-frontend:
	@echo ">>> Rendering frontend App Runner config (apprunner-frontend.tmpl.json -> apprunner-frontend.json)"
	@envsubst < apprunner-frontend.tmpl.json > apprunner-frontend.json
	@echo ">>> Render complete. Preview of key variables:"
	@grep -E 'ImageIdentifier|AccessRoleArn' apprunner-frontend.json || true

create-aws-backend: render-apprunner-backend
	@echo ">>> Creating backend App Runner service..."
	@aws apprunner create-service \
		--service-name $(BACKEND_SERVICE_NAME) \
		--cli-input-json file://apprunner-backend.json

update-aws-backend: render-apprunner-backend
	@echo ">>> Updating backend App Runner service..."
	@aws apprunner update-service \
		--service-arn $(BACKEND_SERVICE_ARN) \
		--cli-input-json file://apprunner-backend.json

create-aws-frontend: render-apprunner-frontend
	@echo ">>> Creating frontend App Runner service..."
	@aws apprunner create-service \
		--service-name $(FRONTEND_SERVICE_NAME) \
		--cli-input-json file://apprunner-frontend.json

update-aws-frontend: render-apprunner-frontend
	@echo ">>> Updating frontend App Runner service..."
	@aws apprunner update-service \
		--service-arn $(FRONTEND_SERVICE_ARN) \
		--cli-input-json file://apprunner-frontend.json

start-deployment-backend:
	@echo ">>> Starting deployment for backend App Runner service..."
	@aws apprunner start-deployment --service-arn $(BACKEND_SERVICE_ARN)

start-deployment-frontend:
	@echo ">>> Starting deployment for frontend App Runner service..."
	@aws apprunner start-deployment --service-arn $(FRONTEND_SERVICE_ARN)

# ==============================================================================
# CLEANUP
# ==============================================================================
clean: compose-down
	@echo ">>> Cleaning up generated files..."
	-rm -rf $(BACKEND_DIR)/node_modules
	-rm -rf $(FRONTEND_DIR)/node_modules
	@echo ">>> Removing container images..."
	@IMAGES=$$($(CONTAINER_CLI) images --filter "label=com.docker.compose.project=lit-bloom-dashboard-demo" -q); \
	if [ -n "$$IMAGES" ]; then \
		$(CONTAINER_CLI) rmi -f $$IMAGES; \
	else \
		echo "No project images to remove."; \
	fi
	@echo "Cleanup complete."

# ==============================================================================
# KNOWLEDGE BASE SYNC
# ==============================================================================
sync-kb-source:
	# Sync local docs to S3 knowledge base bucket
	aws s3 sync --delete ./docs s3://$(KNOWLEDGE_BASE_BUCKET)
	# Note: Bedrock Knowledge Base still needs a manual “Sync” trigger in the console (no CLI available yet)
