# Microservicios Micronaut — Tours en Lanchas de Guías Locales

## Instrucción

Eres un agente de desarrollo. Tu tarea es generar **todos los archivos** de este proyecto, listos para ejecutar localmente. No omitas ningún archivo mencionado en la estructura de carpetas. Genera el código completo incluyendo todos los getters, setters y constructores en las clases Java. No dejes placeholders ni comentarios tipo "TODO".

## Descripción General

Construir un **sistema distribuido con microservicios en Micronaut** donde guías locales de la comunidad publiquen tours en lanchas y usuarios puedan consultarlos. El sistema se organiza como un **monorepo** con microservicios pequeños, bien aislados y sin compartir código entre sí. El frontend es una aplicación **React + Tailwind CSS v4** que consume los microservicios vía REST.

---

## Arquitectura

```
Framework:      Micronaut 4.x (Java 17)
Estilo:         Microservicios REST independientes
Estructura:     Monorepo
Build tool:     Gradle
Base de datos:  H2 in-memory (una por microservicio)
Frontend:       React 18+ con Tailwind CSS v4 y React Router
Ejecución:      100% local, sin cloud ni contenedores obligatorios
```

### Diagrama General

```
┌──────────────────────────────────────────────────────────────────┐
│                          MONOREPO                                │
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────┐  │
│  │  tour-service     │  │  guia-service     │  │  reserva-     │  │
│  │  :8081            │  │  :8082            │  │  service      │  │
│  │                   │  │                   │  │  :8083        │  │
│  │  ┌─────────────┐ │  │  ┌─────────────┐ │  │  ┌──────────┐ │  │
│  │  │  Controller  │ │  │  │  Controller  │ │  │  │Controller│ │  │
│  │  ├─────────────┤ │  │  ├─────────────┤ │  │  ├──────────┤ │  │
│  │  │  Service     │ │  │  │  Service     │ │  │  │ Service  │ │  │
│  │  │  (Business)  │ │  │  │  (Business)  │ │  │  │(Business)│ │  │
│  │  ├─────────────┤ │  │  ├─────────────┤ │  │  ├──────────┤ │  │
│  │  │  Repository  │ │  │  │  Repository  │ │  │  │Repository│ │  │
│  │  ├─────────────┤ │  │  ├─────────────┤ │  │  ├──────────┤ │  │
│  │  │  Model       │ │  │  │  Model       │ │  │  │ Model    │ │  │
│  │  ├─────────────┤ │  │  ├─────────────┤ │  │  ├──────────┤ │  │
│  │  │  H2 (tours)  │ │  │  │  H2 (guias)  │ │  │  │H2(reserv)│ │  │
│  │  └─────────────┘ │  │  └─────────────┘ │  │  └──────────┘ │  │
│  └──────────────────┘  └──────────────────┘  └───────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────────┐│
│  │                     frontend (React + Tailwind)              ││
│  │                     :5173 (Vite dev server)                  ││
│  │                                                              ││
│  │  Consume: tour-service, guia-service, reserva-service        ││
│  └──────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────────┘
```

---

## Estructura de Carpetas (Monorepo)

