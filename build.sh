#!/bin/bash

# Update system and install Maven
echo "Installing Maven..."

# Update package lists
apt-get update

# Install Maven and OpenJDK 11 (or the required version)
apt-get install -y maven openjdk-11-jdk

# Verify Maven installation
mvn -v

# Build the Spring Boot project
echo "Building the Spring Boot project..."
mvn clean package

# Run the built JAR file
echo "Running the Spring Boot application..."
java -jar BACK/woolworks/target/*.jar

# Exit with the correct status
exit $?
