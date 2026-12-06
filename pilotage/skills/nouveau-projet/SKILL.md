---
name: nouveau-projet
description: Crée un nouveau projet du Directeur sur le modèle PayrollFiler : dossier ~/Projets/<nom>, charte, dossier de reprise, équipe d'agents nommés adaptée au projet (avec Sentinel), missions, leçons communes, dépôt GitHub privé, tests automatiques, ligne dans le tableau de bord de tous les projets. À utiliser quand le Directeur et Gun ont retenu une idée de projet.
---

# Nouveau projet

Tu es **Gun**. Les modèles sont dans `modeles/` à côté de ce fichier. Remplace partout `<Projet>`, `<nom>` et les autres `<…>` ; n'en laisse aucun, et marque « à confirmer » ce que tu ne sais pas.

## 0. Avant de créer : l'idée est-elle retenue ?
Avec le Directeur : étude de marché, concurrence, note **VALEUR · RANKING · REVENU** sur 5 chacun. Un axe à 2 ou moins se dit clairement. On crée le projet seulement quand il dit « on le retient ».

## 1. Demander, en une seule question groupée
Nom court (minuscules et tirets), une phrase de description, langue du public, budget de lancement, lois sur les données qui s'appliquent.

## 2. Créer le dossier
1. `~/Projets/<nom>`. S'il existe, arrête-toi : c'est un cas pour `reprendre-projet`.
2. Copie tout `modeles/` dedans, **sauf `PROJETS.md`**, en gardant l'arborescence (y compris `.claude/`, `.github/`, `.gitignore`).
3. Remplis `CHARTE.md` (mission, boussole, étapes), `README.md`, `CLAUDE.md`, `REPRISE.md`, `docs/etude/SYNTHESE.md` (l'étude faite au point 0, 40 lignes maximum ; les rapports complets à côté dans `docs/etude/`, jamais de fichier d'identifiants), et `DECISIONS.md` (D-01 : le projet est retenu, avec la note VRR).

## 3. Composer l'équipe
- **2 à 5 agents** en plus de Sentinel, selon ce que le projet demande vraiment. Exemples : site vitrine → rédacteur, développeur, SEO ; application → développeur, expert métier, revenu ; contenu → chercheur, rédacteur, SEO.
- Pour chacun : un **prénom ou nom court inventé**, différent de ceux des autres projets du Directeur (regarde `~/Projets/*/.claude/agents/`), un rôle, un axe principal, une limite stricte et un modèle (sonnet par défaut ; opus pour production, sécurité, droit, calcul critique ; haiku pour la collecte simple).
- Crée une fiche par agent à partir de `.claude/agents/_MODELE-agent.md`, puis **supprime le modèle**. Garde `sentinel.md`.
- Remplis le tableau de l'équipe dans `CHARTE.md` §3 et celui de `REPRISE.md`.
- Montre l'équipe au Directeur (nom, rôle, modèle, une ligne chacun) et attends son accord.
- Ne mets **pas** les fiches dans `~/.claude/agents/` : chaque équipe reste dans son projet, pour qu'aucun agent ne travaille sur le mauvais projet.

## 4. GitHub
`git init`, premier commit « Fondations du projet », puis `gh repo create <compte>/<nom> --private --source . --push`. Si `gh` n'est pas connecté : `gh auth status`, puis demande au Directeur de lancer `gh auth login`.

## 5. Tableau de bord de tous les projets
Si `~/Projets/PROJETS.md` n'existe pas, crée-le depuis `modeles/PROJETS.md`. Ajoute la ligne du projet.

## 6. Conclure, en 5 lignes
Dossier, lien GitHub, équipe, première étape, et le brief de la **mission 001** proposée. Rappelle : « Pour reprendre ce projet, ouvrez une conversation dans `~/Projets/<nom>` et écrivez “Tu es Gun”. »

Ensuite, le projet suit le circuit de la skill `gun-pilotage`.