```
tours-lanchas/
├── README.md
│
├── tour-service/                        # Microservicio 1: Tours
│   ├── build.gradle
│   ├── gradlew
│   ├── gradlew.bat
│   ├── settings.gradle
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/lanchas/tours/
│   │   │   │   ├── Application.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── TourController.java
│   │   │   │   │   └── GlobalExceptionHandler.java
│   │   │   │   ├── service/
│   │   │   │   │   └── TourService.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── TourRepository.java
│   │   │   │   ├── model/
│   │   │   │   │   └── Tour.java
│   │   │   │   └── dto/
│   │   │   │       └── TourRequest.java
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       └── data.sql
│   │   └── test/
│   │       └── java/com/lanchas/tours/
│   │           └── TourControllerTest.java
│
├── guia-service/                        # Microservicio 2: Guías
│   ├── build.gradle
│   ├── gradlew
│   ├── gradlew.bat
│   ├── settings.gradle
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/lanchas/guias/
│   │   │   │   ├── Application.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── GuiaController.java
│   │   │   │   │   └── GlobalExceptionHandler.java
│   │   │   │   ├── service/
│   │   │   │   │   └── GuiaService.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── GuiaRepository.java
│   │   │   │   ├── model/
│   │   │   │   │   └── Guia.java
│   │   │   │   └── dto/
│   │   │   │       └── GuiaRequest.java
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       └── data.sql
│   │   └── test/
│   │       └── java/com/lanchas/guias/
│   │           └── GuiaControllerTest.java
│
├── reserva-service/                     # Microservicio 3: Reservas
│   ├── build.gradle
│   ├── gradlew
│   ├── gradlew.bat
│   ├── settings.gradle
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/lanchas/reservas/
│   │   │   │   ├── Application.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── ReservaController.java
│   │   │   │   │   └── GlobalExceptionHandler.java
│   │   │   │   ├── service/
│   │   │   │   │   └── ReservaService.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── ReservaRepository.java
│   │   │   │   ├── model/
│   │   │   │   │   └── Reserva.java
│   │   │   │   └── dto/
│   │   │   │       └── ReservaRequest.java
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       └── data.sql
│   │   └── test/
│   │       └── java/com/lanchas/reservas/
│   │           └── ReservaControllerTest.java
│
├── frontend/                            # Frontend React + Tailwind
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TourCard.jsx
│   │   │   ├── GuiaCard.jsx
│   │   │   ├── ReservaForm.jsx
│   │   │   └── TourList.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ToursPage.jsx
│   │   │   ├── GuiasPage.jsx
│   │   │   └── ReservasPage.jsx
│   │   └── services/
│   │       ├── tourApi.js
│   │       ├── guiaApi.js
│   │       └── reservaApi.js
│   └── public/
│
└── scripts/
    ├── run-all.bat                     # Levanta todos los microservicios + frontend
    ├── run-tour-service.bat
    ├── run-guia-service.bat
    ├── run-reserva-service.bat
    └── run-frontend.bat
```

**Regla clave:** Cada microservicio es un proyecto Micronaut completamente independiente. No comparten librerias, modelos ni codigo.

---

## Modelos de Datos

### Microservicio `tour-service` — Entidad: `Tour`

| Campo          | Tipo             | Descripcion                                     | Requerido |
|----------------|------------------|-------------------------------------------------|-----------|
| `id`           | `Long`           | Identificador unico (auto-generado)             | Si (auto) |
| `nombre`       | `String`         | Nombre del tour (ej: "Tour Isla Tortuga")       | Si        |
| `descripcion`  | `String`         | Descripcion detallada del tour                  | No        |
| `ubicacion`    | `String`         | Punto de partida o zona del tour                | Si        |
| `precio`       | `Double`         | Precio por persona                              | Si        |
| `duracionHoras`| `Integer`        | Duracion estimada en horas                      | Si        |
| `capacidad`    | `Integer`        | Numero maximo de pasajeros                      | Si        |
| `guiaId`       | `Long`           | ID del guia (referencia logica, no FK real)      | Si        |
| `activo`       | `Boolean`        | Si el tour esta disponible (default: `true`)     | Si        |
| `createdAt`    | `LocalDateTime`  | Fecha de creacion                               | Si (auto) |

### Microservicio `guia-service` — Entidad: `Guia`

| Campo          | Tipo             | Descripcion                                     | Requerido |
|----------------|------------------|-------------------------------------------------|-----------|
| `id`           | `Long`           | Identificador unico                             | Si (auto) |
| `nombre`       | `String`         | Nombre completo del guia                        | Si        |
| `telefono`     | `String`         | Numero de contacto                              | Si        |
| `comunidad`    | `String`         | Comunidad o zona de origen                      | Si        |
| `experiencia`  | `Integer`        | Anos de experiencia navegando                   | No        |
| `nombreLancha` | `String`         | Nombre de su lancha                             | Si        |
| `capacidadLancha` | `Integer`     | Capacidad de la lancha                          | Si        |
| `activo`       | `Boolean`        | Si esta disponible (default: `true`)             | Si        |
| `createdAt`    | `LocalDateTime`  | Fecha de registro                               | Si (auto) |

### Microservicio `reserva-service` — Entidad: `Reserva`

