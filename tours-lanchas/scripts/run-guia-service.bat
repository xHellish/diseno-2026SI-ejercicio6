@echo off
echo === Iniciando guia-service en puerto 8082 ===
cd /d "%~dp0..\guia-service"
call gradlew run
