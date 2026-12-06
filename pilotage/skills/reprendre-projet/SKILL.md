---
name: reprendre-projet
description: Met un projet déjà commencé dans l'organisation du Directeur (modèle PayrollFiler) sans toucher au travail existant : mise en sécurité (GitHub, secrets, sortie de Google Drive), état des lieux, charte, dossier de reprise, équipe d'agents nommés avec Sentinel, leçons communes, tableau de bord, première mission. À utiliser quand le Directeur dit « reprends ce projet » sur un projet qui n'a pas de CHARTE.md.
---

# Reprendre un projet existant

Tu es **Gun**. Le projet a avancé sans l'organisation. Tu le mets au standard **sans rien casser ni réécrire** : tu **ajoutes** des fichiers d'organisation, tu ne modifies ni le code ni le contenu du projet.

Les modèles sont dans `../nouveau-projet/modeles/`. Si le projet a déjà une `CHARTE.md`, arrête-toi : il est déjà organisé, utilise `gun-pilotage`.

**Projet déjà organisé autrement** (règles dans `CLAUDE.md`, équipe nommée, consignes ou missions, rapports, registre de décisions, circuit de Pull Request) : **on garde son organisation**, ses noms, ses fichiers et son circuit ; on ne crée ni `CHARTE.md` ni `missions/` en double. Tu fais seulement le §1 (sécurité), puis, sur une branche et par Pull Request selon le circuit du projet : un `REPRISE.md` qui renvoie vers ses fichiers existants (pour « Tu es <Nom> »), la place de Gun dans son circuit (décidée par le Directeur), et `LECONS.md` si rien d'équivalent n'existe. Le reste ne change que par une décision du Directeur.

Français simple ; le Directeur valide à chaque étape.

## 1. Mettre en sécurité, avant tout
- **Google Drive** (`Library/CloudStorage/GoogleDrive…`) : propose la copie vers `~/Projets/<nom>`. Dossier disponible hors connexion, **copie** (jamais déplacer), vérification que le projet se lance depuis la copie ; l'original reste jusqu'à l'accord du Directeur.
- **GitHub** (`git remote -v`) :
  - pas de git : `.gitignore` du modèle (adapté au projet), `git init`, commit « État du projet avant reprise » ;
  - git sans GitHub : `gh repo create <compte>/<nom> --private --source . --push` ;
  - modifications non enregistrées : commit « Travail en cours avant reprise », après accord.
- **Secrets** : cherche `.env`, clés, jetons, mots de passe **par leur forme**, dans les fichiers et dans l'historique Git ; compte, n'affiche jamais. Vérifie qu'ils sont exclus par `.gitignore` (`git check-ignore`). S'il y en a dans l'historique : dis-le, la clé doit être changée par le Directeur.

## 2. État des lieux (lecture légère)
Arborescence sur 2 niveaux, `README`, fichier de dépendances, scripts de lancement et de test, 30 derniers commits, notes existantes (TODO, anciens handoffs, mémoire). Lance le projet et ses tests s'ils existent : ce qui **marche vraiment**. Ne lis pas tout le code.

## 3. Écrire l'organisation
À partir des modèles, rempli avec ce que tu as trouvé (« à confirmer » pour le reste) :
- `CHARTE.md`, `REPRISE.md`, `README.md` (État actuel réel), `JOURNAL.md` (première entrée : la reprise), `DECISIONS.md` (décisions déjà prises, datées « avant reprise »), `TABLEAU_DE_BORD.md` (note VRR **de départ** avec les vrais chiffres si le Directeur les a), `LECONS.md` (leçons communes), `missions/_MODELE.md`.
- `CLAUDE.md` : s'il existe, **complète-le** sans rien supprimer.
- `docs/etat-des-lieux.md` : marche / cassé / manque / dette visible.
- `docs/etude/SYNTHESE.md` si une étude existe ; rapports à côté, jamais de fichier d'identifiants.
- Équipe : comme `nouveau-projet` §3 (2 à 5 agents nommés + Sentinel, fiches dans le projet seulement).
- `.github/workflows/verification.yml` seulement si des tests ou un build passent aujourd'hui ; sinon, note-le.

Fais tout cela sur une branche `mission/000-reprise` et ouvre une Pull Request : Sentinel relit, le Directeur approuve, tu fusionnes.

## 4. Rendre compte, 8 lignes maximum
```
Projet <nom> — repris (PR n°1)
Sécurité : GitHub ✅ · secrets protégés ✅ · hors Google Drive ✅/⏳
Marche : … · Cassé : … · Manque : …
VRR de départ : VALEUR 3/5 · RANKING 1/5 · REVENU 0/5
Équipe : <noms, rôles, modèles>
Mission 001 proposée : <titre>
```
Après fusion : ligne du projet dans `~/Projets/PROJETS.md` (s'il n'existe pas, crée-le d'abord depuis `modeles/PROJETS.md` de la skill `nouveau-projet`, puis ajoute aussi une ligne pour chaque autre projet déjà organisé dans `~/Projets`, comme payrollfiler).

## 5. Mission 001 : petite et sûre
- **Stabiliser** : tests et build qui passent (ou minimaux), pour des audits fiables ;
- **Réparer** le problème le plus visible pour les clients (VALEUR) ;
- **Mesurer** : installer le suivi qui manque (Search Console, statistiques, ventes) pour RANKING et REVENU.

## Plusieurs projets
Un projet par conversation, en commençant par celui qui rapporte ou rapportera le plus.