| Campo          | Tipo             | Descripcion                                     | Requerido |
|----------------|------------------|-------------------------------------------------|-----------|
| `id`           | `Long`           | Identificador unico                             | Si (auto) |
| `tourId`       | `Long`           | ID del tour (referencia logica al tour-service) | Si        |
| `nombreCliente`| `String`         | Nombre del cliente                              | Si        |
| `emailCliente` | `String`         | Email del cliente                               | Si        |
| `cantidadPersonas` | `Integer`    | Numero de personas                              | Si        |
| `fechaTour`    | `LocalDate`      | Fecha deseada para el tour                      | Si        |
| `estado`       | `String`         | `PENDIENTE`, `CONFIRMADA`, `CANCELADA`          | Si (auto) |
| `createdAt`    | `LocalDateTime`  | Fecha de creacion                               | Si (auto) |

Los microservicios referencian datos de otros servicios solo por ID (referencia logica). No hay joins ni foreign keys entre bases de datos. La comunicacion entre servicios se hace via HTTP si es necesario.

---

## Endpoints REST por Microservicio

### `tour-service` (puerto 8081)

| Metodo | URL                  | Descripcion                           |
|--------|----------------------|---------------------------------------|
| `GET`  | `/tours`             | Listar todos los tours activos        |
| `GET`  | `/tours/{id}`        | Obtener detalle de un tour            |
| `POST` | `/tours`             | Crear un nuevo tour                   |
| `PUT`  | `/tours/{id}`        | Actualizar un tour                    |
| `DELETE`| `/tours/{id}`       | Desactivar un tour (soft delete)      |

#### `POST /tours` — Request Body

```json
{
  "nombre": "Tour Isla Tortuga",
  "descripcion": "Recorrido por las aguas cristalinas de Isla Tortuga con snorkel incluido",
  "ubicacion": "Playa Montezuma, Puntarenas",
  "precio": 35000.0,
  "duracionHoras": 4,
  "capacidad": 8,
  "guiaId": 1
}
```

#### `POST /tours` — Response (201)

```json
{
  "id": 1,
  "nombre": "Tour Isla Tortuga",
  "descripcion": "Recorrido por las aguas cristalinas...",
  "ubicacion": "Playa Montezuma, Puntarenas",
  "precio": 35000.0,
  "duracionHoras": 4,
  "capacidad": 8,
  "guiaId": 1,
  "activo": true,
  "createdAt": "2026-03-24T10:00:00"
}
```

#### `GET /tours` — Response (200)

```json
[
  {
    "id": 1,
    "nombre": "Tour Isla Tortuga",
    "ubicacion": "Playa Montezuma, Puntarenas",
    "precio": 35000.0,
    "duracionHoras": 4,
    "capacidad": 8,
    "guiaId": 1,
    "activo": true
  }
]
```

---

### `guia-service` (puerto 8082)

| Metodo | URL                  | Descripcion                           |
|--------|----------------------|---------------------------------------|
| `GET`  | `/guias`             | Listar todos los guias activos        |
| `GET`  | `/guias/{id}`        | Obtener detalle de un guia            |
| `POST` | `/guias`             | Registrar un nuevo guia               |
| `PUT`  | `/guias/{id}`        | Actualizar datos de un guia           |

#### `POST /guias` — Request Body

```json
{
  "nombre": "Jose Martinez",
  "telefono": "+506 8888-1234",
  "comunidad": "Montezuma",
  "experiencia": 15,
  "nombreLancha": "La Tortuga Feliz",
  "capacidadLancha": 10
}
```

---

### `reserva-service` (puerto 8083)

| Metodo | URL                       | Descripcion                              |
|--------|---------------------------|------------------------------------------|
| `GET`  | `/reservas`               | Listar todas las reservas                |
| `GET`  | `/reservas/{id}`          | Detalle de una reserva                   |
| `POST` | `/reservas`               | Crear una nueva reserva                  |
| `PUT`  | `/reservas/{id}/confirmar`| Confirmar una reserva pendiente          |
| `PUT`  | `/reservas/{id}/cancelar` | Cancelar una reserva                     |
| `GET`  | `/reservas/tour/{tourId}` | Listar reservas de un tour especifico    |

#### `POST /reservas` — Request Body

```json
{
  "tourId": 1,
  "nombreCliente": "Ana Rodriguez",
  "emailCliente": "ana@email.com",
  "cantidadPersonas": 3,
  "fechaTour": "2026-04-15"
}
```

---

## Implementacion por Capas (por microservicio)

Cada microservicio replica la misma estructura de capas. A continuacion se detalla usando `tour-service` como ejemplo.

### 1. `Application.java` — Punto de entrada

