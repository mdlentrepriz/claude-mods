# Leçons des audits — à lire avant chaque mission

> 20 règles au maximum. Chaque règle donne sa date et sa source. Une règle devenue inutile est retirée (suppression notée dans `JOURNAL.md`). Une nouvelle leçon n'entre ici qu'après un audit qui l'a montrée.
> Les règles ci-dessous viennent des audits de PayrollFiler et valent pour tous les projets.

## Vérification
1. **Vérifier l'état réel avant de supposer.** Toute mission sur un existant (serveur, code, compte) commence par une lecture. *(PayrollFiler, mission 001)*
2. **Relevé avant / relevé après** pour toute action sur un serveur ou un service en production ; la différence doit être celle attendue, rien d'autre. *(PayrollFiler, mission 002)*
3. **Tester sur le vrai objet, pas sur un témoin.** *(PayrollFiler, C8, Sentinel)*
4. **N'annoncer aucune valeur attendue non vérifiée** : écrire « à constater » plutôt qu'un chiffre deviné. *(PayrollFiler, Gun)*
5. **Un compte rendu distingue fait, vérifié et supposé.** Ce qui n'a pas été vu est signalé comme non vérifié. *(PayrollFiler, audit Gun)*
6. **Gun refait au moins un contrôle lui-même** après chaque mission, au lieu de se fier au seul compte rendu. *(PayrollFiler, audit Gun)*

## Secrets
7. **Un secret ne passe jamais en argument de commande** (visible dans `ps` et l'historique) : saisie masquée, entrée standard ou variable d'environnement. *(PayrollFiler, C9, Sentinel)*
8. **Les secrets sont saisis par le Directeur seul**, jamais lus, affichés ni recopiés par un agent ou par Gun. Pour vérifier, on compte, on n'affiche pas. *(PayrollFiler, C1)*
9. **Certaines commandes affichent des secrets sans prévenir** : jeter leur sortie ou les interdire. *(PayrollFiler, C7)*
10. **Une clé n'a que les droits nécessaires**, et ses droits sont vérifiés après création. *(PayrollFiler, C2 et C8)*

## Travail avec le Directeur
11. **Une seule commande à lancer pour le Directeur**, qui le guide pas à pas, s'arrête proprement sans afficher de secret, et peut être relancée sans casser ce qui est fait. *(PayrollFiler, D-19)*
12. **Français simple, sans jargon**, phrases courtes ; le détail technique va dans les documents. Une procédure trop longue est un défaut. *(PayrollFiler, retour du Directeur)*

## Économie
13. **Citer la synthèse ou une section précise**, jamais un rapport entier. *(PayrollFiler, D-23)*
