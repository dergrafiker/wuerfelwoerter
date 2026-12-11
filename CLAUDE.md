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

Bei Feature und Bugfix lade zusätzlich `mattpocock-skills:tdd` und arbeite test-first (red → green).
TDD legt den Test-Zyklus fest; der Aufgaben-Skill legt Umfang und Stoppbedingung fest.

Fehlt ein Plugin, sag das einmal und arbeite nach den Regeln oben weiter.
Quelle der Plugins: Claude-Code-Marketplaces `juliusbrussee/caveman`, `DietrichGebert/ponytail` und `mattpocock/skills` auf GitHub.

## Code-Stil

Beim Schreiben und Reviewen von JavaScript gilt der [MDN JavaScript Code Style Guide](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Code_style_guide/JavaScript).
Ist `developer.mozilla.org` gesperrt, lies die Quelle: `https://raw.githubusercontent.com/mdn/content/main/files/en-us/mdn/writing_guidelines/code_style_guide/javascript/index.md`.
Bei Widerspruch gewinnen `eslint.config.js` und `.prettierrc.json`: `npm run check` muss grün bleiben.
