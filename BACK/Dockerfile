FROM eclipse-temurin:21-jdk-alpine
VOLUME /tmp
COPY target/*.jar app.jar
# L'environnement de production copie le fichier secret
COPY /etc/secrets/application-secret.yml /etc/secrets/application-secret.yml
ENTRYPOINT ["java","-jar","/app.jar"]
