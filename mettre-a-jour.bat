@echo off
REM ============================================================
REM  Rozana - mise a jour du site en ligne (double-clique dessus)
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
ssh -t -p %PORT% %VPS% "export NVM_DIR=$HOME/.nvm; . $NVM_DIR/nvm.sh; set -e; cd /var/www/rozana; git pull; npm install; npm run build; mkdir -p /var/www/rozana-pocketbase/pb_migrations /var/www/rozana-pocketbase/pb_hooks; cp pb_migrations/*.js /var/www/rozana-pocketbase/pb_migrations/; cp pb_hooks/*.js /var/www/rozana-pocketbase/pb_hooks/; echo; echo 'Redemarrage (mot de passe sudo du VPS) :'; sudo systemctl restart rozana-pocketbase.service rozana.service; echo; systemctl is-active rozana.service rozana-pocketbase.service"
if errorlevel 1 (
  echo.
  echo [ERREUR] La mise a jour sur le VPS s'est arretee. Fais une capture de cette fenetre.
  echo.
  echo La fenetre reste ouverte : tu peux la fermer avec la croix.
  cmd /k
  exit /b 1
)

echo.
echo === Termine ! Ouvre https://rozana.ayyobi.fr en navigation privee. ===
echo La fenetre reste ouverte : tu peux la fermer avec la croix.
cmd /k
