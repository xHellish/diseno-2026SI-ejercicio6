@echo off
echo === Iniciando reserva-service en puerto 8083 ===
cd /d "%~dp0..\reserva-service"
call gradlew run
