# claude-mods

Sept mods pour Claude Code qui réduisent la consommation de tokens, et un système de pilotage de projets (Gun, ses agents nommés et Sentinel).

| Mod | Ce qu'il fait |
|---|---|
| input-router | Envoie les messages simples (« ok », « merci », questions courtes) à un modèle plus léger (`sonnet` par défaut), seulement quand le cache est froid |
| effort-optimizer | Règle l'effort de réflexion de chaque requête : low / medium / high selon le message ; les sous-agents ne dépassent pas high |
| subagent-model-selector | Sous-agents sans modèle précisé : haiku pour Explore et web-fetch, sonnet pour la recherche et la lecture |
| cache-clock | Ligne d'état `cache : chaud 3:42`, notification une minute avant l'expiration |
| handoff | Écrit HANDOFF.md tout seul à 70 % de contexte, et juste avant l'expiration du cache quand tu fais une pause sur une grosse conversation (ou `/handoff` à tout moment) ; ensuite `/clear` puis « Lis @HANDOFF.md et continue » |
| efficient-browser-use | Texte plutôt que captures d'écran dans le navigateur ; 4 captures max par tour (réglable) |
| pilotage | L’organisation de tous les projets (modèle PayrollFiler) : Gun supervise et audite, agents nommés, missions en Pull Request, Sentinel, boussole Valeur · Ranking · Revenu |
| savings | `/savings` : tokens, utilisation du cache et économies pour la session, la journée et depuis le début (estimations) |

## Installation

Dans Claude Code, en terminal :

```
/plugin install effort-optimizer --marketplace mdlentrepriz/claude-mods
/plugin install subagent-model-selector --marketplace mdlentrepriz/claude-mods
/plugin install input-router --marketplace mdlentrepriz/claude-mods
/plugin install cache-clock --marketplace mdlentrepriz/claude-mods
/plugin install handoff --marketplace mdlentrepriz/claude-mods
/plugin install efficient-browser-use --marketplace mdlentrepriz/claude-mods
/plugin install savings --marketplace mdlentrepriz/claude-mods
/plugin install pilotage --marketplace mdlentrepriz/claude-mods
```

Réponds `y` pour ajouter la marketplace, puis choisis la portée « user ». Depuis un shell : `claude plugin install <mod> --marketplace mdlentrepriz/claude-mods`.

Dans l'application de bureau : + à côté de la zone de saisie → Plugins → Add marketplace `mdlentrepriz/claude-mods` → Add plugin.

## Au quotidien

1. Travaille normalement : les mods agissent seuls.
2. Surveille la ligne d'état (`route :`, `effort :`, `cache :`).
3. Sur une longue tâche : à la notification « HANDOFF.md est prêt », tape `/clear` puis « Lis @HANDOFF.md et continue ».
4. Le soir : `/savings`.

Les réglages (modèle léger, captures par tour) sont dans `/config`. Les coûts affichés sont des estimations, pas ta facture.

## Pilotage des projets (modèle PayrollFiler)

**Boussole :** chaque mission est jugée sur **VALEUR · RANKING · REVENU**.

| Qui | Rôle |
|---|---|
| Le Directeur | Décide et approuve (dépenses, mises en ligne, publications, fusions) |
| Gun | Superviseur et auditeur : écrit les missions, les confie aux agents, audite, seul à fusionner |
| Agents nommés | L'équipe du projet (2 à 5 + Sentinel), chacun avec son rôle, sa limite et son modèle |
| Sentinel | Sécurité et vie privée, en lecture seule ; un ⛔ bloque la fusion |

### Le circuit d'une mission
Brief dans `missions/` → branche `mission/NNN-sujet` → l'agent exécute → Gun ouvre la Pull Request → Gun et Sentinel relisent → le Directeur approuve → Gun fusionne → journal, décisions, tableau de bord, leçons.

### Les skills
- `nouveau-projet` : « Gun, on retient ce projet » → dossier `~/Projets/<nom>`, charte, reprise, équipe nommée, dépôt GitHub privé, tests automatiques, tableau de bord.
- `reprendre-projet` : « Gun, reprends ce projet » → mise en sécurité (GitHub, secrets, hors Google Drive), état des lieux, organisation ajoutée sans toucher au code, mission 001.
- `gun-pilotage` : le circuit commun, et « Gun, on en est où ? » depuis `~/Projets/PROJETS.md`.

### Fichiers de chaque projet
`README.md` (commencer ici) · `CHARTE.md` · `REPRISE.md` · `CLAUDE.md` · `DECISIONS.md` · `JOURNAL.md` · `LECONS.md` · `TABLEAU_DE_BORD.md` · `missions/` · `docs/etude/SYNTHESE.md` · `.claude/agents/` · `.github/workflows/verification.yml`

Pour reprendre un projet : ouvrir une conversation dans `~/Projets/<nom>` et écrire « Tu es Gun ».