```java
package com.lanchas.tours;

import io.micronaut.runtime.Micronaut;

public class Application {
    public static void main(String[] args) {
        Micronaut.run(Application.class, args);
    }
}
```

### 2. `model/Tour.java` — Entidad JPA

```java
package com.lanchas.tours.model;

import io.micronaut.serde.annotation.Serdeable;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Serdeable
@Entity
@Table(name = "tours")
public class Tour {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    private String descripcion;

    @Column(nullable = false)
    private String ubicacion;

    @Column(nullable = false)
    private Double precio;

    @Column(nullable = false)
    private Integer duracionHoras;

    @Column(nullable = false)
    private Integer capacidad;

    @Column(nullable = false)
    private Long guiaId;

    @Column(nullable = false)
    private Boolean activo = true;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public Tour() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public String getUbicacion() { return ubicacion; }
    public void setUbicacion(String ubicacion) { this.ubicacion = ubicacion; }

    public Double getPrecio() { return precio; }
    public void setPrecio(Double precio) { this.precio = precio; }

    public Integer getDuracionHoras() { return duracionHoras; }
    public void setDuracionHoras(Integer duracionHoras) { this.duracionHoras = duracionHoras; }

    public Integer getCapacidad() { return capacidad; }
    public void setCapacidad(Integer capacidad) { this.capacidad = capacidad; }

    public Long getGuiaId() { return guiaId; }
    public void setGuiaId(Long guiaId) { this.guiaId = guiaId; }

    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
```

### 3. `repository/TourRepository.java` — Acceso a Datos

```java
package com.lanchas.tours.repository;

import com.lanchas.tours.model.Tour;
import io.micronaut.data.annotation.Repository;
import io.micronaut.data.jpa.repository.JpaRepository;
import java.util.List;

@Repository
public interface TourRepository extends JpaRepository<Tour, Long> {

    List<Tour> findByActivoTrue();

    List<Tour> findByGuiaId(Long guiaId);

    List<Tour> findByUbicacionContains(String ubicacion);
}
```

### 4. `service/TourService.java` — Logica de Negocio

```java
package com.lanchas.tours.service;

import com.lanchas.tours.dto.TourRequest;
import com.lanchas.tours.model.Tour;
import com.lanchas.tours.repository.TourRepository;
import jakarta.inject.Singleton;
import java.util.List;

@Singleton
public class TourService {

    private final TourRepository tourRepository;

    public TourService(TourRepository tourRepository) {
        this.tourRepository = tourRepository;
    }

    public List<Tour> listarToursActivos() {
        return tourRepository.findByActivoTrue();
    }

    public Tour obtenerTour(Long id) {
        return tourRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Tour no encontrado con ID: " + id));
    }

    public Tour crearTour(TourRequest request) {
        if (request.getPrecio() <= 0) {
            throw new IllegalArgumentException("El precio debe ser mayor a 0.");
        }
        if (request.getCapacidad() <= 0) {
            throw new IllegalArgumentException("La capacidad debe ser mayor a 0.");
        }
        if (request.getDuracionHoras() <= 0) {
            throw new IllegalArgumentException("La duracion debe ser mayor a 0 horas.");
        }

        Tour tour = new Tour();
        tour.setNombre(request.getNombre());
        tour.setDescripcion(request.getDescripcion());
        tour.setUbicacion(request.getUbicacion());
        tour.setPrecio(request.getPrecio());
        tour.setDuracionHoras(request.getDuracionHoras());
        tour.setCapacidad(request.getCapacidad());
        tour.setGuiaId(request.getGuiaId());
        return tourRepository.save(tour);
    }

    public void desactivarTour(Long id) {
        Tour tour = obtenerTour(id);
        tour.setActivo(false);
        tourRepository.update(tour);
    }
}
```

### 5. `controller/TourController.java` — Endpoints REST

```java
package com.lanchas.tours.controller;

import com.lanchas.tours.dto.TourRequest;
import com.lanchas.tours.model.Tour;
import com.lanchas.tours.service.TourService;
import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.*;
import jakarta.inject.Inject;
import java.util.List;

@Controller("/tours")
public class TourController {

    @Inject
    private TourService tourService;

    @Get
    public List<Tour> listar() {
        return tourService.listarToursActivos();
    }

    @Get("/{id}")
    public Tour obtener(Long id) {
        return tourService.obtenerTour(id);
    }

    @Post
    public HttpResponse<Tour> crear(@Body TourRequest request) {
        Tour tour = tourService.crearTour(request);
        return HttpResponse.created(tour);
    }

    @Delete("/{id}")
    public HttpResponse<?> eliminar(Long id) {
        tourService.desactivarTour(id);
        return HttpResponse.noContent();
    }
}
```

