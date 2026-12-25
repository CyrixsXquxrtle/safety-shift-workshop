# Safety Shift: The Workshop Challenge

Lokales Review-Paket eines kleinen Decentraland SDK7-Prototyps. **Der Quelltext ist öffentlich auf GitHub. Der SDK7-TypeScript-Build und die Typprüfung liefen lokal in einer temporären Kopie erfolgreich. Die Szene wurde weder in Creator Hub/Explorer als Vorschau geöffnet noch in Decentraland veröffentlicht.** Dieses Paket ist nur zur Prüfung vorgesehen.

## Inhalt und Grenzen

Die Szene ist ein abstraktes Klick-Puzzle aus SDK7-Primitivelementen. Ein Klick auf den bernsteinfarbenen Marker ändert seine Farbe und den Hinweistext. Es gibt keine realen Sicherheitsanweisungen, externen Modelle, Konten, Wallet-Verbindungen oder Spielserver. Der Zustand ist nicht zwischen Spielern synchronisiert; Multiplayer wird nicht behauptet.

Das Spiel ist fiktionale Unterhaltung, keine Arbeitsschutzunterweisung und keine verbindliche HSEQ- oder Rechtsberatung. Sicherheitsinhalte müssen vor Veröffentlichung fachlich geprüft werden.

## Lizenz

Der Nutzer hat **GNU GPL Version 3 only** gewählt, also SPDX `GPL-3.0-only` ohne „or later“-Option. `package.json` verwendet denselben SPDX-Bezeichner; `LICENSE` enthält den vollständigen, unveränderten offiziellen GNU-GPLv3-Text. Der Lizenztext enthält am Ende ein allgemeines Beispiel für Lizenzhinweise, in dem GNU auch „or any later version“ als mögliche Formulierung zeigt. Für dieses Projekt gilt jedoch die konkrete Wahl **Version 3 only**, wie in SPDX und hier festgelegt.

Die verwendeten DCL-SDK-Pakete haben eigene Paketlizenzen; die Projektlizenz ersetzt diese nicht.

## Build und npm

The SDK7 TypeScript build and type checks passed locally in a temporary copy. No in-world preview or deployment has been completed.

`package.json` hat `"private": true`. Das verhindert ein versehentliches `npm publish` dieses Pakets. **Es macht ein GitHub-Repository nicht privat** und verhindert nicht, dass der Code in einem öffentlichen Repository sichtbar ist. Die vorgesehenen npm-Skripte `build` und `start` dienen nur dem lokalen SDK-Build beziehungsweise der lokalen Vorschau; ein Deploy-Skript ist nicht enthalten.

Die Szene ist mit `@dcl/sdk`, `@dcl/js-runtime` und `@dcl/sdk-commands` in Version `7.36.0` konfiguriert. Vor einer Installation der Abhängigkeiten beachten: Das offizielle `@dcl/sdk-commands`-Paket enthält ein Installationsskript, das `npx @dcl/sdk-commands get-context-files` ausführt. Decentraland kennzeichnet diesen Befehl als veraltet; er lädt einen nicht mehr gepflegten `/dclcontext`-Ordner herunter. Um diesen Download nicht unbemerkt auszulösen, wurden Abhängigkeiten nicht installiert und Build sowie Vorschau nicht ausgeführt. Vor einer späteren Installation muss dieses Verhalten ausdrücklich geprüft und entschieden werden.

Kostenfreie Dateiprüfungen ohne Paketinstallation:

```bash
python3 -m json.tool package.json >/dev/null
python3 -m json.tool scene.json >/dev/null
python3 -m json.tool tsconfig.json >/dev/null
```

Die lokal zu verwendende SDK-CLI-Version gibt in ihren Paketmetadaten Node.js `22.12.0` oder neuer an. Der SDK7-TypeScript-Build und die Typprüfung liefen lokal in einer temporären Kopie erfolgreich. Die Szene wurde weder in Creator Hub/Explorer als Vorschau geöffnet noch in Decentraland veröffentlicht.

## Decentraland-Ziel und Veröffentlichung

Es gibt **noch keine eigene World und kein bestätigtes Deploymentziel**. Die `0,0`-Koordinaten in `scene.json` sind ausschließlich Template-Platzhalter und keine Freigabe oder Behauptung von Land-/World-Eigentum. Vor einem späteren Deployment müssen eine geeignete eigene World und der vollständige sichtbare Inhalt geprüft und ausdrücklich bestätigt werden. Dieses lokale Review-Paket nimmt keine World-Änderung und keine Veröffentlichung vor.

## Quellen

- [Offizieller GNU-GPLv3-Text](https://www.gnu.org/licenses/gpl-3.0.txt)
- [Offizielle DCL SDK7 Scene-Vorlage](https://github.com/decentraland/sdk7-scene-template)
- [DCL CLI: lokal bauen und Vorschau starten](https://docs.decentraland.org/creator/scenes-sdk7/getting-started/using-the-cli)
- [DCL-Dokumentation: veralteter `get-context-files`-Download](https://docs.decentraland.org/creator/scene-editor/extend-with-code/overview)
- [DCL SDK Toolchain (Apache-2.0)](https://github.com/decentraland/js-sdk-toolchain)
