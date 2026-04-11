# 🚤 Tours en Lanchas — Guías Locales

Sistema distribuido con microservicios en **Micronaut 4.x** donde guías locales publican tours en lanchas y usuarios pueden consultarlos y reservarlos. Frontend en **React 18 + Tailwind CSS v4**.

---

## 📋 Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

| Herramienta | Versión mínima | Verificar instalación |
|-------------|---------------|----------------------|
| **Java JDK** | 17+ | `java -version` |
| **Node.js** | 18+ | `node -v` |
| **npm** | 9+ | `npm -v` |

> **Nota:** NO necesitas tener Gradle instalado globalmente. Cada microservicio incluye el Gradle Wrapper (`gradlew.bat`).

---

## 🚀 Pasos para Probar el Sistema

### Paso 1: Generar el Gradle Wrapper (OBLIGATORIO - Primera vez)

Cada microservicio necesita el archivo `gradle-wrapper.jar` para funcionar. Ejecuta estos comandos **desde la raíz del proyecto** (`tours-lanchas/`):

```bash
# Entrar a tour-service y generar el wrapper
cd tour-service
gradle wrapper --gradle-version 8.4
cd ..

# Entrar a guia-service y generar el wrapper
cd guia-service
gradle wrapper --gradle-version 8.4
cd ..

# Entrar a reserva-service y generar el wrapper
cd reserva-service
gradle wrapper --gradle-version 8.4
cd ..
```

> **Alternativa:** Si no tienes Gradle instalado globalmente, puedes instalar el wrapper manualmente:
> 1. Descarga `gradle-wrapper.jar` desde: https://github.com/gradle/gradle/tree/master/gradle/wrapper
> 2. Colócalo en `<servicio>/gradle/wrapper/gradle-wrapper.jar` para cada microservicio

### Paso 2: Instalar dependencias del Frontend

```bash
cd frontend
npm install
cd ..
```

### Paso 3: Levantar TODO el sistema (Opción rápida)

Desde la carpeta `tours-lanchas/`:

```bash
scripts\run-all.bat
```

Esto levantará automáticamente:
- **tour-service** → http://localhost:8081
- **guia-service** → http://localhost:8082
- **reserva-service** → http://localhost:8083
- **frontend** → http://localhost:5173

> El script espera 15 segundos para que los microservicios arranquen antes de iniciar el frontend.

### Paso 3 (Alternativa): Levantar servicios individualmente

Abre 4 terminales separadas:

**Terminal 1 — Tour Service:**
```bash
cd tour-service
gradlew run
```

**Terminal 2 — Guía Service:**
```bash
cd guia-service
gradlew run
```

**Terminal 3 — Reserva Service:**
```bash
cd reserva-service
gradlew run
```

**Terminal 4 — Frontend:**
```bash
cd frontend
npm run dev
```

---

## ✅ Verificación del Sistema

### Verificar microservicios con Invoke-RestMethod

```powershell
# Tours (puerto 8081)
Invoke-RestMethod -Uri "http://localhost:8081/tours" -Method GET

# Guías (puerto 8082)
Invoke-RestMethod -Uri "http://localhost:8082/guias" -Method GET

# Reservas (puerto 8083)
Invoke-RestMethod -Uri "http://localhost:8083/reservas" -Method GET
```

Cada servicio debería retornar datos semilla (datos precargados).

### Verificar el Frontend

1. Abre **http://localhost:5173** en tu navegador
2. Navega entre las páginas: Inicio, Tours, Guías, Reservas
3. En la página de Reservas, crea una nueva reserva usando el formulario

### Pruebas de creación con Powershell

```powershell
# Crear un tour
$Tour = @{ nombre="Tour Cascada"; descripcion="Visita a cascada escondida"; ubicacion="Montezuma"; precio=18000; duracionHoras=3; capacidad=6; guiaId=1 } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:8081/tours" -Method POST -Body $Tour -ContentType "application/json"

# Registrar un guía
$Guia = @{ nombre="Manuel Vargas"; telefono="+506 8444-7890"; comunidad="Cabuya"; experiencia=10; nombreLancha="Estrella del Mar"; capacidadLancha=8 } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:8082/guias" -Method POST -Body $Guia -ContentType "application/json"

# Crear una reserva
$Reserva = @{ tourId=1; nombreCliente="Laura Jimenez"; emailCliente="laura@email.com"; cantidadPersonas=2; fechaTour="2026-05-01" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:8083/reservas" -Method POST -Body $Reserva -ContentType "application/json"

# Confirmar una reserva
Invoke-RestMethod -Uri "http://localhost:8083/reservas/1/confirmar" -Method PUT

# Cancelar una reserva
Invoke-RestMethod -Uri "http://localhost:8083/reservas/2/cancelar" -Method PUT
```

### Verificar validaciones

```powershell
# Precio negativo → debería retornar error HTTP 400
$ErrorTour = @{ nombre="Tour Invalido"; descripcion="Test"; ubicacion="Test"; precio=-100; duracionHoras=2; capacidad=4; guiaId=1 } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:8081/tours" -Method POST -Body $ErrorTour -ContentType "application/json"

# Tour inexistente → debería retornar error HTTP 404
try { Invoke-RestMethod -Uri "http://localhost:8081/tours/999" -Method GET } catch { $_.Exception.Response }
```

---

## 🏗️ Arquitectura

```
┌──────────────────────────────────────────────────────────┐
│                       MONOREPO                            │
│                                                          │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────┐ │
│  │ tour-service    │  │ guia-service    │  │ reserva-   │ │
│  │ :8081           │  │ :8082           │  │ service    │ │
│  │ H2 (tours)      │  │ H2 (guias)      │  │ :8083      │ │
│  │ Controller      │  │ Controller      │  │ H2(reserv) │ │
│  │ Service         │  │ Service         │  │ Controller │ │
│  │ Repository      │  │ Repository      │  │ Service    │ │
│  │ Model           │  │ Model           │  │ Repository │ │
│  └────────────────┘  └────────────────┘  └────────────┘ │
│                                                          │
│  ┌──────────────────────────────────────────────────────┐│
│  │          frontend (React + Tailwind CSS v4)          ││
│  │          :5173 (Vite dev server)                     ││
│  └──────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────┘
```

---

## 📁 Tecnologías

- **Backend:** Micronaut 4.x, Java 17, Micronaut Data JPA, H2 in-memory
- **Frontend:** React 18, Tailwind CSS v4, React Router, Vite
- **Build:** Gradle (con wrapper), npm

---

## ⚠️ Notas Importantes

- Los datos viven **en memoria** (H2). Al reiniciar un microservicio se pierden y se recargan los datos semilla.
- Los microservicios son **completamente independientes**. No comparten código, modelos ni base de datos.
- Las referencias entre servicios (ej: `guiaId` en tours, `tourId` en reservas) son **lógicas**, no foreign keys reales.
- El frontend usa **proxy de Vite** para redirigir peticiones `/api/*` a los microservicios correspondientes.