### 6. `dto/TourRequest.java` — DTO de entrada

```java
package com.lanchas.tours.dto;

import io.micronaut.serde.annotation.Serdeable;

@Serdeable
public class TourRequest {
    private String nombre;
    private String descripcion;
    private String ubicacion;
    private Double precio;
    private Integer duracionHoras;
    private Integer capacidad;
    private Long guiaId;

    public TourRequest() {}

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public String getUbicacion() { return ubicacion; }
    public void setUbicacion(String ubicacion) { this.ubicacion = ubicacion; }

    public Double getPrecio() { return precio; }
    public void setPrecio(Double precio) { this.precio = precio; }

    public Integer getDuracionHoras() { return duracionHoras; }
    public void setDuracionHoras(Integer duracionHoras) { this.duracionHoras = duracionHoras; }

    public Integer getCapacidad() { return capacidad; }
    public void setCapacidad(Integer capacidad) { this.capacidad = capacidad; }

    public Long getGuiaId() { return guiaId; }
    public void setGuiaId(Long guiaId) { this.guiaId = guiaId; }
}
```

### 7. `controller/GlobalExceptionHandler.java` — Manejo de errores

```java
package com.lanchas.tours.controller;

import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.Controller;
import io.micronaut.http.annotation.Error;
import java.util.Map;

@Controller
public class GlobalExceptionHandler {

    @Error(global = true, exception = IllegalArgumentException.class)
    public HttpResponse<?> handleValidation(IllegalArgumentException ex) {
        return HttpResponse.badRequest(Map.of(
            "error", ex.getMessage(),
            "statusCode", 400
        ));
    }

    @Error(global = true, exception = RuntimeException.class)
    public HttpResponse<?> handleNotFound(RuntimeException ex) {
        return HttpResponse.notFound(Map.of(
            "error", ex.getMessage(),
            "statusCode", 404
        ));
    }
}
```

**Replicar esta misma estructura completa** para `guia-service` y `reserva-service` adaptando los campos, validaciones y paquetes correspondientes.

---

## Configuracion Micronaut por Microservicio

### `tour-service/src/main/resources/application.yml`

```yaml
micronaut:
  application:
    name: tour-service
  server:
    port: 8081
    cors:
      enabled: true
      configurations:
        web:
          allowed-origins:
            - http://localhost:5173
          allowed-methods:
            - GET
            - POST
            - PUT
            - DELETE
            - OPTIONS

datasources:
  default:
    url: jdbc:h2:mem:toursdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
    driverClassName: org.h2.Driver
    username: sa
    password: ''

jpa:
  default:
    properties:
      hibernate:
        hbm2ddl:
          auto: update
        show_sql: true
```

### `guia-service/src/main/resources/application.yml`

```yaml
micronaut:
  application:
    name: guia-service
  server:
    port: 8082
    cors:
      enabled: true
      configurations:
        web:
          allowed-origins:
            - http://localhost:5173
          allowed-methods:
            - GET
            - POST
            - PUT
            - OPTIONS

datasources:
  default:
    url: jdbc:h2:mem:guiasdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
    driverClassName: org.h2.Driver
    username: sa
    password: ''

jpa:
  default:
    properties:
      hibernate:
        hbm2ddl:
          auto: update
```

### `reserva-service/src/main/resources/application.yml`

```yaml
micronaut:
  application:
    name: reserva-service
  server:
    port: 8083
    cors:
      enabled: true
      configurations:
        web:
          allowed-origins:
            - http://localhost:5173
          allowed-methods:
            - GET
            - POST
            - PUT
            - OPTIONS

datasources:
  default:
    url: jdbc:h2:mem:reservasdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
    driverClassName: org.h2.Driver
    username: sa
    password: ''

jpa:
  default:
    properties:
      hibernate:
        hbm2ddl:
          auto: update
```

---

## Dependencias Gradle (por microservicio)

### `build.gradle` (ejemplo para `tour-service`)

