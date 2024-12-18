# Thalisy

Thalisy est une application web de génération de patron de tricot personnalisable. 

## 🛠 Prérequis

- Node.js et npm
- Java 21
- Maven
- PostgreSQL

## 🚦 Démarrage

### Backend
Initialisation: 
- Ajoutez le fichier `application-secret.properties` dans BACK/src/main/ressources

Lancer le back:
```bash
$ cd BACK
$ mvn clean install
$ mvn spring-boot:run
``` 

### Frontend
Initialisation:
- Installer angular:
```bash
 npm install -g @angular/cli
```
Lancer le front:
```bash
$ cd FRONT/woolWorks
$ npm install
$ ng s -o
```

L'application sera accessible à `http://localhost:4200/`
