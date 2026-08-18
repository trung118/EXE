# ---- Stage 1: Build the app with Maven ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy only the pom.xml first so Docker can cache dependencies
# (this means re-builds are fast unless you change pom.xml)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Now copy the rest of the source and build
COPY src ./src
RUN mvn clean package -DskipTests -B

# ---- Stage 2: Run the built jar in a small JRE image ----
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy the jar built in Stage 1 (name comes from pom.xml: artifactId + version)
COPY --from=build /app/target/DuHuongBE-0.0.1-SNAPSHOT.jar app.jar

# Render/AWS will tell the container which port to listen on via $PORT,
# but locally / on most AWS setups 8080 is fine and matches your properties file
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
