# Portail de connexion – Netlify (Functions)

Version prête pour **Netlify** (hébergement statique + **Functions** pour /login).

## Déploiement
1. Mettez ce dossier dans un repo Git et connectez-le à Netlify.
2. **Build settings** :
   - Build command: *(vide)*
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
3. **Variables d'environnement** (Site settings → Environment), à saisir **uniquement dans l'interface Netlify**, jamais dans ce dépôt :
   - `REDIRECT_URL` = URL de la carte vers laquelle rediriger après connexion.
   - `ACCOUNTS_HASHED` = `{ "prenom.nom@exemple.org": "$2b$10$<hache bcrypt>", ... }` (recommandé : les mots de passe ne sont stockés que sous forme hachée).
   - `ACCOUNTS_JSON` = `{ "prenom.nom@exemple.org": "<mot de passe>", ... }` (mode de secours en clair, à éviter).
4. Déployez et testez : saisissez un compte, vous serez redirigé vers la carte.

Pour produire un haché bcrypt : `node -e "require('bcrypt').hash(process.argv[1], 10).then(console.log)" 'mot-de-passe'`.

## Sécurité
- Aucun identifiant ni mot de passe ne doit figurer dans ce dépôt, ni dans le README, ni dans le code, ni dans `netlify.toml`.
- Tout mot de passe ayant déjà été publié dans l'historique git doit être considéré comme compromis et changé.
- Privilégiez `ACCOUNTS_HASHED` ; `ACCOUNTS_JSON` n'existe que pour la compatibilité.

## Remarques
- Pas de session nécessaire : on redirige directement après authentification.
- Remplacez `public/BACKGROUND_IMAGE.jpg` par votre image.
