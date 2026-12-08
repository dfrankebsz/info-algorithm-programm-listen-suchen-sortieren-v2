# Code im Sonnenbad – Listen, Suchen & Sortieren

Erweiterter interaktiver Python-Lernkurs für Netlify. Der Kurs verwendet **Netlify Functions + Netlify Blobs** und benötigt **kein Supabase**.

## Inhalt

1. Listen verstehen und verändern
2. Listen durchlaufen und auswerten
3. Lineare und binäre Suche
4. Bubble Sort und Selection Sort
5. Abschlusstest
6. Kompetenz-Checkliste (9 Kompetenzen)

Der Kurs enthält 141 Aufgaben (24 + 32 + 32 + 41 Übungen und 12 Testaufgaben) mit Aufgaben in allen drei Anforderungsbereichen. Bonusaufgaben liegen ausschließlich in AFB 2 oder 3.

## Deployment mit GitHub und Netlify

1. ZIP entpacken.
2. Den **Inhalt** des Ordners in ein neues GitHub-Repository hochladen. `index.html`, `package.json` und `netlify.toml` müssen im Repository-Root liegen.
3. In Netlify **Add new site / Import an existing project** wählen und das GitHub-Repository verbinden.
4. Es ist kein Build-Befehl nötig. Die `netlify.toml` veröffentlicht den Repository-Root und konfiguriert `netlify/functions`.
5. In Netlify unter **Environment variables** die Variable `TEACHER_CODE` anlegen. Als Wert verwenden Sie einen nur Lehrkräften bekannten Code.
6. Neu deployen. Danach kann sich eine Lehrkraft über „Konto“ registrieren und benötigt dazu Klasse, Nickname, Passwort und den `TEACHER_CODE`.

## Konten und Speicherung

- Ohne Anmeldung funktioniert der gesamte Kurs lokal im Browser.
- Schülerkonten verwenden Klasse, selbstgewählten Nickname und Passwort.
- Lehrerkonten verwenden zusätzlich den in Netlify gesetzten `TEACHER_CODE`.
- Nicknames sind innerhalb einer Klasse eindeutig.
- Passwörter werden serverseitig gehasht gespeichert.
- Sessions und Lernstände werden in Netlify Blobs gespeichert.
- Angemeldete Schüler können den Kurs auf mehreren Geräten fortsetzen.
- Lehrkräfte sehen nur Schülerkonten ihrer eigenen Klasse.
- Im Lehrerbereich können Lernstände gelöscht, Nutzer entfernt und Passwörter neu gesetzt werden.

## Gamification

XP, Level, Serien, Kapitelsterne, Quest-Board, Achievements, Boss-Aufgaben und ein XP-Shop mit Avataren, Haustieren, Outfits und Hintergrund-Themes sind enthalten. Gekaufte Anpassungen werden zusammen mit dem Lernstand gespeichert.

## Freitext

Längere Begründungen werden **nicht automatisch inhaltlich bewertet**. Die Lernenden geben zuerst eine eigene Antwort ein, öffnen anschließend nach einer Sicherheitsabfrage die Musterlösung und markieren ihre Lösung selbst als korrekt oder arbeiten weiter.

## Sicherheit

Es gibt bewusst keine allgemeine `AUTH_SECRET`-Variable. Zufällige Session-Tokens werden serverseitig in Netlify Blobs gespeichert. Der einzige manuell benötigte Geheimwert ist `TEACHER_CODE`. Der Code muss für die Functions verfügbar sein; setzen Sie ihn nicht in die öffentlichen Dateien.


## Neue Funktionen der erweiterten Version (08.12.2026)

- Alle Aufgaben eines Kapitels werden untereinander dargestellt; neue Aufgabennummern, bestehende Aufgaben-IDs bleiben erhalten.
- Das Kursmodul `material/kiosk_algorithmen.py` kann aus Kapitel 3 oder 4 heruntergeladen und ohne Paketinstallation in Thonny importiert werden. Optionales externes Paket: sorting-techniques (nur nach Freigabe). Python-Code wird außerhalb des Browsers in Thonny ausgeführt; der Kurs prüft ihn nicht mittels unzuverlässiger Stichwortsuche. Die Lernenden gleichen Ausgabe und Code mit der Musterlösung ab und bestätigen selbst.
- Eigene Antworten (auch Auswahl- und Zuordnungsaufgaben) sowie die Kompetenz-Checkliste werden lokal und bei Anmeldung in Netlify Blobs gespeichert. Früher gelöste Aufgaben ohne gespeicherte Antwort bleiben als gelöst erhalten, die ursprüngliche Antwort kann nicht rekonstruiert werden.
- PDF: In der Navigation „Antworten als PDF“ wählen, im Druckdialog „Als PDF speichern“ (auf Mobilgeräten ggf. über Teilen/Drucken). Der Bericht enthält die bearbeiteten Aufgaben, eigenen Antworten, Bearbeitungsstatus und Selbstbewertung.
- Interaktive Such- und Sortierlabore zeigen Vergleiche und Tausche schrittweise.
- Nach einem Lehrer-Reset oder Passwort-Reset müssen sich betroffene Schüler erneut anmelden. Bitte nicht gleichzeitig auf mehreren Geräten bearbeiten: Bei konkurrierenden Änderungen gilt der zuletzt gespeicherte Stand; nach dem Gerätewechsel zunächst online speichern und neu anmelden.

## Vor dem Einsatz in der Schule

Prüfen Sie die Freigabe für Netlify und die Verarbeitung von Schülerdaten (einschließlich Auftragsverarbeitung, Speicherregion, Datenschutzhinweise und Löschkonzept). Die Anmeldung verwendet einen klassenbezogenen Nickname und Passwort; der Klassenname ist kein geheimer Einladungscode. Lehrkräfte sollten einen langen zufälligen `TEACHER_CODE` verwenden und nicht an Schüler weitergeben. Die Gamification und Selbstkontrolle sind nicht manipulationssicher und nicht für benotete Prüfungen gedacht. Die öffentliche Website enthält Musterlösungen; bitte keine vertraulichen Daten eingeben. Die Datenregion ist explizit `eu-central-1`. Das reale Netlify-Deployment und die Online-Funktionen bitte mit zwei Testkonten vor dem Schuleinsatz prüfen.

## Dokumentation

- Thonny: https://github.com/thonny/thonny/wiki/InstallingPackages
- Optionales Paket: https://pypi.org/project/sorting-techniques/
- Netlify Blobs: https://docs.netlify.com/build/data-and-storage/netlify-blobs/
