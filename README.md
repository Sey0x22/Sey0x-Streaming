# Sey0x Streaming - Guide de Déploiement Render

Ce projet est une application React moderne prête à être déployée.

## 🚀 Déploiement sur Render (Tutoriel)

Suivez ces étapes précises pour mettre votre site en ligne gratuitement.

### Étape 1 : GitHub
1. Créez un nouveau repository sur GitHub.
2. Envoyez tous les fichiers de ce dossier vers votre repository :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/NOM_DU_REPO.git
   git push -u origin main
   ```

### Étape 2 : Créer le projet sur Render
1. Allez sur [Render.com](https://render.com) et connectez-vous.
2. Cliquez sur le bouton **"New +"** en haut à droite.
3. Choisissez **"Static Site"**.
4. Connectez votre compte GitHub et sélectionnez le repository que vous venez de créer.

### Étape 3 : Configuration (Crucial pour que ça marche du premier coup)
Remplissez le formulaire avec ces valeurs exactes :

- **Name** : (Le nom de votre choix, ex: sey0x-streaming)
- **Branch** : `main`
- **Root Directory** : (Laissez ce champ vide)
- **Build Command** : `npm install && npm run build`
- **Publish Directory** : `dist`

Cliquez sur **"Create Static Site"**.

### C'est tout !
Render va cloner votre code, installer les dépendances (React, Vite, etc.) et construire le site.
Au bout de 1 à 2 minutes, vous verrez un lien vert (ex: `https://sey0x-streaming.onrender.com`). Cliquez dessus pour voir votre Netflix clone !

---

## Installation Locale (Pour tester sur votre PC)
Si vous voulez tester avant d'envoyer sur GitHub :
1. `npm install`
2. `npm run dev`