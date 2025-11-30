FROM openjdk:21-ea-jdk-oraclelinux8 AS build
WORKDIR /app

COPY gradlew .
COPY gradle ./gradle
COPY build.gradle .
COPY settings.gradle .

RUN ./gradlew dependencies --no-daemon || return 0

COPY src ./src
RUN ./gradlew build -x test --no-daemon

FROM openjdk:21-ea-oraclelinux8
WORKDIR /app
COPY --from=build /app/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]