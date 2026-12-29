# Sistema de Rescate Animal - Backend

## Descripción
Este proyecto consiste en una API REST para registrar y administrar casos de rescate animal.

## Tecnologías utilizadas
- Java 21
- Spring Boot
- Maven
- Visual Studio Code

## Ejecución del proyecto
Para iniciar el backend en Windows, abrir una terminal en la carpeta rescates-backend y ejecutar:

.\mvnw.cmd spring-boot:run

La aplicación se ejecuta localmente en:

http://localhost:8080

## Endpoints de la API

- GET /rescates: listar todos los rescates.
- GET /rescates/{id}: consultar un rescate por su identificador.
- POST /rescates: registrar un nuevo rescate.
- PUT /rescates/{id}: actualizar un rescate.
- DELETE /rescates/{id}: eliminar un rescate.

## Datos del rescate
Cada registro contiene los siguientes campos:
- id
- titulo
- descripcion
- categoria
- urgencia
- estado

## Pruebas realizadas
Se realizaron pruebas de las operaciones GET, POST, PUT y DELETE, comprobando el registro, consulta, actualización y eliminación de rescates. También se verificó la validación de datos obligatorios.
## Estructura del proyecto
```text

rescates-backend/
└── src/
    ├── main/
    │   ├── java/com/utm/rescates backend/
    │   │   ├── controller/
    │   │   ├── model/
    │   │   ├── repository/
    │   │   └── RescatesBackendApplication.java
    │   └── resources/
    └── test/
├── .gitattributes
├── .gitignore
├── HELP.md
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```