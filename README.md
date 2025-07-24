# 📊 DreamAI Dashboard

Dashboard visuel pour suivre la progression de DreamAI vers €100k MRR!

## 🚀 Déploiement sur Netlify (SUPER SIMPLE!)

### Option 1: Manuelle (Recommandé)

1. **Connectez-vous à Netlify**
   - Allez sur [netlify.com](https://netlify.com)
   - Connectez-vous avec GitHub

2. **Déployez le dashboard**
   - Cliquez sur "Add new site" → "Import an existing project"
   - Choisissez GitHub
   - Cherchez "dreamai-master"
   - **IMPORTANT - Configuration:**
     - Base directory: `dreamai-dashboard`
     - Build command: `npm run build`
     - Publish directory: `dreamai-dashboard/out`
   - Cliquez sur "Deploy site"

3. **C'est tout!** 🎉
   - Votre dashboard sera live en 2-3 minutes
   - URL: https://[votre-nom].netlify.app

## 📱 Accès Mobile

Le dashboard fonctionne parfaitement sur mobile! Ajoutez-le à votre écran d'accueil:
- iPhone: Safari → Partager → Ajouter à l'écran d'accueil
- Android: Chrome → Menu → Ajouter à l'écran d'accueil

## 💻 Test Local

```bash
cd dreamai-dashboard
npm install
npm run dev
```
Ouvrez http://localhost:3000

## 🎯 Fonctionnalités

- ✅ **MRR tracking** en temps réel
- ✅ **Progression 300 jours** visualisée
- ✅ **Time tracker** (2h/jour max)
- ✅ **Micro-apps performance**
- ✅ **Commission pipeline**
- ✅ **Todo list** intégrée
- ✅ **Alertes** (OurCrowd deadline!)
- ✅ **Dark mode** par défaut
- ✅ **Mobile responsive**

## 📈 Mise à jour des données

Pour mettre à jour vos métriques après une vente, éditez `app/page.tsx`:

```javascript
// Ligne 24-28: Après votre première vente!
const stats = {
  mrr: 49,        // 💰 Changez à 49 après première vente!
  targetMRR: 1300,
  users: 1,       // 🎉 Changez à 1 après premier user!
  dailyRevenue: 49,
  // ...
};

// Ligne 47: Pour Voice2Text Pro
{ name: 'Voice2Text Pro', users: 1, revenue: 49, status: 'ready', progress: 100 },
```

## 🎨 Screenshots

Le dashboard affiche:
- Graphique de progression vers €100k MRR
- KPIs en temps réel (MRR, Users, Time, Runway)
- Status des micro-apps
- Pipeline de commissions
- Todo list du jour
- Alertes importantes

## 🔧 Configuration Netlify

Le fichier `netlify.toml` est déjà configuré pour un déploiement optimal de Next.js.

---

**"Building the cathedral, one stone at a time!"** 🏗️✨

Pour toute question: founder@dreamai.app