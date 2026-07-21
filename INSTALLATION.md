# Installation complète gratuite

## 1. Déployer le portfolio

1. Décompresse le ZIP.
2. Mets les fichiers dans ton dépôt GitHub.
3. Envoie les modifications :

```bash
git add .
git commit -m "Nouveau portfolio Sekou Kaba"
git push origin main
```

Netlify redéploiera automatiquement.

## 2. Configurer Gmail + Google Sheets

1. Ouvre Google Sheets.
2. Crée une feuille vide.
3. Clique sur `Extensions > Apps Script`.
4. Supprime le code existant.
5. Copie le contenu de `google-apps-script/Code.gs`.
6. Remplace `TON_ADRESSE_GMAIL@gmail.com`.
7. Enregistre.

## 3. Déployer Apps Script

1. Clique sur `Déployer`.
2. Choisis `Nouveau déploiement`.
3. Type : `Application Web`.
4. Exécuter en tant que : `Moi`.
5. Qui a accès : `Tout le monde`.
6. Autorise Google.
7. Copie l’URL qui se termine par `/exec`.

## 4. Connecter le formulaire

Dans `script.js`, remplace :

```javascript
const GOOGLE_SCRIPT_URL = "COLLE_ICI_TON_URL_GOOGLE_APPS_SCRIPT";
```

par ton URL réelle.

## 5. Ajouter tes coordonnées

Dans `index.html`, remplace :

- ton adresse email ;
- ton lien LinkedIn ;
- ton lien GitHub.

## 6. Ajouter ton CV

Place le PDF dans :

```text
assets/documents/sekou-kaba-cv.pdf
```

Tu pourras ensuite ajouter un bouton de téléchargement dans `index.html`.
