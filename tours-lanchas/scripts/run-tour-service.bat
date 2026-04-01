@echo off
echo === Iniciando tour-service en puerto 8081 ===
cd /d "%~dp0..\tour-service"
call gradlew run