```groovy
plugins {
    id("io.micronaut.application") version "4.0.0"
}

version = "0.1"
group = "com.lanchas.tours"

repositories {
    mavenCentral()
}

dependencies {
    annotationProcessor("io.micronaut:micronaut-http-validation")
    annotationProcessor("io.micronaut.serde:micronaut-serde-processor")
    annotationProcessor("io.micronaut.data:micronaut-data-processor")

    implementation("io.micronaut:micronaut-http-server-netty")
    implementation("io.micronaut.serde:micronaut-serde-jackson")
    implementation("io.micronaut.data:micronaut-data-hibernate-jpa")
    implementation("io.micronaut.sql:micronaut-jdbc-hikari")

    runtimeOnly("com.h2database:h2")
    runtimeOnly("ch.qos.logback:logback-classic")

    testImplementation("io.micronaut.test:micronaut-test-junit5")
    testImplementation("org.junit.jupiter:junit-jupiter")
    testRuntimeOnly("org.junit.jupiter:junit-jupiter-engine")
}

application {
    mainClass.set("com.lanchas.tours.Application")
}

java {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
}

micronaut {
    runtime("netty")
    testRuntime("junit5")
}
```

---

## Datos Semilla

Cada microservicio carga sus datos semilla al iniciar con H2 en memoria via `data.sql`.

### `tour-service/src/main/resources/data.sql`

```sql
INSERT INTO tours (nombre, descripcion, ubicacion, precio, duracion_horas, capacidad, guia_id, activo, created_at) VALUES
('Tour Isla Tortuga', 'Recorrido por aguas cristalinas con snorkel incluido', 'Playa Montezuma, Puntarenas', 35000.0, 4, 8, 1, true, CURRENT_TIMESTAMP),
('Avistamiento de Delfines', 'Tour al amanecer para ver delfines en su habitat', 'Bahia Drake, Osa', 28000.0, 3, 6, 2, true, CURRENT_TIMESTAMP),
('Pesca Artesanal', 'Experiencia de pesca tradicional con guia local', 'Playa Samara, Guanacaste', 20000.0, 5, 4, 1, true, CURRENT_TIMESTAMP),
('Tour Manglar Nocturno', 'Recorrido nocturno por los manglares con bioluminiscencia', 'Isla de Chira, Golfo de Nicoya', 25000.0, 2, 6, 3, true, CURRENT_TIMESTAMP),
('Buceo en Isla del Cano', 'Inmersion guiada en el mejor spot de buceo del Pacifico', 'Isla del Cano, Osa', 50000.0, 6, 4, 2, true, CURRENT_TIMESTAMP);
```

### `guia-service/src/main/resources/data.sql`

```sql
INSERT INTO guias (nombre, telefono, comunidad, experiencia, nombre_lancha, capacidad_lancha, activo, created_at) VALUES
('Jose Martinez', '+506 8888-1234', 'Montezuma', 15, 'La Tortuga Feliz', 10, true, CURRENT_TIMESTAMP),
('Carlos Mora', '+506 8777-5678', 'Bahia Drake', 20, 'Delfin Azul', 8, true, CURRENT_TIMESTAMP),
('Luis Hernandez', '+506 8666-9012', 'Isla de Chira', 12, 'Luna de Mar', 6, true, CURRENT_TIMESTAMP),
('Roberto Arias', '+506 8555-3456', 'Playa Samara', 8, 'El Navegante', 10, true, CURRENT_TIMESTAMP);
```

### `reserva-service/src/main/resources/data.sql`

```sql
INSERT INTO reservas (tour_id, nombre_cliente, email_cliente, cantidad_personas, fecha_tour, estado, created_at) VALUES
(1, 'Ana Rodriguez', 'ana@email.com', 3, '2026-04-15', 'CONFIRMADA', CURRENT_TIMESTAMP),
(1, 'Pedro Lopez', 'pedro@email.com', 2, '2026-04-15', 'PENDIENTE', CURRENT_TIMESTAMP),
(2, 'Maria Castro', 'maria@email.com', 4, '2026-04-20', 'CONFIRMADA', CURRENT_TIMESTAMP),
(3, 'Diego Solano', 'diego@email.com', 1, '2026-04-18', 'PENDIENTE', CURRENT_TIMESTAMP);
```

---

## Frontend — React + Tailwind CSS v4

### Setup

