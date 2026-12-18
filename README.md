# Spartaner-Tracker als App auf Handy und PC

Diese Anleitung macht aus dem Tracker eine echte App auf deinem Startbildschirm. Sie funktioniert auch offline, und Handy und PC gleichen ihre Daten automatisch ab. Beides ist kostenlos: GitHub Pages stellt die App ins Netz, Firebase von Google speichert deine Daten. Du brauchst etwa 20–30 Minuten, am besten am PC.

## Was in diesem Paket ist

| Datei | Wozu |
| --- | --- |
| `index.html` | Die App selbst |
| `foods.js` | Lebensmittel-Datenbank (rund 400 Lebensmittel, Nährwerte pro 100 g) und 46 Standardrezepte |
| `config.js` | Deine Firebase-Zugangsdaten, trägst du in Schritt 3 ein |
| `sw.js` | Macht die App offline nutzbar |
| `manifest.webmanifest` und Ordner `icons` | Name und Symbol der App auf dem Startbildschirm |
| `firestore.rules` | Regel, dass nur du deine Daten lesen und schreiben kannst |

## Schritt 1: App bei GitHub ins Netz stellen

1. Auf [github.com](https://github.com) ein kostenloses Konto anlegen, falls du noch keins hast.
2. Oben rechts auf **+** und dann **New repository** klicken.
3. Name: `spartaner-tracker`, Sichtbarkeit **Public**, sonst nichts ankreuzen. Dann **Create repository**.
4. Auf der nächsten Seite auf **uploading an existing file** klicken.
5. Die ZIP-Datei entpacken, den Ordner öffnen und **seinen Inhalt** in das Fenster ziehen, also alle Dateien **inklusive des Ordners `icons`**, nicht den äußeren Ordner selbst. Dann unten **Commit changes**.
6. Im Repository oben auf **Settings**, links auf **Pages**.
7. Unter „Build and deployment“: Source **Deploy from a branch**, Branch **main** und **/ (root)**, dann **Save**.
8. Nach 1–2 Minuten erscheint oben die Adresse deiner App: `https://DEINNAME.github.io/spartaner-tracker/`. Diese Adresse brauchst du gleich.

Die App läuft jetzt schon, speichert aber nur auf dem jeweiligen Gerät. Für den Abgleich zwischen Handy und PC folgt Schritt 2.

Hinweis: Der Code ist öffentlich sichtbar, deine Daten nicht. Die liegen geschützt in deinem Firebase-Konto.

## Schritt 2: Firebase einrichten (Datenspeicher)

1. [console.firebase.google.com](https://console.firebase.google.com) öffnen und mit deinem Google-Konto anmelden.
2. **Projekt erstellen**, Name zum Beispiel `spartaner-tracker`. Google Analytics brauchst du nicht, das kannst du ausschalten.
3. **Anmeldung aktivieren:** Links **Build → Authentication → Jetzt starten**. Unter **Anmeldemethode** die Option **E-Mail-Adresse/Passwort** aktivieren und speichern.
4. **Datenbank anlegen:** Links **Build → Firestore Database → Datenbank erstellen**. Standort **europe-west3 (Frankfurt)** wählen, dann **Im Produktionsmodus starten**.
5. **Schutzregel eintragen:** In Firestore oben auf den Reiter **Regeln**. Den gesamten Inhalt der Datei `firestore.rules` dort einfügen, das Vorhandene ersetzen, dann **Veröffentlichen**.
6. **Deine Adresse freigeben:** In **Authentication → Einstellungen → Autorisierte Domains** auf **Domain hinzufügen** klicken und `DEINNAME.github.io` eintragen.
7. **Zugangsdaten holen:** Links oben auf das Zahnrad → **Projekteinstellungen**. Unten bei „Meine Apps“ auf das Web-Symbol **</>** klicken, einen Namen eingeben und **App registrieren**. Es erscheint ein Block `const firebaseConfig = { ... }`. Den Inhalt zwischen den geschweiften Klammern brauchst du gleich.

Der kostenlose Spark-Tarif reicht für dich locker. Es wird keine Kreditkarte benötigt.

## Schritt 3: Zugangsdaten in die App eintragen

1. In deinem GitHub-Repository auf `config.js` klicken, dann oben rechts auf den **Stift** (Bearbeiten).
2. Alles zwischen `{` und `}` durch deinen Block aus Firebase ersetzen. Es sind sechs Zeilen: apiKey, authDomain, projectId, storageBucket, messagingSenderId und appId.
3. **Commit changes** klicken. Nach 1–2 Minuten ist die Änderung online.

## Schritt 4: Konto anlegen und Daten übernehmen

1. Die App-Adresse im Browser öffnen, Zahnrad oben rechts → **Konto und Synchronisierung**.
2. E-Mail und ein Passwort (mindestens 6 Zeichen) eingeben und **Konto erstellen** drücken. Auf allen weiteren Geräten meldest du dich mit denselben Daten über **Anmelden** an.
3. **Daten aus der Claude-Version übernehmen:** In der Claude-Version unter **Ziele → Sicherung kopieren** drücken. In der neuen App unter **Zahnrad → Daten sichern** den Text ins Sicherungsfeld einfügen und **Sicherung einfügen** drücken.

## Schritt 5: Als App installieren

- **iPhone:** Adresse in **Safari** öffnen → Teilen-Symbol → **Zum Home-Bildschirm**.
- **Android:** Adresse in **Chrome** öffnen → Menü (drei Punkte) → **App installieren**.
- **PC:** Adresse in **Chrome oder Edge** öffnen → Installieren-Symbol rechts in der Adressleiste.

Danach startet die App wie jede andere über ihr Symbol, mit rotem Spartaner-Schild. Ohne Internet funktioniert sie weiter. Deine Einträge werden übertragen, sobald du wieder Netz hast.

## Updates

Wenn wir die App ändern, bekommst du von mir neue Dateien, meistens `index.html`, manchmal auch `foods.js` oder `sw.js`.

1. Im Repository **Add file → Upload files**, die neuen Dateien hineinziehen, **Commit changes**.
2. **`config.js` nie überschreiben**, sonst sind deine Zugangsdaten weg.
3. Nach 1–2 Minuten merkt die App das Update selbst und zeigt oben **Neue Version da – Jetzt laden**. Ein Tipp darauf genügt. Von Hand prüfen kannst du unter **Zahnrad → App-Version → Nach Update suchen**.

## Aufbau der App

- **Start:** dein Rang mit Ruhm und Spruch des Tages (im Wechsel ein überlieferter Spruch und einer aus deinen eigenen Daten), die wichtigsten Kennzahlen, die **Tages- und Wochen-Challenge**, die heutige Einheit und der Tagesbefehl mit allen Pflichten zum Abhaken. Mit ‹ › kannst du Vortage nachtragen.
- **Challenges und Ruhm:** Jeden Tag eine Challenge aus Kraft, Ausdauer, Ernährung, Erholung oder Disziplin, auf allen Geräten dieselbe, einmal am Tag neu würfelbar. Wo die App Daten hat (Liegestütze, Hunderunde, Rad, Schritte), hakt sie selbst ab. Dazu eine Wochen-Challenge. Ruhm gibt es für Challenges, Serien und Kraftrekorde; er ist reiner Bonus, zählt nicht für den Rang, und Auslassen kostet nichts. Titel und Trophäen stehen unter **Rang**.
- **Essen:** Tagesbudget, Mahlzeiten eintragen, Küche-zu-Stempel, Auswertung der letzten 7 Tage, eigene Lebensmittel und Rezepte. Details unten unter **Essen und Kalorien**.
- **Training:** Einheit eintragen, Übungen tauschen, Rad. Mit **+ Übung hinzufügen** kommt am Ende eine freiwillige Zusatzübung dazu, aus dem Katalog oder selbst benannt mit Muskelgruppe; sie zählt für Rekorde, Wochenbericht und Diagramme. Der **Pausentimer** startet kurz nachdem du die Wiederholungen eines Satzes einträgst, oder per ⏱ unter jeder Übung.
- **Messen:** Gewicht und Umfänge (Taille, Hals, Brust, Oberarm) mit Mess-Anleitung.
- **Fortschritt:** Trendgewicht und Tempo im Vergleich zum Plan, Prognose für 85 kg (ab 2 Wochen Daten), geschätztes Körperfett mit Fett- und fettfreier Masse, Taille zu Körpergröße, Rekordwand mit Bestwerten je Übung, alle Diagramme und der **Wochenbericht** mit Fokus für die neue Woche. Montags erscheint der Bericht der Vorwoche auch auf Start, bis du ihn als gelesen markierst.
- **Körperfett:** geschätzt aus Taille, Hals und Größe (US-Navy-Formel), etwa ±3–4 Prozentpunkte genau. Darum Taille und Hals immer gleich messen; der Verlauf zählt mehr als der einzelne Wert.
- **Rang:** Rang, Ruhm, Trophäen, Prüfung, Feldzug, Wappen, Etappen, Meilensteine, Chronik und Regeln. Trophäen und Meilensteine sind Abzeichen in Bronze, Silber, Gold und Legendär; gesperrte zeigen, wie weit du noch bist. Jede Beförderung, Trophäe und jeder Meilenstein wird mit einem eigenen Moment gefeiert.
- **Zahnrad oben rechts:** Konto, Pausentimer, Ernährung (Alter, Eiweißziel), Apple Watch, Datensicherung und App-Version.

## Übungen tauschen und Rad eintragen

- **Einheit wählen:** Die App schlägt die nächste Einheit in deiner Reihe vor (Oberkörper A → Unterkörper A → Ganzkörper → Oberkörper B → Unterkörper B), egal an welchem Wochentag du angefangen hast. Unter **Start** oder **Training** kannst du jede andere wählen.
- **Übung tauschen:** Im Reiter **Training** neben jeder Übung auf **Tauschen** tippen und wählen, was du stattdessen gemacht hast, zum Beispiel Beinpresse statt Bulgarian Split Squat. Die Werte zählen dann für die Ersatzübung und nicht für das Original. So steht Latzug nicht mehr als Klimmzug in deinen Zielen. Fehlt eine Übung in der Liste, kannst du sie unter **Andere Übung eingeben …** selbst benennen.
- **Alte Einträge korrigieren:** Datum im Reiter **Training** auf den Tag stellen, **Tauschen** wählen, speichern. Die eingetragenen Sätze wandern mit.
- **Rad:** Unter jeder Einheit Dauer und Widerstandsstufe eintragen. Den Verlauf siehst du unter **Fortschritt → Rad**.

## Essen und Kalorien

- **Eintragen:** Im Reiter **Essen** suchen, auf deutsch oder persisch (zum Beispiel „berenj“, „mast“, „Ghormeh“), Menge in Gramm oder als Stück, Löffel, Tasse eingeben, fertig. Roh und gekocht sind getrennte Einträge, weil sich die Werte stark unterscheiden (100 g Nudeln roh 371 kcal, gekocht 158 kcal). Oben stehen die zuletzt gegessenen Lebensmittel, und eine Mahlzeit vom Vortag lässt sich mit einem Tipp übernehmen.
- **Woher die Werte kommen:** aus der Nährwertdatenbank des US-Landwirtschaftsministeriums (USDA SR28 / SR Legacy, gemeinfrei), Laborwerte pro 100 g. Magerquark, Berberitzen und Granatapfelsirup gibt es dort nicht; diese drei stammen vom Etikett, die Quelle steht beim Eintrag.
- **Gespeicherte Mahlzeiten:** Unter einer eingetragenen Mahlzeit mit mindestens zwei Teilen steht **… als Mahlzeit speichern**. Namen vergeben, Teile auswählen, speichern. Danach steht sie oben unter **Gespeicherte Mahlzeiten** und in der Suche. Beim Öffnen kannst du Mengen ändern oder Teile abwählen und dann alles auf einmal eintragen. Mit **Änderungen in der Vorlage speichern** werden die neuen Mengen zur Vorlage. Gerechnet wird immer mit den aktuellen Werten der Lebensmittel, also auch mit deinen eigenen Werten.
- **Gerichte:** persische Gerichte wie Ghormeh Sabzi, Gheimeh, Koobideh, Joojeh, Kabab Barg, Chelow, Tahdig, Tah-chin, Zereshk Polo, Fesenjan, Ash Reshteh, Dolmeh, Halim und mehr, dazu Bolognese, Chili con Carne und Milchkaffee als Standardrezept. Die App rechnet sie aus den Zutaten; welche Mengen angenommen sind, siehst du unter **Zutaten**. Für euer eigenes Essen: **Rezept berechnen** oder beim Standardrezept **Mit deinen Mengen nachrechnen**, Zutaten roh wiegen, nach dem Kochen den Topfinhalt wiegen. Dann stimmen die Werte für genau euren Topf.
- **Packungen und Marken:** Bei jedem Lebensmittel führt **Werte oder Portionen ändern** zu den Werten. Trag die Werte von deiner Packung ein, pro 100 g oder pro Portion (dann bei „Werte gelten für“ die Gramm der Portion angeben). **Werte speichern** ersetzt den Standard, **Als neues Lebensmittel** legt eine zweite Marke daneben an. Portionen wie Messlöffel oder Becher legst du dort selbst fest. Mit **↺** unter „Eigene Lebensmittel“ kommen die USDA-Werte zurück. Schon eingetragene Tage behalten ihre Werte; nur die Einträge des gerade angezeigten Tages kannst du neu berechnen lassen.
- **Tagesbudget:** Verbrauch minus Plan-Defizit. Verbrauch = Grundumsatz (Mifflin-St Jeor aus Gewicht, Größe, Alter) + Alltag (Faktor 1,3 bei Bürojob) + Training, Rad und Hunderunde nach MET-Werten. Mit Apple-Watch-Wert zählen deren aktive kcal. Bis du Training oder Hunderunde einträgst, rechnet die App sie als geplant mit ein. Das Plan-Defizit kommt aus deinem Plan: 364 kcal pro Tag über die Ernährung plus 5 Einheiten zu 400 kcal pro Woche, zusammen 650 kcal pro Tag, etwa 0,6 kg pro Woche.
- **Kalibrierung:** Der Verbrauch bleibt eine Rechnung (etwa ±10–20 %). Nach 14 vollständig eingetragenen Tagen mit regelmäßigem Wiegen vergleicht die App Gegessenes mit deinem Gewichtstrend und rechnet ab dann mit deinem echten Verbrauch. Tage, an denen du nicht alles eingetragen hast, unten in der Tagesliste markieren; sie zählen dann nicht mit.
- **Küche zu:** nach der letzten Mahlzeit stempeln. Die App misst, wie lange du bis zum Frühstück nichts isst, und hakt im Tagesbefehl „Küche zu“ ab.
- **Auswertung:** Balken der letzten 7 Tage, Eiweißtage, Energiebilanz im Vergleich zum Gewichtstrend, im Wochenbericht ein eigener Abschnitt **Ernährung**. Dazu Ernährungs-Challenges und Meilensteine.

## Claudes Wochenbericht

- **Was passiert:** Nach Änderungen legt die App eine Kopie aller Daten als `daten.json` in das private Repo `spartalions/sparta-daten`, gebündelt und höchstens alle 3 Minuten. Jeden Montag gegen 4:40 Uhr wertet Claude die Vorwoche aus und schreibt `bericht.json` und `berichte/<Montag>.json` ins selbe Repo.
- **Anzeige:** Montags steht der Bericht ganz oben auf **Start**, alle Berichte stehen unter **Fortschritt → Claudes Wochenberichte**. Abgeholte Berichte landen in deinem Firebase-Konto und sind damit auf allen Geräten sichtbar.
- **Einrichten:** Reiter **Rang** (Ziele) → Karte **Claudes Wochenbericht** → fine-grained GitHub-Token einfügen → **Speichern und testen**. Der Token braucht nur Zugriff auf `sparta-daten` mit „Contents: Read and write“.
- **Sicherheit:** Der Token liegt nur auf dem Gerät, auf dem du ihn eingibst. Die App sichert nicht, wenn das Repo öffentlich ist, und überschreibt die Sicherung nicht, wenn auf dem Gerät deutlich weniger Daten geladen sind als zuletzt gesichert.

## Apple Watch verbinden

Web-Apps dürfen nicht direkt in Apple Health lesen. Ein Kurzbefehl auf dem iPhone holt deshalb Schritte, Puls, Ruhepuls, Trainingsminuten und aktive Kalorien und öffnet damit die App. Die genaue Anleitung und den fertigen Link findest du in der App unter **Zahnrad → Apple Watch**.

Datenschutz:

- Die Werte landen nur in deinem Firebase-Konto. Die Regel aus `firestore.rules` lässt nur dein angemeldetes Konto lesen und schreiben.
- GitHub bekommt die Werte nie zu sehen: Sie stehen im Link hinter dem `#`, und dieser Teil wird nicht an den Server geschickt. Die App entfernt sie danach sofort aus der Adresszeile.
- Unter **Zahnrad → Apple Watch** kannst du alle übernommenen Werte auf einmal löschen.

## Wenn etwas nicht klappt

| Meldung in der App | Lösung |
| --- | --- |
| „Firebase einrichten (siehe Anleitung)“ | `config.js` ist noch nicht ausgefüllt oder noch nicht online |
| „E-Mail und Passwort sind in Firebase noch nicht aktiviert“ | Schritt 2.3 nachholen |
| „Sync-Fehler: permission-denied“ | Schutzregel aus Schritt 2.5 fehlt oder wurde nicht veröffentlicht |
| App zeigt alte Version | App schließen, mit Internet neu öffnen, notfalls kurz warten |
| „Langsame Verbindung …“ (z. B. im Studio) | Einfach weiter eintragen. Die Einträge liegen auf dem Handy und gehen automatisch in die Cloud, sobald die Verbindung steht. |
| „Training noch nicht gespeichert“ | Sätze sind eingetippt, aber „Einheit speichern“ fehlt noch. Die Eingaben bleiben auch nach dem Schließen der App erhalten. |
| „Training auf diesem Gerät gefunden“ | Einträge, die eine ältere Version bei langsamer Verbindung nur auf dem Gerät gespeichert hat. „In die Cloud übernehmen“ holt sie zurück. |

Sicherheitshalber kannst du ab und zu unter **Zahnrad → Daten sichern → Sicherung kopieren** eine Kopie deiner Daten machen und zum Beispiel in einer Notiz ablegen.

## 60-Tage-Mission (21.12.2026 bis 18.2.2027)

Schnellere Phase zum Fettabbau, Ziel etwa 1 kg pro Woche (Korridor 0,7–1,5 kg).

- **Startseite:** Karte „60-Tage-Mission“ mit Tag X von 60, Tempo pro Woche, Prognose für den 18.2. und dem Tagescheck: gewogen, alles eingetragen, im Budget, Eiweiß 190 g, 10.000 Schritte, Montag bis Freitag Training. Ein Tag, an dem alles erfüllt ist, zählt als perfekter Tag.
- **Budget:** Defizit 1.100 kcal pro Tag, aber nie unter 1.700 kcal. Apple-Watch-kcal werden in der Mission höchstens 10 % über der Formel angerechnet.
- **Erhaltungstage:** Bis zu 4 Tage (z. B. Feiertage) ohne Defizit, zu planen auf der Startseite am jeweiligen Tag.
- **Warnungen ab Tag 15:** zu schnell (über 1,5 kg pro Woche, dann 200 kcal mehr) oder zu langsam (Einträge prüfen).
- **Claudes Wochenbericht** liest die Mission aus `daten.json` (`plan.mission60`, `stand.mission60`).
