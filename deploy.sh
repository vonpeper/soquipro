#!/usr/bin/env bash
# ==============================================================================
# Script de Despliegue Oficial en VPS (propodvps1) para SoquiPro
# Dominio: https://soquipro.com (y https://www.soquipro.com)
# Servidor: 66.94.114.222:2226 (Usuario: jose) vía ProxyJump dc
# ==============================================================================
set -e

VPS_HOST="${VPS_HOST:-propodvps1}"
REMOTE_SRC="/opt/stacks/soquipro/src"
SUDO_PASS="BvJhdx2S77NOv3Oqx62UwsX/"

echo "=================================================================="
echo "🚀 [1/5] Iniciando despliegue de SoquiPro hacia $VPS_HOST..."
echo "=================================================================="

# 0. Asegurar que el directorio remoto exista
ssh "$VPS_HOST" "echo '$SUDO_PASS' | sudo -S bash -c 'mkdir -p $REMOTE_SRC && chown -R jose:jose /opt/stacks/soquipro'"

# 1. Sincronizar código fuente local al VPS vía rsync
echo "📦 [2/5] Sincronizando código fuente a $REMOTE_SRC..."
rsync -avz --delete \
  -e "ssh" \
  --exclude "node_modules" \
  --exclude ".next" \
  --exclude ".git" \
  --exclude "*.log" \
  --exclude ".DS_Store" \
  ./ "$VPS_HOST:$REMOTE_SRC/"

# 2. Compilar contenedor, apagar WordPress e iniciar Next.js con Podman
echo "🐳 [3/5] Construyendo imagen de producción con Podman en el servidor..."
ssh "$VPS_HOST" "
  echo '$SUDO_PASS' | sudo -S bash -c '
    set -e
    cd $REMOTE_SRC

    echo \"🔨 Compilando imagen localhost/soquipro:latest...\"
    podman build -t localhost/soquipro:latest .

    echo \"🛑 [4/5] Desactivando contenedor anterior de WordPress...\"
    if [ -f /etc/containers/systemd/soquipro_wordpress.container ]; then
      systemctl stop soquipro_wordpress || true
      systemctl disable soquipro_wordpress || true
      mv /etc/containers/systemd/soquipro_wordpress.container /etc/containers/systemd/soquipro_wordpress.container.disabled
    fi

    echo \"📋 Copiando soquipro.container a /etc/containers/systemd/...\"
    cp $REMOTE_SRC/soquipro.container /etc/containers/systemd/soquipro.container

    echo \"🔄 Recargando Quadlet y reiniciando soquipro.service...\"
    /usr/libexec/podman/quadlet -dryrun >/dev/null
    systemctl daemon-reload
    systemctl restart soquipro

    echo \"⏳ Esperando inicialización del contenedor...\"
    sleep 6
    podman ps --filter name=soquipro --format \"table {{.Names}}\t{{.Status}}\t{{.Ports}}\"
  '
"

# 3. Comprobación de respuesta HTTP/HTTPS
echo "🔍 [5/5] Verificando respuesta HTTP/HTTPS en producción..."
sleep 4

APEX_STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://soquipro.com || echo "000")
WWW_STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://www.soquipro.com || echo "000")

echo "------------------------------------------------------------------"
echo "🌐 https://soquipro.com     -> HTTP $APEX_STATUS"
echo "🌐 https://www.soquipro.com -> HTTP $WWW_STATUS"
echo "------------------------------------------------------------------"

if [ "$APEX_STATUS" = "200" ] && [ "$WWW_STATUS" = "200" ]; then
  echo "✅ ¡DESPLIEGUE EXITOSO! WordPress ha sido sustituido por la nueva landing Next.js."
else
  echo "⚠️ Advertencia: Código HTTP recibido ($APEX_STATUS / $WWW_STATUS). Verificando logs del servicio:"
  ssh "$VPS_HOST" "echo '$SUDO_PASS' | sudo -S journalctl -u soquipro -n 30 --no-pager"
fi
