# Cosa Mangio?

App web (PWA) bilingue IT/FR : « Qu'est-ce que je mange ce soir ? ». 119 recettes (dont petits-déjeuners et desserts), swipe façon Tinder, filtres (temps, budget, personnes, type de plat, végétarien, végan, sans gluten, sans lactose), recherche, menu, liste de courses automatique avec quantités, et mode anti-gaspillage (ingrédients « à finir » prioritaires). Fonctionne hors-ligne et s'installe sur l'écran d'accueil.

- **Apprend tes goûts** : chaque swipe ajuste un score par ingrédient et type de plat ; les recettes « ✨ Pour toi » passent devant.
- **De saison** : les recettes aux légumes et fruits de saison sont mises en avant.
- **Mes recettes** : crée tes propres recettes avec photo, ingrédients (nouveaux ingrédients acceptés), quantités et étapes ; modifie-les ou supprime-les.
- **Rappel à 17h30** (onglet Menu) : bandeau dans l'app, notification si l'app est en arrière-plan, et sur Android avec l'app installée, même app fermée (synchro périodique de Chrome).
- **Partage** de la liste de courses et des recettes ; ajout des ingrédients manquants d'une recette à la liste.
- Langue choisie automatiquement selon le téléphone au premier lancement.

Site statique, sans build ni dépendance. Données sauvegardées dans le navigateur (`localStorage`).

## Lancer en local

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000 (le service worker nécessite http, pas `file://`).

## Déployer sur GitHub Pages

1. Créer un dépôt GitHub et y pousser le dossier (branche `main`).
2. Settings → Pages → Source : **GitHub Actions**.
3. Chaque push sur `main` redéploie via `.github/workflows/pages.yml`.

## Mettre à jour

- Recettes et ingrédients : `recipes.js`, `recipes2.js`, `recipes3.js` (petits-déjeuners, desserts, saisons, régimes).
- Les recettes créées par l'utilisateur restent dans son navigateur (`localStorage`, clé `cosamangio.mine`), photos comprises.
- La version du cache (`CACHE` dans `sw.js`) change toute seule à chaque déploiement GitHub Pages. En local seulement, l'incrémenter à la main.
