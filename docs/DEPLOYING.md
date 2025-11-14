# Deploying

## 📔 Table of Contents

- [AWS Deployment Workflow](#aws-deployment-workflow)

### AWS Deployment Workflow

The `Makefile` automates the entire deployment process to AWS App Runner.

1.  **Build and Push Images to ECR:**
    ```bash
    make build-push-backend
    make build-push-frontend
    ```
2.  **Deploy to App Runner:**
    *   To create the services for the first time:
        ```bash
        make create-aws-backend
        make create-aws-frontend
        ```
    *   To update existing services with a new image or configuration:
        ```bash
        make update-aws-backend
        make update-aws-frontend
        ```
    *   To manually trigger a new deployment for an existing service:
        ```bash
        make start-deployment-backend
        make start-deployment-frontend
        ```
