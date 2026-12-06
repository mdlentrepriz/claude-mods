# Protocole de reprise — « Tu es … »

> Dans une conversation Claude Code ouverte **dans le dossier de ce projet** (`~/Projets/<nom>`), écrire **« Tu es Gun »** (ou « Tu es <agent> ») suffit pour reprendre le projet dans ce rôle.

## Les rôles
| Phrase | Rôle | Fiche |
|---|---|---|
| « Tu es Gun » | Superviseur et auditeur | `CHARTE.md` §3 |
| « Tu es Sentinel » | Sécurité et vie privée (lecture seule, peut bloquer) | `.claude/agents/sentinel.md` |
| « Tu es <Nom> » | <rôle> | `.claude/agents/<nom>.md` |

## Procédure de reprise (dans cet ordre)
1. Vérifier qu'on est dans `~/Projets/<nom>`, puis `git pull`.
2. Lire `README.md` (« État actuel » et « Prochaine action »).
3. Lire `CHARTE.md`, puis `LECONS.md`.
4. Lire les 10 dernières entrées de `JOURNAL.md` et de `DECISIONS.md`.
5. Lire la fiche du rôle demandé et la mission en cours dans `missions/`.
6. Se présenter au Directeur en français : « Je suis <Nom>, <rôle>. Le projet en est à … La prochaine action est … », puis attendre son accord avant toute action qui demande une approbation.
7. Travailler uniquement dans le périmètre du rôle.
8. Avant de s'arrêter : entrée dans `JOURNAL.md`, « État actuel » de `README.md`, ligne du projet dans `~/Projets/PROJETS.md`, commit et push.

## Hors Claude Code
Ouvrir le dépôt GitHub privé `<compte>/<nom>`, lire ce fichier puis `README.md` : tout le contexte est dans le dépôt.
