@echo off
REM ============================================================
REM  Rozana - envoi sur GitHub + installation de la mise a jour automatique du VPS
REM  1) envoie le code sur GitHub
REM  2) se connecte au VPS, met a jour, construit et redemarre
REM  Les mots de passe sont tapes par toi dans cette fenetre :
REM  ils ne sont jamais enregistres dans ce fichier.
REM ============================================================
chcp 65001 >nul
title Rozana - mise a jour
cd /d "%~dp0"

echo.
echo === 1/2 : envoi du code sur GitHub ===
git add -A
git commit -m "mise a jour" >nul 2>&1
git push
if errorlevel 1 (
  echo.
  echo [ERREUR] L'envoi sur GitHub a echoue. Lis le message ci-dessus.
  echo.
  echo La fenetre reste ouverte : tu peux la fermer avec la croix.
  cmd /k
  exit /b 1
)

echo.
REM Adresse et port SSH du VPS (modifie ici si ca change un jour)
set "VPS=etudiant@185.157.244.202"
set "PORT=23044"

echo.
echo === 2/2 : mise a jour sur le VPS (%VPS%, port %PORT%) ===
echo Le mot de passe du VPS va etre demande (rien ne s'affiche quand tu tapes, c'est normal).
echo.
ssh -t -p %PORT% %VPS% "export NVM_DIR=$HOME/.nvm; . $NVM_DIR/nvm.sh; set -e; cd /var/www/rozana; if [ ! -d .git ]; then echo 'Liaison du dossier avec GitHub...'; git init -q; git remote add origin https://github.com/ayyobi/rozana.git; fi; git fetch -q origin main; git checkout -q origin/main -- deploy; echo; echo 'Installation de la mise a jour automatique (mot de passe sudo du VPS) :'; sudo bash deploy/install-auto-update.sh; echo; echo 'Premiere mise a jour en cours (1 a 2 minutes)...'; sudo systemctl start rozana-auto-update.service || true; sudo journalctl -u rozana-auto-update.service -n 15 --no-pager -o cat; echo; systemctl is-active rozana.service rozana-pocketbase.service rozana-auto-update.timer"
if errorlevel 1 (
  echo.
  echo [ERREUR] La mise a jour sur le VPS s'est arretee. Fais une capture de cette fenetre.
  echo.
  echo La fenetre reste ouverte : tu peux la fermer avec la croix.
  cmd /k
  exit /b 1
)

echo.
echo === Termine ! Desormais le VPS se met a jour tout seul apres chaque Push (2 min). ===
echo La fenetre reste ouverte : tu peux la fermer avec la croix.
cmd /k
