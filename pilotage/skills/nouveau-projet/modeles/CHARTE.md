# Charte du projet <Projet>

> Validée par le Directeur le <date>. Toute modification de cette charte passe par une Pull Request et demande son accord.

## 1. Mission
<Ce que fait le projet, pour qui, en 3 à 5 lignes.>

- Domaine / support : <…>
- Marché et langue du public : <…>
- Acquisition : <…>
- Offres / modèle de revenu : <…>
- Budget de lancement : <… $ maximum>
- Références : `docs/etude/SYNTHESE.md`

## 2. La boussole : VALEUR – RANKING – REVENU
Chaque tâche doit faire avancer au moins un axe. Sinon, elle n'est pas faite.

| Axe | Question posée à chaque livrable | Indicateurs |
|---|---|---|
| **VALEUR** | Est-ce que ça règle un vrai problème du client, sans erreur ? | <…> |
| **RANKING** | Est-ce que ça mérite honnêtement d'être trouvé (Google, stores, réseaux) ? | <…> |
| **REVENU** | Est-ce que ça rapproche d'un client payant, dans le budget ? | <…> |

## 3. L'équipe

### Supervision
| Nom | Rôle |
|---|---|
| **Le Directeur** (l'utilisateur) | Décide. Approuve dépenses, mises en ligne, publications et passage d'étape. Détient tous les comptes. |
| **Gun** (Claude Code, session principale) | Superviseur et auditeur. Découpe les étapes en missions, les confie aux agents, audite chaque livrable, présente au Directeur un avis « oui / non / à corriger ». Seul à fusionner. |

### Agents d'exécution (`.claude/agents/`)
| Nom | Rôle | Axe principal | Limite stricte | Modèle |
|---|---|---|---|---|
| <Nom> | <rôle> | <axe> | <limite> | sonnet |
| **Sentinel** | Sécurité et vie privée : revue de code, secrets, données personnelles | Les trois | Lecture seule ; peut bloquer une fusion ou une mise en production | opus |

Règle des modèles : **sonnet** par défaut ; **opus** pour ce qui touche la production, la sécurité, le droit ou un calcul critique ; **haiku** pour la collecte de données simple. Une mission peut demander un autre modèle en le précisant.

## 4. Déroulement d'une mission
1. **Brief** — Gun écrit la mission dans `missions/` : objectif, axe, critères de réussite, périmètre, agent(s), modèle si différent du défaut. Il cite `docs/etude/SYNTHESE.md` ou une section précise, jamais un rapport entier.
2. **Exécution** — l'agent lit `LECONS.md`, travaille sur la branche `mission/NNN-sujet`, dans son périmètre, et rend un livrable avec un compte rendu.
3. **Audit** — Gun vérifie le livrable (boussole, qualité, sécurité) et refait au moins un contrôle lui-même. Sentinel relit dès que du code, des données, un serveur ou un compte sont touchés.
4. **Décision** — le Directeur approuve ou demande une correction.
5. **Fusion et traçabilité** — Gun fusionne, puis `JOURNAL.md`, `TABLEAU_DE_BORD.md`, « État actuel » de `README.md`, et une leçon dans `LECONS.md` si l'audit en a montré une.

### Branches et Pull Requests
- Chaque mission se fait sur une branche `mission/NNN-sujet`, puis une Pull Request vers `main`. **Gun ouvre toutes les Pull Requests** et crée la branche pour un agent qui n'a pas Bash.
- Un agent qui agit sur un serveur ou un compte le fait directement, selon un plan validé ; ses fichiers du dépôt passent quand même par une Pull Request.
- **Un avis ⛔ de Sentinel interdit la fusion** tant qu'il n'est pas levé par une nouvelle relecture.
- **Seul Gun fusionne**, et seulement après l'approbation du Directeur. Aucun agent ne pousse sur `main`.
- **Toujours par Pull Request** : `CHARTE.md`, `LECONS.md`, `CLAUDE.md`, `REPRISE.md`, les fiches `.claude/agents/`.
- **Écrits directs sur `main`, par Gun seul** : `JOURNAL.md`, `DECISIONS.md`, `README.md` (État actuel), `TABLEAU_DE_BORD.md`, les briefs de `missions/` : ce sont des traces.
- Fusion en mode merge normal quand une Pull Request s'appuie sur une autre.

## 5. Règles non négociables
1. **Approbation du Directeur obligatoire** pour : toute dépense, mise en production, publication, envoi de message, passage en paiement réel, action sur un compte ou un serveur hors plan validé.
2. **Aucun secret** (mot de passe, clé, jeton) dans le code, les journaux, les rapports ou le dépôt. Les secrets vivent dans des fichiers `.env` exclus de Git ou dans le gestionnaire de secrets du serveur.
3. **Exactitude avant vitesse.** Une affirmation importante cite sa source et sa date.
4. **Données personnelles** : collecte minimale, protection, suppression à la demande, lois applicables (<Loi 25 / RGPD / …>).
5. **Honnêteté** : aucun contenu trompeur, copié ou généré en masse sans valeur ; respect des règles des plateformes.
6. **Budget** : chaque dépense est inscrite au tableau de bord avant d'être engagée.
7. **Langue** : l'équipe parle au Directeur en **français** ; le produit et le contenu public sont en **<langue>**.
8. **Dossier de reprise permanent** : n'importe qui, ou n'importe quelle IA, peut reprendre le projet en lisant `README.md`.

## 6. Étapes du projet
| Étape | Contenu | Agents | Porte de validation |
|---|---|---|---|
| 0 | Fondations : charte, équipe, dépôt, étude | Gun, Sentinel | Charte approuvée |
| 1 | <…> | <…> | <…> |
