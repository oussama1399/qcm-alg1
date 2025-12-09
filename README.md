# Comment utiliser l'application QCM

## 📌 Problème avec file:///

Les navigateurs modernes bloquent le chargement de fichiers JSON via `fetch()` depuis `file:///` pour des raisons de sécurité.

## ✅ Solutions

### Solution 1: Serveur HTTP avec Python (Recommandé)

1. Ouvrez PowerShell ou Command Prompt
2. Naviguez vers le dossier du projet:
```powershell
cd "C:\Users\najib\Desktop\cours de soutien mi\qcm alg1"
```

3. Lancez un serveur HTTP:
```powershell
python -m http.server 8000
```

4. Ouvrez votre navigateur et allez à:
```
http://localhost:8000/index.html
```

### Solution 2: Live Server (VS Code)

1. Installer l'extension "Live Server" dans VS Code
2. Clic droit sur `index.html`
3. Sélectionner "Open with Live Server"

### Solution 3: Serveur Node.js

```powershell
npx http-server -p 8000
```

## 🎯 Liens ajoutés

Votre site web https://oussama1399.github.io/annonce/ est maintenant accessible depuis:

### Page QCM (index.html)
- **Footer** - Lien "Site Web"

### Page À Propos (about.html)
- **Section CTA** - Bouton "Visitez Mon Site Web" (bleu outline)
- **Footer** - Lien "Site Web"

### Page Accompaniment (accompaniment.html)
- **Section Contact** - Bouton "Site Web Complet" (blanc outline)
- **Footer** - Lien "Site Web"

Tous les liens s'ouvrent dans un nouvel onglet (`target="_blank"`).

## 🎨 Personnalisation effectuée

✅ Supprimé les modules: Physique, Probabilités, Autres Modules
✅ Ajouté le lien vers votre site complet
✅ Adapté le JSON pour vos questions
✅ Design élégant bleu marine et or

L'application est prête à être utilisée ! 🎉
