#!/usr/bin/env bash
# À lancer une seule fois avec sudo : installe et démarre la mise à jour automatique.
set -euo pipefail
cp /var/www/rozana/deploy/rozana-auto-update.service /etc/systemd/system/
cp /var/www/rozana/deploy/rozana-auto-update.timer /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now rozana-auto-update.timer
echo "Mise à jour automatique activée (toutes les 2 minutes)."
systemctl list-timers rozana-auto-update.timer --no-pager | head -3
