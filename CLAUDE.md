# CLAUDE.md

## Arbeitsweise

Nutze in jeder Session diese zwei Plugin-Skills:

- `caveman:caveman` für Antworten: knapp, ohne Füllwörter. Code, Befehle und Fehlermeldungen bleiben unverändert.
- `ponytail:ponytail` für Code: kleinste vollständige Änderung, keine ungefragten Abstraktionen, Optionen oder Abhängigkeiten.

Sind sie nicht schon über ihre Hooks aktiv, lade beide zu Beginn der Session mit dem Skill-Tool.

Bei Coding-Aufgaben (Code schreiben, fixen, umbauen, reviewen) lade zuerst `ponytail:ponytail`.
Danach lade den passenden Aufgaben-Skill. Ponytail legt fest, wie klein die Änderung ist; der Aufgaben-Skill legt die Schritte und die Stoppbedingung fest.

- Neues Feature oder Integration: `caveman:lean-build`
- Bugfix oder kleine Verhaltensänderung: `caveman:surgical-patch`
- Umbau ohne Verhaltensänderung: `caveman:safe-refactor`

Fehlt ein Plugin, sag das einmal und arbeite nach den Regeln oben weiter.
Quelle der Plugins: Claude-Code-Marketplaces `juliusbrussee/caveman` und `DietrichGebert/ponytail` auf GitHub.
