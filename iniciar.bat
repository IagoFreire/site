@echo off
rem Sobe o site (iagofreire.dev) neste computador: build + servidor + Cloudflare Tunnel.
rem Na primeira vez numa maquina, instala o que faltar e prepara o tunnel sozinho.
rem Abre duas janelas. Para desligar o site, feche as duas.
title Site - iniciar
cd /d "%~dp0"

rem ---- Node.js ----
where node >nul 2>&1
if errorlevel 1 if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%PATH%"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js nao encontrado. Instalando com o winget...
  winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
  set "PATH=C:\Program Files\nodejs;%PATH%"
)
where node >nul 2>&1
if errorlevel 1 (
  echo [ERRO] Nao consegui instalar o Node.js. Instale em https://nodejs.org e rode de novo.
  pause
  exit /b 1
)

rem ---- cloudflared ----
set "CLOUDFLARED=cloudflared"
where cloudflared >nul 2>&1
if errorlevel 1 set "CLOUDFLARED=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if not "%CLOUDFLARED%"=="cloudflared" if not exist "%CLOUDFLARED%" (
  echo cloudflared nao encontrado. Instalando com o winget...
  winget install --id Cloudflare.cloudflared -e --accept-source-agreements --accept-package-agreements
)
if not "%CLOUDFLARED%"=="cloudflared" if not exist "%CLOUDFLARED%" (
  echo [ERRO] Nao consegui instalar o cloudflared. Instale com: winget install Cloudflare.cloudflared
  pause
  exit /b 1
)

rem ---- Variaveis do Supabase (usadas no build) ----
if not exist ".env.local" (
  echo [ERRO] .env.local nao esta nesta pasta.
  echo Copie .env.local.example para .env.local e preencha com os dados do Supabase.
  pause
  exit /b 1
)

rem ---- Atualiza o codigo (git pull) ----
where git >nul 2>&1
if errorlevel 1 (
  echo [AVISO] Git nao encontrado: usando o codigo que ja esta nesta pasta.
) else if not exist ".git" (
  echo [AVISO] Esta pasta nao veio do git clone: usando o codigo que ja esta aqui.
) else (
  echo Buscando a versao mais recente no GitHub...
  git pull --ff-only
  if errorlevel 1 echo [AVISO] Nao consegui atualizar ^(sem internet ou arquivos alterados aqui^). Seguindo com a versao atual.
)

rem ---- Build ----
echo Conferindo dependencias...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo [ERRO] Falha no npm install.
  pause
  exit /b 1
)
echo Gerando o build do site...
call npm run build
if errorlevel 1 (
  echo [ERRO] O build falhou.
  pause
  exit /b 1
)

rem ---- Tunnel: cria, baixa as credenciais e gera o cloudflared.yml se precisar ----
node scripts\setup-tunnel.cjs "%CLOUDFLARED%"
if errorlevel 1 (
  pause
  exit /b 1
)

netstat -ano | findstr /r /c:":4173 .*LISTENING" >nul
if not errorlevel 1 (
  echo [AVISO] Ja tem algo rodando na porta 4173 ^(talvez o site ja esteja aberto^).
  echo Feche a janela antiga do servidor e rode este arquivo de novo.
  pause
  exit /b 1
)

echo Iniciando o servidor do site...
start "Site - servidor" cmd /k node scripts\serve.mjs

timeout /t 2 /nobreak >nul

echo Iniciando o tunnel da Cloudflare...
start "Site - tunnel" cmd /k ""%CLOUDFLARED%" tunnel --config cloudflared.yml run"

echo.
echo Pronto! Em alguns segundos o site estara no ar.
echo Para desligar, feche as janelas "Site - servidor" e "Site - tunnel".
timeout /t 10 >nul