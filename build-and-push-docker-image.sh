#!/bin/bash
cd BACK

# Build the Docker image with the tag 'thalisy'
docker build -t thalisy .

# Get the IMAGE_ID of the built image
IMAGE_ID=$(docker images thalisy --format "{{.ID}}" | head -n 1)

# Check if the IMAGE_ID was successfully retrieved
if [ -z "$IMAGE_ID" ]; then
  echo "Failed to retrieve the image ID for 'thalisy'. Exiting."
  exit 1
fi

# Tag the image with the Docker Hub repository name
docker tag $IMAGE_ID emma07/thalisy:latest

# Push the image to Docker Hub
docker push emma07/thalisy:latest

# Output a success message
echo "Docker image 'emma07/thalisy:latest' has been successfully pushed to Docker Hub."

