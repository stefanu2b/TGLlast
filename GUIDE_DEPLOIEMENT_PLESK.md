# Guide de Deploiement - The Good Lead sur Plesk

## Architecture du projet

Votre site est compose de **deux parties** :

| Partie | Technologie | Quoi deployer | Ou sur Plesk |
|--------|-------------|---------------|--------------|
| **Frontend** | React (HTML statique pre-rendu) | Dossier `frontend/build/` | `httpdocs/` |
| **Backend** | FastAPI (Python) | Dossier `backend/` | `api/` |

**Le frontend** est un site statique (HTML/CSS/JS) - pas besoin de Node.js en production.
**Le backend** est une API Python qui gere : le blog, les formulaires de contact, et l'envoi d'emails via Resend.

---

## BONNES PRATIQUES DE DEPLOIEMENT (IMPORTANT)

### REGLE D'OR : Copier et ecraser, JAMAIS supprimer puis re-uploader

Quand vous mettez a jour le site, ne supprimez JAMAIS les dossiers `httpdocs/` ou `api/` en entier. Cela supprime des fichiers critiques invisibles :

| Fichier cache | Emplacement | Pourquoi c'est critique |
|---------------|-------------|------------------------|
| `.htaccess` | `httpdocs/.htaccess` | Regles Apache (proxy API, routing React) |
| `.env` | `api/.env` | Secrets (MongoDB, Resend, etc.) |
| `blog/` | `httpdocs/blog/` | Articles de blog generes par le backend |

### Methode correcte de mise a jour

```bash
# FRONTEND : copier PAR-DESSUS (sans supprimer l'existant)
# Depuis votre ordinateur, uploadez les fichiers de frontend/build/
# dans httpdocs/ en ecrasant les fichiers existants

# BACKEND : pareil, copier par-dessus dans api/
```

### Que faire si vous avez accidentellement supprime des fichiers

Si `.htaccess` est perdu :
```bash
# Recreez-le (voir section .htaccess ci-dessous)
```

Si `api/.env` est perdu :
```bash
# Recreez-le avec les variables listees dans la section Etape 2
```

### Permissions - Commande unique apres deploiement

Executez cette commande UNE SEULE FOIS apres chaque deploiement :

```bash
# Remplacez <VOTRE_USER_PLESK> par votre utilisateur systeme Plesk
# (visible dans Plesk > Websites & Domains > votre domaine > System User)

PLESK_USER="thegoodlead.us_luvpkto0zu"

# Permissions frontend
sudo chown -R ${PLESK_USER}:psaserv /var/www/vhosts/thegoodlead.us/httpdocs/
sudo chmod -R 775 /var/www/vhosts/thegoodlead.us/httpdocs/

# Permissions backend
sudo chown -R ${PLESK_USER}:psaserv /var/www/vhosts/thegoodlead.us/api/
sudo chmod -R 775 /var/www/vhosts/thegoodlead.us/api/

# Ajouter www-data au groupe psaserv (une seule fois)
sudo usermod -aG psaserv www-data

# Redemarrer le backend
sudo systemctl restart thegoodlead-api
```

---

## Etape 1 : Telecharger le code

1. Dans Emergent, cliquez sur **"Save to GitHub"** ou **"Download Code"**
2. Vous obtenez une archive avec cette structure :

```
thegoodlead/
├── backend/
│   ├── server.py              # API Python
│   ├── blog_ssg.py            # Generateur HTML pour articles de blog
│   ├── seo_generator.py       # Generateur de pages statiques
│   ├── requirements.txt       # Dependances Python
│   └── .env                   # Variables d'environnement (A CONFIGURER)
├── frontend/
│   ├── build/                 # SITE STATIQUE PRET A DEPLOYER
│   │   ├── index.html
│   │   ├── static/
│   │   ├── sitemap.xml
│   │   ├── robots.txt
│   │   └── websites-for-.../  # Pages de niche pre-rendues
│   ├── src/                   # Code source (pas besoin en production)
│   └── package.json
```

---

## Etape 2 : Configurer les variables d'environnement du backend

### Fichier `backend/.env`

Ouvrez le fichier `backend/.env` et configurez-le comme ceci :

```env
MONGO_URL=mongodb+srv://VOTRE_USER:VOTRE_MOT_DE_PASSE@VOTRE_CLUSTER.mongodb.net/?appName=tgl
DB_NAME=thegoodlead_db
CORS_ORIGINS=https://thegoodlead.us,https://www.thegoodlead.us
RESEND_API_KEY=re_Ct9fCUfT_GY91p9fG5Rsqit6YwrfoA9Bc
CONTACT_EMAIL=contact@thegoodlead.us
SENDER_EMAIL=contact@thegoodlead.us
```

**Explications :**
- `MONGO_URL` : L'adresse de votre base MongoDB Atlas
- `DB_NAME` : Le nom de la base de donnees
- `CORS_ORIGINS` : Votre domaine (pour la securite des requetes API)
- `RESEND_API_KEY` : Votre cle API Resend (deja configuree)
- `CONTACT_EMAIL` : L'adresse qui recoit les formulaires
- `SENDER_EMAIL` : L'adresse qui envoie les emails (domaine verifie dans Resend)

---

## Etape 3 : Base de donnees MongoDB Atlas (gratuit)

