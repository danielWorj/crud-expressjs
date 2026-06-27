# CRUD – Express.js – Prisma – MySQL

Guide d'installation et de configuration d'une application backend Node.js avec Express, Prisma ORM et MySQL.

---

## Étapes d'initialisation

### 1. Initialiser le projet Node.js

```bash
npm init -y
```

> Crée le fichier `package.json` avec les valeurs par défaut (`-y` = yes à tout).

---

### 2. Installer Express et dotenv

```bash
npm install express dotenv
```

> - **express** : framework web pour créer les routes et le serveur HTTP.
> - **dotenv** : charge les variables d'environnement depuis le fichier `.env`.

---

### 3. Installer Prisma

```bash
npm install prisma@5 @prisma/client@5
```

> - **prisma** : outil CLI pour générer le schéma et gérer les migrations.
> - **@prisma/client** : client généré automatiquement pour interagir avec la base de données dans le code.

---

### 4. Initialiser Prisma

```bash
npx prisma init
```

> ⚠️ **Correction** : la commande est `prisma init`, pas `prisma generate`.  
> `init` crée le dossier `prisma/` avec le fichier `schema.prisma` et ajoute `DATABASE_URL` dans `.env`.  
> `generate` sert à (re)générer le client Prisma *après* avoir défini les modèles.

---

### 5. Créer la première migration

```bash
npx prisma migrate dev --name initial
```


---

### 6. Installer nodemon (développement)

```bash
npm install nodemon --save-dev
```

> ⚠️ **Correction** : nodemon doit être installé en dépendance de développement (`--save-dev`), pas en production.  
> **nodemon** redémarre automatiquement le serveur à chaque modification de fichier.

---

### 7. Modifier `package.json`

Après la propriété `"main"`, ajouter `"type": "module"` pour activer les imports ES Modules.  
Dans `"scripts"`, ajouter le script de démarrage :

```json
{
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "nodemon index.js"
  }
}
```

> `"type": "module"` permet d'utiliser `import/export` au lieu de `require()`.  
> `"start": "nodemon index.js"` lance le serveur avec rechargement automatique via `npm start`.

---

### 8. Créer et éditer le fichier `.env`

```bash
touch .env
```

Contenu minimal du `.env` :

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/NOM_BASE"
PORT=3000
```

> Remplace `USER`, `PASSWORD` et `NOM_BASE` par tes propres valeurs MySQL.  
> Ce fichier **ne doit jamais être versionné** → ajoute `.env` dans ton `.gitignore`.

---

### 9. Éditer `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

// Exemple de modèle :
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  createdAt DateTime @default(now())
}
```

> Définis ici tous tes modèles (tables). Après chaque modification, relance :
> ```bash
> npx prisma migrate dev --name nom_de_la_migration
> ```

---

## Récapitulatif des commandes

| Étape | Commande |
|-------|----------|
| Init projet | `npm init -y` |
| Installer dépendances | `npm install express dotenv` |
| Installer Prisma | `npm install prisma@5 @prisma/client@5` |
| Initialiser Prisma | `npx prisma init` |
| Créer migration | `npx prisma migrate dev --name initial` |
| Installer nodemon | `npm install nodemon --save-dev` |
| Lancer le serveur | `npm start` |
| Ouvrir Prisma Studio | `npx prisma studio` |