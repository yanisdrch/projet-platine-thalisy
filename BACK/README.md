# Aide au déployement

On se met dans le bon dossier
```
cd BACK
```

## il faut compiler le jar
```
mvn clean package
```
## il faut créer la docker image
```
docker build -t thalisy .
```
On renomme l'image pour qu'elle correspondent au tag du docker hub.
On récupère l'id de l'image avec 
```
docker images
```
Le tag de mon ducker hub est emma07/thalisy
```
docker tag IMAGE_ID emma07/thalisy
```

## Il faut mettre l'image docker sur docker hub
```
docker push emma07/thalisy:latest
```

## Il faut aller dans render pour la déployer
https://dashboard.render.com/web/srv-cthekkt2ng1s739oofpg/settings

On clique sur manuel deploy puis sur deploy last reference


On peut suivre cette doc:
https://hostingtutorials.dev/blog/free-spring-boot-host-with-render