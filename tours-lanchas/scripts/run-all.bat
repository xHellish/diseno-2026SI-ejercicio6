@echo off
echo === Levantando todos los microservicios ===

echo [1/4] Iniciando tour-service en puerto 8081...
start "tour-service" cmd /k "cd tour-service && gradlew run"

echo [2/4] Iniciando guia-service en puerto 8082...
start "guia-service" cmd /k "cd guia-service && gradlew run"

echo [3/4] Iniciando reserva-service en puerto 8083...
start "reserva-service" cmd /k "cd reserva-service && gradlew run"

ping 127.0.0.1 -n 16 > nul

echo [4/4] Iniciando frontend en puerto 5173...
start "frontend" cmd /k "cd frontend && npm run dev"

echo.
echo === Todos los servicios iniciados ===
echo   tour-service:    http://localhost:8081
echo   guia-service:    http://localhost:8082
echo   reserva-service: http://localhost:8083
echo   frontend:        http://localhost:5173
