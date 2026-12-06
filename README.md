# claude-mods

Sept mods pour Claude Code qui réduisent la consommation de tokens, et un système de pilotage de projets (Gun, Maestro et leurs équipes).

| Mod | Ce qu'il fait |
|---|---|
| input-router | Envoie les messages simples (« ok », « merci », questions courtes) à un modèle plus léger (`sonnet` par défaut), seulement quand le cache est froid |
| effort-optimizer | Règle l'effort de réflexion de chaque requête : low / medium / high selon le message ; les sous-agents ne dépassent pas high |
| subagent-model-selector | Sous-agents sans modèle précisé : haiku pour Explore et web-fetch, sonnet pour la recherche et la lecture |
| cache-clock | Ligne d'état `cache : chaud 3:42`, notification une minute avant l'expiration |
| handoff | Écrit HANDOFF.md tout seul à 70 % de contexte, et juste avant l'expiration du cache quand tu fais une pause sur une grosse conversation (ou `/handoff` à tout moment) ; ensuite `/clear` puis « Lis @HANDOFF.md et continue » |
| efficient-browser-use | Texte plutôt que captures d'écran dans le navigateur ; 4 captures max par tour (réglable) |
| pilotage | Gun pilote sur le Mac, Maestro exécute sur GitHub avec ses équipes nommées ; consignes, rapports, audits, fusion ; boussole Valeur · Ranking · Revenu |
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

## Pilotage des projets

**Boussole :** chaque idée, consigne, rapport et audit est jugé sur **Valeur · Ranking · Revenu**.

| Qui | Où | Fait quoi |
|---|---|---|
| Toi + Gun | Mac, session Local dans `~/projets` | Stratégie, étude de marché, décisions |
| Gun | Mac + GitHub | Rédige les consignes, audite, fusionne, met à jour le local |
| Maestro + équipes | Session Cloud sur le dépôt GitHub | Exécute, rend un rapport, ouvre une Pull Request |

### Le circuit
1. **Projet retenu** : « Gun, crée le projet » → skill `nouveau-projet` (dossier, squelette, dépôt GitHub privé, tests automatiques, tableau de bord).
2. **Consigne** : « Gun, rédige la consigne 001 » → `pilotage/CONSIGNE-001.md` sur GitHub.
3. **Exécution** : nouvelle session **Cloud** sur le dépôt → « Maestro, exécute pilotage/CONSIGNE-001.md » → équipe nommée, rapport, Pull Request.
4. **Audit** : « Gun, audite le rapport 001 » → tests, écarts, risques, critères, impact VRR → compte rendu en 8 lignes.
5. **Décision** : tu valides → Gun fusionne et met à jour ton dossier local. Ou correction (`CONSIGNE-001b`), ou refus.
6. **Point** : « Gun, on en est où ? » → tableau de bord `~/projets/PROJETS.md`.

### Projet déjà commencé
« Gun, reprends ce projet » → skill `reprendre-projet` : mise en sécurité (GitHub, secrets, sortie de Google Drive), état des lieux, fichiers de pilotage remplis avec l'existant, note VRR de départ, puis consigne 001 (stabiliser, réparer ou mesurer). Le code existant n'est pas modifié.

### Fichiers de chaque projet
`CLAUDE.md` · `DECISIONS.md` · `EQUIPE.md` · `docs/strategie/` (fiche VRR) · `pilotage/` (consignes, rapports, audits) · `.claude/skills/maestro/` (pour le Cloud) · `.github/workflows/verification.yml` (tests de chaque PR).
