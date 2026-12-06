# claude-mods

Sept mods pour Claude Code qui réduisent la consommation de tokens, et une équipe (Gun, Maestro et les membres) pour les projets.

| Mod | Ce qu'il fait |
|---|---|
| input-router | Envoie les messages simples (« ok », « merci », questions courtes) à un modèle plus léger (`sonnet` par défaut), seulement quand le cache est froid |
| effort-optimizer | Règle l'effort de réflexion de chaque requête : low / medium / high selon le message ; les sous-agents ne dépassent pas high |
| subagent-model-selector | Sous-agents sans modèle précisé : haiku pour Explore et web-fetch, sonnet pour la recherche et la lecture |
| cache-clock | Ligne d'état `cache : chaud 3:42`, notification une minute avant l'expiration |
| handoff | À 70 % de contexte, écrit HANDOFF.md tout seul (ou `/handoff` à tout moment) ; ensuite `/clear` puis « Lis @HANDOFF.md et continue » |
| efficient-browser-use | Texte plutôt que captures d'écran dans le navigateur ; 4 captures max par tour (réglable) |
| equipe | Gun (superviseur) engage Maestro, qui compose et nomme l'équipe du projet, choisit le modèle de chaque membre et écrit EQUIPE.md et PLAN.md |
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
/plugin install equipe --marketplace mdlentrepriz/claude-mods
```

Réponds `y` pour ajouter la marketplace, puis choisis la portée « user ». Depuis un shell : `claude plugin install <mod> --marketplace mdlentrepriz/claude-mods`.

Dans l'application de bureau : + à côté de la zone de saisie → Plugins → Add marketplace `mdlentrepriz/claude-mods` → Add plugin.

## Au quotidien

1. Travaille normalement : les mods agissent seuls.
2. Surveille la ligne d'état (`route :`, `effort :`, `cache :`).
3. Sur une longue tâche : à la notification « HANDOFF.md est prêt », tape `/clear` puis « Lis @HANDOFF.md et continue ».
4. Le soir : `/savings`.

Les réglages (modèle léger, captures par tour) sont dans `/config`. Les coûts affichés sont des estimations, pas ta facture.

## Travailler en équipe

1. Dis à Gun : « Engage Maestro pour <la mission> ».
2. Maestro compose l'équipe : il choisit le nombre de membres, invente leurs noms, leur donne un rôle, un modèle et une mission. Il écrit `EQUIPE.md` et `PLAN.md` dans le projet.
3. Gun te montre l'équipe : tu valides (ou tu changes).
4. Gun lance les membres, vérifie leur travail et te fait un compte rendu.
5. Plus tard : « Demande à <prénom> de … » : Gun relit `EQUIPE.md` et relance ce membre, sans repasser par Maestro.

Pour une petite tâche, Gun la fait seul : une équipe coûte plusieurs fois plus cher.
