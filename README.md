# Lab 6 — Intégration MySQL et gestion asynchrone avec Node.js

**Réalisé par BOUDAD Yasser**

Le projet [`product-api`](product-api/) utilise Express et `mysql2/promise` pour gérer les produits et leurs catégories dans `lab_product`. Les vérifications ont été réalisées avec Node.js 24.20.0 et MariaDB 12.3.4, comme adaptation de l’environnement MySQL du [sujet](https://mliaedu.toubkalit.com/student/courses/53/labs/507).

## Installation et lancement

Depuis le dossier `product-api`, exécuter les scripts avec un compte d’administration MariaDB ou MySQL.

```bash
npm ci
sudo mariadb < sql/create_database.sql
sudo mariadb < sql/seed_data.sql
```

Créer l’utilisateur dédié du sujet et lui donner accès à `lab_product`.

```sql
CREATE USER 'lab_user'@'localhost' IDENTIFIED BY '<mot-de-passe-local>';
GRANT ALL PRIVILEGES ON lab_product.* TO 'lab_user'@'localhost';
```

Le fichier `.env` est ignoré par Git. Renseigner `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT` et `PORT` avec les paramètres locaux. La vérification utilisait une instance MariaDB isolée sur le port `33306`. La configuration locale fournie utilise le port standard `3306`.

```bash
npm start
```

## Base de données et historique Git

![Tables, données initiales et historique Git local dans Konsole](Screenshot_20261209_111945.png)

Les scripts SQL créent les tables `categories` et `products`, puis chargent les trois catégories et les trois produits du sujet. La clé étrangère relie chaque produit à sa catégorie.

## Recherche, validation et transactions

Le point d’entrée `index.js` monte les routes `/api/products` et `/api/categories`. Les routes utilisent les contrôleurs, les services et les repositories. Le middleware de validation vérifie les entrées avant l’accès à la base.

`GET /api/products/search` applique les filtres de nom, de prix et de catégorie ainsi que le tri et la pagination. Le paramètre `sort` accepte les colonnes de tri prévues. Une catégorie associée à des produits ne peut pas être supprimée par l’API.

`POST /api/products` accepte `categoryName` pour le scénario transactionnel du sujet. La transaction crée ou réutilise la catégorie avec le produit. Lors d’un échec provoqué sur l’insertion du produit dans la base de vérification, la nouvelle catégorie a également été annulée.

## Vérifications avec cURL

![Création, lecture et suppression du produit avec cURL dans Konsole](Screenshot_20261209_111946.png)

La création de « Casque audio » a renvoyé `201`. La lecture a renvoyé `200`, la suppression `204` et la lecture suivante `404`.

![Recherche, validation et refus de suppression dans Konsole](Screenshot_20261209_111948.png)

La recherche paginée a renvoyé le produit attendu avec `200`. Le produit invalide et la suppression d’une catégorie encore liée à un produit ont chacun renvoyé `400`.

## Vérifications avec Postman

La [collection Product API](product-api/Product%20API.postman_collection.json) peut être importée dans Postman. Elle couvre le CRUD des produits et des catégories, la recherche, la pagination et les deux scénarios de transaction. Son exécution locale a réussi avec 21 requêtes et 38 assertions.

Les captures ci-dessous proviennent de l’application de bureau Postman. La collection complète a été exécutée localement avec Postman CLI.

![Liste des produits dans Postman](Screenshot_20261209_112447.png)

La liste des produits renvoie les trois produits initiaux avec `200`.

![Liste des catégories dans Postman](Screenshot_20261209_112449.png)

La liste des catégories renvoie `200` et les trois catégories du sujet.

![Recherche paginée dans Postman](Screenshot_20261209_112451.png)

La recherche avec filtre de prix, tri et pagination renvoie le T-shirt avec `200`.

![Création transactionnelle dans Postman](Screenshot_20261209_112636.png)

La création de « Clavier compact » avec une nouvelle catégorie renvoie `201` et l’identifiant de cette catégorie.

![Modification du prix dans Postman](Screenshot_20261209_112641.png)

La modification du prix du clavier à `42,99` renvoie `200`.

![Suppression du produit dans Postman](Screenshot_20261209_112718.png)

La suppression du produit renvoie `204` avec un corps vide.

![Produit supprimé introuvable dans Postman](Screenshot_20261209_112720.png)

La consultation après suppression renvoie `404`.