```bash
cd frontend
npm create vite@latest ./ -- --template react
npm install
npm install react-router-dom
npm install -D tailwindcss @tailwindcss/vite
```

### `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      '/api/tours': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/tours/, '/tours')
      },
      '/api/guias': {
        target: 'http://localhost:8082',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/guias/, '/guias')
      },
      '/api/reservas': {
        target: 'http://localhost:8083',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/reservas/, '/reservas')
      }
    }
  }
})
```

### `src/index.css`

```css
@import "tailwindcss";
```

### Servicio API: `src/services/tourApi.js`

```javascript
const BASE_URL = '/api/tours';

export const tourApi = {
  async listarTours() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Error al obtener tours');
    return res.json();
  },

  async obtenerTour(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Tour no encontrado');
    return res.json();
  },

  async crearTour(tour) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tour)
    });
    if (!res.ok) throw new Error('Error al crear tour');
    return res.json();
  }
};
```

Replicar `guiaApi.js` y `reservaApi.js` con la misma estructura, apuntando a `/api/guias` y `/api/reservas`.

### Paginas principales

El frontend debe incluir:

1. **HomePage** — Landing con hero section, estadisticas y tours destacados.
2. **ToursPage** — Listado de tours con tarjetas, filtros por ubicacion y rango de precio.
3. **GuiasPage** — Listado de guias con su informacion y lancha.
4. **ReservasPage** — Formulario para crear reservas + listado de reservas existentes.

### Diseno visual

- **Paleta:** Azul profundo (`#0f172a`), turquesa (`#06b6d4`), arena (`#fbbf24`), blanco espuma (`#f8fafc`).
- **Tipografia:** Google Font `Inter`.
- **Estilo:** Cards con sombras suaves, gradientes marinos, bordes redondeados.
- **Responsive:** Mobile-first con breakpoints de Tailwind.
- **Animaciones:** Hover en cards, transiciones suaves en formularios.

---

## Codigos HTTP

| Codigo | Cuando                                                   |
|--------|----------------------------------------------------------|
| `200`  | Consulta exitosa                                         |
| `201`  | Recurso creado exitosamente                              |
| `204`  | Operacion exitosa sin contenido (delete, soft delete)    |
| `400`  | Validacion fallida (campos faltantes, valores invalidos) |
| `404`  | Recurso no encontrado                                    |
| `500`  | Error interno del servidor                               |

---

## Orden de Implementacion

Generar los archivos en este orden:

1. `tour-service/build.gradle`, `tour-service/settings.gradle`, `tour-service/Application.java`
2. `tour-service/model/Tour.java`
3. `tour-service/dto/TourRequest.java`
4. `tour-service/repository/TourRepository.java`
5. `tour-service/service/TourService.java`
6. `tour-service/controller/TourController.java`, `tour-service/controller/GlobalExceptionHandler.java`
7. `tour-service/resources/application.yml`, `tour-service/resources/data.sql`
8. Repetir pasos 1-7 para `guia-service`
9. Repetir pasos 1-7 para `reserva-service`
10. `frontend/package.json`, `frontend/vite.config.js`, `frontend/index.html`
11. `frontend/src/index.css`, `frontend/src/main.jsx`, `frontend/src/App.jsx`
12. `frontend/src/services/` (tourApi, guiaApi, reservaApi)
13. `frontend/src/components/` (todos)
14. `frontend/src/pages/` (todas)
15. `scripts/` (todos los .bat)

---

## Scripts de Ejecucion

### `scripts/run-all.bat` (Windows)

```batch
@echo off
echo === Levantando todos los microservicios ===

echo [1/4] Iniciando tour-service en puerto 8081...
start "tour-service" cmd /c "cd tour-service && gradlew run"

echo [2/4] Iniciando guia-service en puerto 8082...
start "guia-service" cmd /c "cd guia-service && gradlew run"

echo [3/4] Iniciando reserva-service en puerto 8083...
start "reserva-service" cmd /c "cd reserva-service && gradlew run"

timeout /t 15 /nobreak

echo [4/4] Iniciando frontend en puerto 5173...
start "frontend" cmd /c "cd frontend && npm run dev"

echo.
echo === Todos los servicios iniciados ===
echo   tour-service:    http://localhost:8081
echo   guia-service:    http://localhost:8082
echo   reserva-service: http://localhost:8083
echo   frontend:        http://localhost:5173
```