1. Allez sur https://www.mongodb.com/cloud/atlas
2. Creez un compte gratuit
3. Creez un cluster (le tier gratuit M0 suffit)
4. Creez un utilisateur avec mot de passe
5. **IMPORTANT** : Dans "Network Access", autorisez l'IP de votre serveur Plesk
6. Copiez l'URL de connexion dans `MONGO_URL`

---

## Etape 4 : Deployer le Frontend (HTML statique)

### 4.1 Uploader les fichiers

Uploadez **tout le contenu** de `frontend/build/` dans le dossier `httpdocs/` de Plesk.
**ECRASEZ** les fichiers existants, ne supprimez pas le dossier.

```
httpdocs/
├── index.html
├── static/
├── sitemap.xml
├── robots.txt
├── services/index.html
├── portfolio/index.html
├── blog/index.html
├── contact-the-good-lead/index.html
├── websites-for-contractors-westchester-county-ny/
├── websites-for-restaurants-westchester-county-ny/
├── websites-for-medical-practices-westchester-county-ny/
├── websites-for-lawyers-westchester-county-ny/
├── websites-for-local-businesses-westchester-county-ny/
├── websites-for-ecommerce-westchester-county-ny/
└── .htaccess    <-- NE PAS SUPPRIMER
```

### 4.2 Configurer le .htaccess

Si le fichier `httpdocs/.htaccess` n'existe pas, creez-le :

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /

    # Rediriger les requetes API vers le backend Python
    RewriteRule ^api/(.*)$ http://localhost:8001/api/$1 [P,L]

    # Si le fichier ou dossier existe, le servir directement
    RewriteCond %{REQUEST_FILENAME} -f [OR]
    RewriteCond %{REQUEST_FILENAME} -d
    RewriteRule ^ - [L]

    # Sinon, servir index.html (React Router)
    RewriteRule ^ index.html [L]
</IfModule>

# Compression GZIP
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json
</IfModule>

# Cache des fichiers statiques (1 an)
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
</IfModule>
```

---

## Etape 5 : Deployer le Backend (API Python)

### 5.1 Uploader les fichiers

Le dossier `api/` doit contenir :

```
api/
├── server.py
├── blog_ssg.py
├── seo_generator.py
├── requirements.txt
└── .env             <-- NE PAS SUPPRIMER si deja present
```

### 5.2 Installer les dependances Python

```bash
cd /var/www/vhosts/thegoodlead.us/api
pip install -r requirements.txt
```

### 5.3 Service systemd

Le service backend doit etre configure ainsi :

```bash
sudo nano /etc/systemd/system/thegoodlead-api.service
```

```ini
[Unit]
Description=The Good Lead API
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/vhosts/thegoodlead.us/api
ExecStart=/usr/bin/python3 -m uvicorn server:app --host 0.0.0.0 --port 8001
Restart=always
EnvironmentFile=/var/www/vhosts/thegoodlead.us/api/.env

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable thegoodlead-api
sudo systemctl restart thegoodlead-api
```

---

## Etape 6 : Mettre a jour le site (deploiement suivant)

Quand vous modifiez le site dans Emergent et voulez re-deployer :

### Instructions pas-a-pas

1. **Telechargez le nouveau code** depuis Emergent
2. **Frontend** : Uploadez le contenu de `frontend/build/` dans `httpdocs/` **en ecrasant** (pas en supprimant)
3. **Backend** : Uploadez `server.py`, `blog_ssg.py`, `requirements.txt` dans `api/` **en ecrasant**
4. **NE TOUCHEZ PAS** a `api/.env` et `httpdocs/.htaccess`
5. **Permissions** :
```bash
PLESK_USER="thegoodlead.us_luvpkto0zu"
sudo chown -R ${PLESK_USER}:psaserv /var/www/vhosts/thegoodlead.us/httpdocs/
sudo chmod -R 775 /var/www/vhosts/thegoodlead.us/httpdocs/
sudo chown -R ${PLESK_USER}:psaserv /var/www/vhosts/thegoodlead.us/api/
sudo chmod -R 775 /var/www/vhosts/thegoodlead.us/api/
sudo systemctl restart thegoodlead-api
```

---

## Checklist finale

- [ ] `httpdocs/` contient le build frontend (18 pages HTML)
- [ ] `httpdocs/.htaccess` est present et correct
- [ ] `api/.env` est configure avec les bonnes variables
- [ ] MongoDB Atlas est accessible (IP du serveur autorisee)
- [ ] Le backend Python tourne : `systemctl status thegoodlead-api`
- [ ] SSL actif (HTTPS)
- [ ] Test API : `curl https://thegoodlead.us/api/blog` retourne du JSON
- [ ] Les formulaires envoient des emails a contact@thegoodlead.us
- [ ] sitemap.xml accessible : https://thegoodlead.us/sitemap.xml

---

## Depannage

| Probleme | Solution |
|----------|----------|
| API ne repond pas | `sudo systemctl status thegoodlead-api` puis `sudo journalctl -u thegoodlead-api -n 50` |
| Emails non recus | Verifier RESEND_API_KEY dans `api/.env` |
| Pages 404 | Verifier `.htaccess` et que les dossiers existent dans `httpdocs/` |
| Blog page spinner infini | Verifier que `curl https://thegoodlead.us/api/blog` retourne du JSON |
| CORS bloque | Verifier CORS_ORIGINS dans `api/.env` |
| Permission denied | Executer les commandes `chown`/`chmod` de la section Permissions |
