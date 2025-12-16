# Portail de connexion – Netlify (Functions)

Version prête pour **Netlify** (hébergement statique + **Functions** pour /login).

## Déploiement
1. Mettez ce dossier dans un repo Git et connectez-le à Netlify.
2. **Build settings** :
   - Build command: *(vide)*
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
3. **Variables d’environnement** (Site settings → Environment) :
   - `REDIRECT_URL` = `https://cartographie-oif.yulcom.ca/public-map`
   - `ACCOUNTS_JSON` = `{ "bureau.adm@francophonie.org":"Buradm@2025", "andre.boutna@francophonie.org":"Boutna@2025", "monique.vilayphonh@francophonie.org":"Vilayphonh@2025", "nom.prenom@francophonie.org":"Carto_OIF2@25" }`
   - (Optionnel) `ACCOUNTS_HASHED` = `{ "email":"$2b$10$hash...", ... }` si vous préférez stocker des hachés bcrypt.
4. Déployez et testez : saisissez un compte, vous serez redirigé vers la carto publique.

## Remarques
- Pas de session nécessaire : on redirige directement après authentification.
- Remplacez `public/BACKGROUND_IMAGE.jpg` par votre image.
