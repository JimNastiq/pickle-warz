# La guerre des cornichons

Jeu d'artillerie au tour par tour, dans l'esprit de Worms, avec des cornichons. Il se joue dans le navigateur, sur téléphone ou sur ordinateur, et fonctionne hors ligne une fois installé.

## Contenu

- Carrière : 4 saisons, 20 matchs, 4 chefs
- 20 armes, vent, terrain destructible
- Partie rapide contre l'ordinateur, ou 2 joueurs sur le même appareil
- Sauvegarde automatique de la carrière et du match en cours

## Mettre en ligne

Dans le dépôt : **Settings > Pages > Deploy from a branch**, branche `main`, dossier `/ (root)`. Le jeu sera sur https://jimnastiq.github.io/pickle-warz/

## Installer sur iPhone

Ouvrir l'adresse dans Safari, puis **Partager > Sur l'écran d'accueil**.

## Modifier

| Dossier | Rôle |
|---|---|
| `src/` | code du jeu et images prêtes à l'emploi |
| `art/` | planches d'origine |
| `tools/build.py` | assemble `index.html` et `sw.js` |
| `src/habillage.css` | bois, papier et couvercles de l'interface |
| `tools/boutons.py` | peint ces matières (Playwright) |
| `tools/personnages.py` | prépare les planches de personnages |
| `tools/decoupe.py` | découpe les planches d'armes et de chapeaux (Pillow et NumPy) |
| `tools/decors.py` | décors et sols des saisons |

`index.html` et `sw.js` sont produits par `python3 tools/build.py`. Modifie `src/`, puis relance la commande.

## Polices

Chango et Grandstander, sous licence SIL Open Font License (textes dans `src/assets/fonts/`).
