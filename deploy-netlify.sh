#!/bin/bash

# Script automatique de déploiement Netlify
echo "🚀 Déploiement automatique sur Netlify..."

# Build le projet
echo "📦 Building project..."
npm run build

# Créer un dossier de déploiement
echo "📁 Préparation du dossier de déploiement..."
mkdir -p netlify-deploy
cp -r out/* netlify-deploy/ 2>/dev/null || cp -r .next netlify-deploy/

# Créer le fichier index.html de fallback
cat > netlify-deploy/index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>DreamAI Dashboard 300 Jours</title>
    <meta http-equiv="refresh" content="0; url=/">
    <script>window.location.href = '/';</script>
</head>
<body>
    <p>Chargement du dashboard...</p>
</body>
</html>
EOF

# Créer _redirects pour Netlify
echo "/*    /index.html   200" > netlify-deploy/_redirects

# Zip pour déploiement manuel
echo "📦 Création du fichier de déploiement..."
zip -r dreamai-dashboard-netlify.zip netlify-deploy/*

echo "✅ Déploiement prêt!"
echo ""
echo "📋 INSTRUCTIONS FINALES:"
echo "1. Ouvrez https://app.netlify.com/drop"
echo "2. Glissez le fichier dreamai-dashboard-netlify.zip"
echo "3. Votre site sera en ligne immédiatement!"
echo ""
echo "🎯 Ou utilisez cette commande pour ouvrir automatiquement:"
echo "open https://app.netlify.com/drop && open ."