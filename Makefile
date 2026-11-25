# Development commands for 
project_name := jaime

.PHONY: help setup run test css css-watch

# Keep this rule first so that it is the default target when running `make` without arguments.
help:
	@echo "Available commands:"
	@echo "  make podman-build   - build podman image"


env:
	@touch .env
	@echo "SECRET_KEY=$(shell openssl rand -hex 32)" >> .env
	@echo "Environment variables set up in .env file."



# Podman build command for the Docker image
podman-build:
	@echo "Building Docker image..."
	@podman build -f Dockerfile -t $(project_name):latest .




