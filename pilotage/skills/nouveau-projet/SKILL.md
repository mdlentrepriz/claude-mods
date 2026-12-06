---
name: nouveau-projet
description: Crée un nouveau projet prêt pour le pilotage Gun et Maestro : dossier dans ~/projets, squelette de fichiers, dépôt GitHub privé, tests automatiques, et ligne dans le tableau de bord. À utiliser quand l'utilisateur et Gun ont retenu un projet, ou pour équiper un projet existant.
---

# Nouveau projet

Les modèles de fichiers sont dans le dossier `modeles/` à côté de ce fichier. Remplace partout `<Projet>` et les autres `<…>` par les vraies valeurs ; n'en laisse aucun.

## 1. Demander (une seule question groupée)
Nom court du projet (minuscules et tirets, par exemple `site-plombier`), une phrase de description, le type (site, application, contenu…), et le compte GitHub.

## 2. Créer
1. `mkdir -p ~/projets/<nom>` ; s'il existe déjà, ne l'écrase pas : ajoute seulement les fichiers manquants.
2. Copie le contenu de `modeles/` dans le projet (y compris `LECONS.md`), sauf `PROJETS.md`, en gardant l'arborescence : `.claude/`, `.github/`, `docs/`, `pilotage/`, et les fichiers de la racine.
3. Copie la skill `maestro` (le dossier `../maestro/` à côté de ce fichier) dans `.claude/skills/maestro/` du projet : Maestro la trouvera ainsi en session Cloud.
4. Remplis `CLAUDE.md` avec ce que tu sais déjà, en 40 lignes au plus.
5. Range l'étude de marché et la fiche VRR dans `docs/strategie/`, et la décision de lancer le projet dans `DECISIONS.md`.

## 3. GitHub
`git init`, premier commit, puis `gh repo create <compte>/<nom> --private --source . --push`. Si `gh` n'est pas connecté, dis à l'utilisateur de lancer `gh auth login`.

## 4. Tableau de bord
Si `~/projets/PROJETS.md` n'existe pas, crée-le depuis `modeles/PROJETS.md`. Ajoute la ligne du projet.

## 5. Conclure
En 4 lignes : le dossier, le lien GitHub, et la prochaine étape, c'est-à-dire la consigne 001 (souvent le socle du projet).
