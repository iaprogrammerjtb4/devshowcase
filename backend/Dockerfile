FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app

COPY pom.xml .
RUN apk add --no-cache maven && mvn -B dependency:go-offline -DskipTests

COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
RUN apk add --no-cache dumb-init
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["dumb-init", "java", "-jar", "app.jar"]
