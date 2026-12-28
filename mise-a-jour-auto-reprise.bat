@echo off
REM Rozana - reprendre la mise a jour automatique du VPS
chcp 65001 >nul
title Rozana - reprendre
echo Le mot de passe du VPS va etre demande (rien ne s'affiche quand tu tapes, c'est normal).
ssh -p 23044 etudiant@185.157.244.202 "rm -f /var/www/rozana/.deploy-paused; echo; echo 'REPRISE : le site se remet a jour tout seul (sous 2 minutes).'"
echo.
echo La fenetre reste ouverte : tu peux la fermer avec la croix.
cmd /k
