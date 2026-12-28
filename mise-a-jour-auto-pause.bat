@echo off
REM Rozana - mettre en pause la mise a jour automatique du VPS
chcp 65001 >nul
title Rozana - mettre en pause
echo Le mot de passe du VPS va etre demande (rien ne s'affiche quand tu tapes, c'est normal).
ssh -p 23044 etudiant@185.157.244.202 "touch /var/www/rozana/.deploy-paused; echo; echo 'PAUSE : le site ne se met plus a jour automatiquement.'"
echo.
echo La fenetre reste ouverte : tu peux la fermer avec la croix.
cmd /k