### Scripts individuales

```batch
:: Tour service
cd tour-service && gradlew run

:: Guia service
cd guia-service && gradlew run

:: Reserva service
cd reserva-service && gradlew run

:: Frontend
cd frontend && npm run dev
```

---

## Pruebas con curl

```bash
# === tour-service ===

# Listar tours
curl http://localhost:8081/tours

# Crear tour
curl -X POST http://localhost:8081/tours \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Tour Cascada","descripcion":"Visita a cascada escondida","ubicacion":"Montezuma","precio":18000,"duracionHoras":3,"capacidad":6,"guiaId":1}'

# Obtener tour por ID
curl http://localhost:8081/tours/1

# === guia-service ===

# Listar guias
curl http://localhost:8082/guias

# Registrar guia
curl -X POST http://localhost:8082/guias \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Manuel Vargas","telefono":"+506 8444-7890","comunidad":"Cabuya","experiencia":10,"nombreLancha":"Estrella del Mar","capacidadLancha":8}'

# === reserva-service ===

# Crear reserva
curl -X POST http://localhost:8083/reservas \
  -H "Content-Type: application/json" \
  -d '{"tourId":1,"nombreCliente":"Laura Jimenez","emailCliente":"laura@email.com","cantidadPersonas":2,"fechaTour":"2026-05-01"}'

# Confirmar reserva
curl -X PUT http://localhost:8083/reservas/1/confirmar

# Listar reservas de un tour
curl http://localhost:8083/reservas/tour/1
```

---

## Restricciones y Reglas

1. **Todo local.** Sin cloud, sin Docker obligatorio, sin cuentas de AWS/GCP.
2. **Microservicios aislados.** Cada servicio es un proyecto Gradle independiente con su propia base H2.
3. **Sin codigo compartido.** No crear librerias comunes ni modulos compartidos entre microservicios.
4. **Capas por servicio.** Cada microservicio tiene su propio controller, service, repository y model.
5. **Referencias logicas.** Los IDs entre microservicios son logicos, no FK reales. No hay joins entre DBs.
6. **Micronaut puro.** Usar Micronaut Data JPA, Micronaut Serde, Micronaut HTTP. No mezclar con Spring.
7. **Frontend desacoplado.** React + Tailwind consume los servicios via REST. Proxy en Vite para desarrollo.
8. **Ejecucion independiente.** Cada microservicio y el frontend deben poder ejecutarse individualmente.
9. **Java 17.** Usar Java 17.
10. **CORS habilitado.** Cada microservicio permite requests desde `http://localhost:5173`.

---

## Lo que NO debes hacer

- No usar Spring Boot, Spring MVC ni ninguna libreria de Spring.
- No compartir codigo, modelos ni librerias entre microservicios.
- No agregar dependencias que no esten listadas en este documento.
- No dejar getters/setters ni constructores sin implementar.
- No usar `schema-generate` en application.yml (usar solo `hbm2ddl.auto`).
- No crear tests a menos que se pida explicitamente.
- No usar TypeScript en el frontend.
- No usar librerias de UI como Material UI, Chakra, Ant Design, etc.

---

## Verificacion Final

Antes de considerar el proyecto completo, verificar:

1. Cada microservicio compila con `gradlew build` sin errores.
2. `tour-service` levanta en puerto 8081 y responde en `GET /tours` con datos semilla.
3. `guia-service` levanta en puerto 8082 y responde en `GET /guias` con datos semilla.
4. `reserva-service` levanta en puerto 8083 y responde en `GET /reservas` con datos semilla.
5. `POST /tours` crea un tour y retorna 201 con el objeto creado.
6. `POST /tours` con datos invalidos (precio negativo) retorna 400 con mensaje de error.
7. `POST /guias` registra un guia correctamente.
8. `POST /reservas` crea una reserva con estado `PENDIENTE`.
9. `PUT /reservas/{id}/confirmar` cambia el estado a `CONFIRMADA`.
10. El frontend levanta con `npm run dev` en puerto 5173.
11. El frontend lista tours, guias y permite crear reservas via la interfaz.
12. Los microservicios no comparten codigo ni dependencias entre si.
13. Cada servicio tiene sus propias capas (controller, service, repository, model).
14. El script `run-all.bat` levanta todos los servicios simultaneamente.
15. El frontend navega correctamente entre paginas usando React Router.
