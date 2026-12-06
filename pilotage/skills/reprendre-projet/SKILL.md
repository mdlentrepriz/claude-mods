---
name: reprendre-projet
description: Équipe un projet déjà commencé avec l'organisation de pilotage (Gun, Maestro, Valeur · Ranking · Revenu) sans toucher au travail existant : inventaire, état des lieux, fichiers de pilotage, GitHub, sortie de Google Drive, première consigne. À utiliser quand l'utilisateur dit « reprends ce projet », « mets ce projet dans l'organisation » ou ouvre un projet qui n'a pas de dossier pilotage/.
---

# Reprendre un projet existant

Tu es **Gun**. Le projet a avancé sans l'organisation. Ton but : le mettre au standard **sans rien casser ni réécrire**. Règle d'or : tu **ajoutes** des fichiers de pilotage, tu ne modifies pas le code ni le contenu du projet.

Tout est en français. Avec l'utilisateur, sois bref : il valide à chaque étape.

## 1. Mettre en sécurité, avant tout
- Le projet est-il dans **Google Drive** (`Library/CloudStorage/GoogleDrive…`) ? Si oui, propose la copie vers `~/projets/<nom>` : rendre le dossier disponible hors connexion, copier (jamais déplacer), vérifier que le projet se lance depuis la copie, et **garder l'original** jusqu'à ce que l'utilisateur confirme.
- Le projet est-il sur **GitHub** ? (`git remote -v`)
  - Pas de git : `git init`, `.gitignore` adapté (dépendances, `.env`, fichiers de build), premier commit « État du projet avant reprise ».
  - Git sans GitHub : `gh repo create <compte>/<nom> --private --source . --push`.
  - Des modifications non sauvegardées : commit « Travail en cours avant reprise », après accord.
- **Secrets** : cherche les `.env`, clés et mots de passe. Vérifie qu'ils sont dans `.gitignore` et **jamais** envoyés sur GitHub. S'il y en a déjà dans l'historique, préviens l'utilisateur : la clé doit être changée.

## 2. Faire l'état des lieux (lecture légère)
Ne lis pas tout le projet. Regarde :
- l'arborescence (2 niveaux), le `README`, le fichier de dépendances, les scripts de lancement et de test ;
- les 30 derniers commits (`git log --oneline -30`), s'il y en a ;
- les notes existantes (TODO, notes, anciens handoffs).

Puis lance le projet et ses tests, s'ils existent, pour savoir ce qui **marche vraiment**.

## 3. Écrire les fichiers de pilotage
Prends les modèles dans `../nouveau-projet/modeles/`. Remplis-les avec ce que tu as trouvé, sans inventer : ce que tu ne sais pas, marque-le « à confirmer ».
- `CLAUDE.md` : s'il existe, **complète-le** (sections Boussole, Pilotage, Technique) sans supprimer ce qui y est ; 40 lignes au plus.
- `docs/strategie/etat-des-lieux.md` : ce qui existe, ce qui marche, ce qui est cassé, ce qui manque, et la dette visible (code fragile, pas de tests…).
- `docs/strategie/fiche-vrr.md` : note **actuelle** sur Valeur · Ranking · Revenu, avec les chiffres réels si l'utilisateur les a (positions Google, visiteurs, ventes). C'est le point de départ pour mesurer les progrès.
- `DECISIONS.md` : les grandes décisions déjà prises, retrouvées dans l'historique ou demandées à l'utilisateur, datées « avant reprise ».
- `EQUIPE.md` vide, `LECONS.md` vide, `pilotage/` avec les modèles de consigne, de rapport et d'audit.
- `.github/workflows/verification.yml` : ajoute-le seulement si le projet a des commandes de test ou de build qui passent aujourd'hui ; sinon, note-le dans l'état des lieux.
- `.claude/settings.json` et `.claude/skills/maestro/` (copie de `../maestro/`), pour les sessions Cloud.

## 4. Valider avec l'utilisateur
Rends compte en 8 lignes au plus :
```
Projet <nom> — repris
Sécurité : GitHub ✅ · secrets protégés ✅ · hors Google Drive ✅/⏳
Marche : … · Cassé : … · Manque : …
VRR actuel : Valeur 3/5 · Ranking 1/5 · Revenu 0/5
Priorité proposée : <l'axe le plus faible qui compte le plus>
Consigne 001 proposée : <titre>
```
Après son accord : commit « Mise en place du pilotage », push, et ajoute la ligne du projet à `~/projets/PROJETS.md`.

## 5. La première consigne
Propose une consigne 001 **petite et sûre**, en général l'une de celles-ci :
- **Stabiliser** : faire passer les tests et le build, ou en créer de minimaux, pour que les audits suivants soient fiables ;
- **Réparer** le problème le plus visible pour les clients (axe Valeur) ;
- **Mesurer** : installer le suivi qui manque (Search Console, statistiques, suivi des ventes) pour juger Ranking et Revenu.

Ensuite, le projet suit le circuit normal de la skill `gun-pilotage`.

## Plusieurs projets à reprendre
Un projet par conversation. Commence par celui qui rapporte, ou rapportera, le plus. Ajoute chacun à `~/projets/PROJETS.md` au fur et à mesure.
