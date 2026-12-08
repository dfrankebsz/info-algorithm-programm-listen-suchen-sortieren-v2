"use strict";

const chapters = {
  "1": {
    "id": 1,
    "icon": "🧺",
    "title": "Listen verstehen und verändern",
    "subtitle": "Zusammengehörige Daten strukturiert speichern",
    "description": "Sie legen Listen an, greifen über Indizes zu und verändern oder ergänzen Werte.",
    "tags": [
      "Listensyntax",
      "Indizes",
      "len() & append()"
    ],
    "intro": "<div class=\"content-card\"><h2>🏪 Roter Faden: Digitaler Sonnenbad-Kiosk</h2><p>Der Kiosk verwaltet Preise, Bestände und Tagesverkäufe. Statt für jeden Artikel eine eigene Variable anzulegen, werden gleichartige Werte in <strong>Listen</strong> gespeichert. Dieser Datenbestand begleitet Sie durch den gesamten Kurs.</p><div class=\"callout\"><span class=\"callout-icon\">🎯</span><div><strong>Ihr Ziel</strong><br>Sie können Listen anlegen, Listenelemente gezielt lesen und vorhandene Daten aktualisieren oder ergänzen.</div></div></div>\n<div class=\"content-card\"><h2>1. Was ist eine Liste?</h2><p>Eine <strong>Liste</strong> ist eine geordnete Sammlung mehrerer Werte. In Python steht sie in <strong>eckigen Klammern</strong>; die einzelnen <strong>Elemente</strong> werden durch Kommas getrennt.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>bestände = [18, 7, 25, 11]\npreise = [2.50, 3.20, 1.80, 2.90]</pre></div><p>Die Reihenfolge ist wichtig: Jedes Element besitzt eine feste Position.</p><figure class=\"explain-figure\"><img src=\"assets/uml/00_allgemeines_listenschema.svg\" alt=\"Schaubild zur Verarbeitung einer Liste\"><figcaption>Listen werden angelegt, verarbeitet und anschließend ausgegeben.</figcaption></figure></div>\n<div class=\"content-card\"><h2>2. Index und Länge</h2><p>Der <strong>Index</strong> bezeichnet die Position eines Elements. Python beginnt bei <strong>0</strong>. Der letzte positive Index ist deshalb <code>len(liste) - 1</code>. Mit <code>-1</code> wird direkt das letzte Element angesprochen.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>bestände = [18, 7, 25, 11]\nprint(bestände[0])   # 18\nprint(bestände[2])   # 25\nprint(bestände[-1])  # 11\nprint(len(bestände)) # 4</pre></div></div>\n<div class=\"content-card\"><h2>3. Werte ändern und ergänzen</h2><p>Eine Zuweisung wie <code>bestände[1] = 9</code> <strong>ersetzt</strong> einen vorhandenen Wert. Mit <code>append()</code> wird ein neues Element <strong>am Ende</strong> ergänzt.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>bestände[1] = 9\nbestände.append(14)</pre></div><div class=\"callout\"><span class=\"callout-icon\">⚠️</span><div><strong>Typischer Fehler</strong><br><code>liste[len(liste)]</code> ist kein gültiger Zugriff. Der höchste positive Index ist immer um 1 kleiner als die Listenlänge.</div></div></div></div><div class=\"content-card\"><h2>4. Listen mit einer Schleife verarbeiten</h2><p>Eine <strong>for-Schleife</strong> wiederholt Anweisungen für jedes Element. Die <strong>Schleifenvariable</strong> enthält nacheinander die einzelnen Werte. Mit <code>append()</code> können Sie eine neue Ergebnisliste aufbauen.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>werte = [3, 6, 2]\nneu = []\nfor wert in werte:\n    neu.append(wert * 2)\nprint(neu)  # [6, 12, 4]</pre></div><p>Eine <strong>parallele Liste</strong> speichert zugehörige Informationen an denselben Indizes, z. B. Namen und Bestände. Beide Listen müssen gleich lang bleiben.</p></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte: Listen</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>werte = [4, 7, 2]\nwerte[0]          # erstes Element\nwerte[-1]         # letztes Element\nlen(werte)        # Anzahl\nwerte[1] = 8      # ersetzen\nwerte.append(5)   # anhängen</pre></div><ul><li><strong>Liste:</strong> geordnete Sammlung</li><li><strong>Element:</strong> einzelner Wert</li><li><strong>Index:</strong> Position, beginnend bei 0</li><li><strong>append():</strong> neues Element am Ende ergänzen</li></ul></div>",
    "tasks": [
      {
        "id": "1-e1",
        "level": "entry",
        "title": "Listensyntax erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Anweisung erzeugt eine Python-Liste mit vier Beständen?",
        "options": [
          "bestände = (18, 7, 25, 11)",
          "bestände = [18, 7, 25, 11]",
          "bestände = {18, 7, 25, 11}",
          "bestände = 18; 7; 25; 11"
        ],
        "correct": 1,
        "hint": "Achten Sie auf die Klammerart.",
        "explanation": "Python-Listen werden mit eckigen Klammern geschrieben."
      },
      {
        "id": "1-e2",
        "level": "entry",
        "title": "Indexzugriffe zuordnen",
        "xp": 10,
        "type": "mapping",
        "prompt": "Gegeben ist produkte = [\"Wasser\", \"Riegel\", \"Apfel\", \"Saft\"]. Ordnen Sie die Ausdrücke den Ergebnissen zu.",
        "categories": [
          "Wasser",
          "Apfel",
          "Saft",
          "4"
        ],
        "items": [
          [
            "produkte[0]",
            "Wasser"
          ],
          [
            "produkte[2]",
            "Apfel"
          ],
          [
            "produkte[-1]",
            "Saft"
          ],
          [
            "len(produkte)",
            "4"
          ]
        ],
        "hint": "Der erste Index ist 0; -1 bezeichnet das letzte Element.",
        "explanation": "Indexzugriffe liefern Elemente, len() dagegen die Anzahl der Elemente."
      },
      {
        "id": "1-e12",
        "level": "entry",
        "title": "Leere Liste",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Anweisung legt eine leere Liste für neue Lieferungen an?",
        "explanation": "[] erzeugt eine leere Liste.",
        "hint": "Achten Sie auf die Klammern.",
        "options": [
          "lieferungen = 0",
          "lieferungen = []",
          "lieferungen = \"\"",
          "lieferungen = ()"
        ],
        "correct": 1
      },
      {
        "id": "1-e13",
        "level": "entry",
        "title": "Index und Anzahl",
        "xp": 10,
        "type": "single",
        "prompt": "Eine Liste mit sechs Elementen hat den letzten positiven Index 6.",
        "explanation": "Die Indizes reichen von 0 bis 5.",
        "hint": "Zählen Sie ab 0.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1
      },
      {
        "id": "1-e14",
        "level": "entry",
        "title": "Ändern oder ergänzen?",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Anweisung erhöht die Anzahl der Elemente um genau eins?",
        "explanation": "append hängt ein Element an.",
        "hint": "Unterscheiden Sie Zugriff und Ergänzung.",
        "options": [
          "werte[0] = 8",
          "len(werte)",
          "werte.append(8)",
          "print(werte)"
        ],
        "correct": 2
      },
      {
        "id": "1-e15",
        "level": "entry",
        "title": "Werkzeuge erkennen",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Ausdrücke ihren Funktionen zu.",
        "explanation": "Die Zuordnung folgt aus den beschriebenen Eigenschaften.",
        "hint": "Beachten Sie Index und Methodenname.",
        "items": [
          [
            "len(preise)",
            "Anzahl"
          ],
          [
            "preise[-1]",
            "Letztes Element"
          ],
          [
            "preise.append(4)",
            "Anhängen"
          ],
          [
            "preise[0] = 3",
            "Ersetzen"
          ]
        ],
        "categories": [
          "Anzahl",
          "Letztes Element",
          "Anhängen",
          "Ersetzen"
        ]
      },
      {
        "id": "1-t1",
        "level": "training",
        "title": "Ausgabe vorhersagen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Ausgabe entsteht?\nbestände = [12, 9, 17]\nbestände[1] = 14\nbestände.append(6)\nprint(bestände)",
        "answers": [
          "[12, 14, 17, 6]"
        ],
        "hint": "Ersetzen Sie zuerst den Wert mit Index 1 und hängen Sie danach 6 an.",
        "explanation": "Der zweite Wert 9 wird durch 14 ersetzt; append(6) ergänzt 6 am Listenende."
      },
      {
        "id": "1-t2",
        "level": "training",
        "title": "Typischen Indexfehler vermeiden",
        "xp": 20,
        "type": "single",
        "prompt": "Eine Liste enthält fünf Elemente. Welche Anweisung gibt das letzte Element sicher aus?",
        "options": [
          "print(werte[5])",
          "print(werte[len(werte)])",
          "print(werte[len(werte)-1])",
          "print(werte[-0])"
        ],
        "correct": 2,
        "hint": "Bei fünf Elementen lauten die positiven Indizes 0 bis 4.",
        "explanation": "Der letzte positive Index ist len(werte)-1."
      },
      {
        "id": "1-t3",
        "level": "training",
        "title": "Bestandsliste programmieren",
        "xp": 20,
        "type": "code",
        "prompt": "Legen Sie die Bestände [18, 7, 25, 11] an. Ändern Sie den zweiten Bestand auf 9, ergänzen Sie 14 und geben Sie die vollständige Liste aus.",
        "starter": "# Bestände im Sonnenbad-Kiosk\n",
        "required": [],
        "normalizeCode": true,
        "hint": "Nutzen Sie Index 1 für das zweite Element und append() für den neuen Wert.",
        "explanation": "Eine Indexzuweisung ersetzt einen bestehenden Wert; append() erweitert die Liste.",
        "solutionCode": "bestände = [18, 7, 25, 11]\nbestände[1] = 9\nbestände.append(14)\nprint(bestände)",
        "manual": true
      },
      {
        "id": "1-t4",
        "level": "training",
        "title": "Ablauf beim Erfassen ordnen",
        "xp": 20,
        "type": "order",
        "prompt": "Bringen Sie die Schritte in eine sinnvolle Reihenfolge, wenn neue Verkaufszahlen in einer Liste gesammelt werden.",
        "items": [
          "Leere Liste vor der Schleife anlegen",
          "Neuen Wert einlesen",
          "Wert mit append() an die Liste anhängen",
          "Nach Abschluss die gefüllte Liste ausgeben"
        ],
        "hint": "Die Liste muss existieren, bevor ein Wert angehängt werden kann.",
        "explanation": "Zuerst wird der Datenbestand vorbereitet; danach werden Werte erfasst und angehängt.",
        "bonus": true
      },
      {
        "id": "1-t14",
        "level": "training",
        "title": "Lieferung erfassen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Liste wird ausgegeben?\nware = [4, 8, 12]\nware[0] = 7\nware.append(5)\nware[-1] = 6\nprint(ware)",
        "explanation": "Ersetzen, anhängen, letzten Wert ersetzen.",
        "hint": "Verfolgen Sie jede Änderung.",
        "answers": [
          "[7, 8, 12, 6]"
        ]
      },
      {
        "id": "1-t15",
        "level": "training",
        "title": "Indizes berechnen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche zwei Zeilen werden ausgegeben?\npreise = [2, 4, 6, 8]\nprint(preise[len(preise)-2])\nprint(len(preise))",
        "explanation": "len(preise)-2 = 2; Index 2 liefert 6.",
        "hint": "Berechnen Sie den Index zuerst.",
        "answers": [
          "6\n4"
        ]
      },
      {
        "id": "1-t16",
        "level": "training",
        "title": "Snackliste anlegen",
        "xp": 20,
        "type": "code",
        "prompt": "Legen Sie die Namen Eis, Brezel und Apfel als Liste an. Ergänzen Sie Saft und geben Sie das erste und letzte Element aus.",
        "explanation": "Erwartete Ausgaben: Eis und Saft.",
        "hint": "Verwenden Sie append und die Indizes 0 und -1.",
        "starter": "",
        "solutionCode": "snacks = [\"Eis\", \"Brezel\", \"Apfel\"]\nsnacks.append(\"Saft\")\nprint(snacks[0])\nprint(snacks[-1])",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "1-t17",
        "level": "training",
        "title": "Preisänderung",
        "xp": 20,
        "type": "code",
        "prompt": "Legen Sie die Liste [2.4, 3.5, 1.8] an. Ersetzen Sie 3.5 durch 3.9 und geben Sie die Länge aus.",
        "explanation": "Die Länge bleibt 3.",
        "hint": "Eine Zuweisung ändert nicht die Länge.",
        "starter": "",
        "solutionCode": "preise = [2.4, 3.5, 1.8]\npreise[1] = 3.9\nprint(len(preise))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "1-t18",
        "level": "training",
        "title": "Leere Liste füllen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Ausgabe entsteht?\nwerte = []\nwerte.append(11)\nwerte.append(4)\nprint(werte[1])",
        "explanation": "Der zweite angehängte Wert hat Index 1.",
        "hint": "Beginnen Sie mit einer leeren Liste.",
        "answers": [
          "4"
        ]
      },
      {
        "id": "1-t19",
        "level": "training",
        "title": "Alle Preise ausgeben",
        "xp": 20,
        "type": "code",
        "prompt": "Geben Sie die Preise [3, 5, 2, 4] mit einer for-Schleife einzeln aus.",
        "explanation": "Die vier Werte erscheinen in der ursprünglichen Reihenfolge.",
        "hint": "Die Schleifenvariable enthält jeweils einen Wert.",
        "starter": "",
        "solutionCode": "preise = [3, 5, 2, 4]\nfor preis in preise:\n    print(preis)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "1-t20",
        "level": "training",
        "title": "Erster Schleifentrace",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Ausgabe entsteht?\nfor zahl in [2, 5, 8]:\n    print(zahl + 1)",
        "explanation": "Zu jedem Element wird bei der Ausgabe 1 addiert.",
        "hint": "Die Liste selbst bleibt unverändert.",
        "answers": [
          "3\n6\n9"
        ]
      },
      {
        "id": "1-t21",
        "level": "training",
        "title": "Erfassung mit Wiederholung",
        "xp": 20,
        "type": "code",
        "prompt": "Erfassen Sie die vier Werte 6, 3, 9 und 2 aus einer vorhandenen Liste mit einer Schleife in einer zunächst leeren zweiten Liste; verdoppeln Sie dabei jeden Wert.",
        "explanation": "Erwartet: [12, 6, 18, 4].",
        "hint": "Initialisieren Sie die neue Liste vor der Schleife.",
        "starter": "",
        "solutionCode": "werte = [6, 3, 9, 2]\nneu = []\nfor wert in werte:\n    neu.append(wert * 2)\nprint(neu)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "1-c1",
        "level": "challenge",
        "title": "Datenstruktur begründen",
        "xp": 30,
        "type": "text",
        "prompt": "Der Kiosk soll für mehrere Produkte Namen, Bestände und Preise verwalten. Erklären Sie, warum Listen geeigneter sind als viele durchnummerierte Einzelvariablen. Nennen Sie außerdem eine wichtige Regel, wenn drei parallele Listen verwendet werden.",
        "multiline": true,
        "hint": "Denken Sie an Wiederholungen und an die Bedeutung desselben Index in mehreren Listen.",
        "explanation": "Listen bündeln gleichartige Daten und lassen sich systematisch durchlaufen. Bei parallelen Listen muss derselbe Index jeweils zum selben Datensatz gehören.",
        "selfCheckSolution": "Listen fassen viele gleichartige Werte in einer gemeinsamen Datenstruktur zusammen. Dadurch können alle Einträge mit Schleifen verarbeitet werden, ohne für jeden Artikel eigenen Programmcode zu schreiben. Werden Namen, Bestände und Preise in parallelen Listen gespeichert, müssen Reihenfolge und Länge zusammenpassen: Alle Werte mit demselben Index gehören zum selben Produkt."
      },
      {
        "id": "1-c2",
        "level": "challenge",
        "title": "Listenmodell für neue Produkte",
        "xp": 30,
        "type": "multi",
        "prompt": "Der Kiosk erweitert sein Sortiment. Welche Aussagen beschreiben ein fachlich sauberes Listenmodell?",
        "options": [
          "Produktnamen und Bestände können in parallelen Listen über denselben Index verbunden werden.",
          "Unterschiedliche Listenlängen sind unproblematisch, weil Python fehlende Werte automatisch ergänzt.",
          "Neue Produkte können mit append() ergänzt werden.",
          "Der erste Artikel besitzt in jeder parallelen Liste den Index 1.",
          "Vor gemeinsamen Indexzugriffen sollten passende Listenlängen sichergestellt sein."
        ],
        "correct": [
          0,
          2,
          4
        ],
        "hint": "Prüfen Sie Indexbeginn, append() und Konsistenz paralleler Listen.",
        "explanation": "Parallele Listen benötigen konsistente Längen und dieselbe Reihenfolge; Index 0 bezeichnet den ersten Datensatz.",
        "bonus": true
      },
      {
        "id": "1-c12",
        "level": "challenge",
        "title": "Fehlermeldung erklären",
        "xp": 30,
        "type": "text",
        "prompt": "Eine Kollegin verwendet bei ware = [8, 2, 5] den Ausdruck ware[len(ware)]. Erklären Sie den Fehler und geben Sie zwei korrekte Alternativen für das letzte Element an.",
        "explanation": "len(ware) ist 3, gültig sind 0 bis 2. ware[2] bzw. ware[-1] oder ware[len(ware)-1] liefern 5.",
        "hint": "Die Länge ist nicht der letzte Index.",
        "selfCheckSolution": "len(ware) ist 3, gültig sind 0 bis 2. ware[2] bzw. ware[-1] oder ware[len(ware)-1] liefern 5.",
        "bonus": false
      },
      {
        "id": "1-c13",
        "level": "challenge",
        "title": "Datenmodell für eine Lieferung",
        "xp": 30,
        "type": "code",
        "prompt": "Speichern Sie die Produkte Wasser und Eis sowie deren Bestände 14 und 8 in zwei parallelen Listen. Ergänzen Sie Saft mit Bestand 6. Geben Sie alle Paare mit einer Indexschleife aus.",
        "explanation": "Beide Listen müssen gleich lang bleiben; gleicher Index bezeichnet dasselbe Produkt.",
        "hint": "Ergänzen Sie beide Listen.",
        "starter": "",
        "solutionCode": "produkte = [\"Wasser\", \"Eis\"]\nbestaende = [14, 8]\nprodukte.append(\"Saft\")\nbestaende.append(6)\nfor i in range(len(produkte)):\n    print(produkte[i], bestaende[i])",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "1-c14",
        "level": "challenge",
        "title": "Ändern oder neue Liste?",
        "xp": 30,
        "type": "text",
        "prompt": "Bei einer Preisaktion sollen alte Preise erhalten bleiben. Erklären Sie, warum eine zweite Liste sinnvoll ist und wie Sie diese mithilfe einer Schleife befüllen.",
        "explanation": "Eine neue leere Liste wird vor der Schleife angelegt. Jeder alte Preis wird berechnet und mit append in die neue Liste geschrieben. Die ursprüngliche Liste bleibt erhalten.",
        "hint": "Unterscheiden Sie die Quelldaten und die Ergebnisliste.",
        "selfCheckSolution": "Eine neue leere Liste wird vor der Schleife angelegt. Jeder alte Preis wird berechnet und mit append in die neue Liste geschrieben. Die ursprüngliche Liste bleibt erhalten.",
        "bonus": false
      },
      {
        "id": "1-c15",
        "level": "challenge",
        "title": "Bonus: Datensatz korrigieren",
        "xp": 30,
        "type": "code",
        "prompt": "Gegeben sind namen = [\"Eis\", \"Saft\", \"Apfel\"] und bestand = [5, 7, 9]. Korrigieren Sie den Saftbestand auf 10 und ergänzen Sie Wasser mit 12. Geben Sie alle Paare aus.",
        "explanation": "Der Index bleibt die Verbindung zwischen Name und Bestand.",
        "hint": "Ergänzen Sie beide Listen synchron.",
        "starter": "",
        "solutionCode": "namen = [\"Eis\", \"Saft\", \"Apfel\"]\nbestand = [5, 7, 9]\nbestand[1] = 10\nnamen.append(\"Wasser\")\nbestand.append(12)\nfor i in range(len(namen)):\n    print(namen[i], bestand[i])",
        "manual": true,
        "bonus": true,
        "required": []
      }
    ]
  },
  "2": {
    "id": 2,
    "icon": "📊",
    "title": "Listen durchlaufen und auswerten",
    "subtitle": "Aus gespeicherten Daten werden Kennzahlen",
    "description": "Sie verarbeiten alle Elemente mit Schleifen und bilden Summe, Durchschnitt, Minimum und Maximum.",
    "tags": [
      "for über Listen",
      "Summen & Zähler",
      "Minimum & Maximum"
    ],
    "intro": "<div class=\"content-card\"><h2>📈 Vom Datenbestand zur Information</h2><p>Eine Liste ist besonders nützlich, wenn nicht nur einzelne Werte, sondern <strong>alle Elemente systematisch</strong> verarbeitet werden. Im Sonnenbad-Kiosk sollen Tagesumsätze zusammengezählt, niedrige Bestände erkannt und Extremwerte bestimmt werden.</p><figure class=\"explain-figure\"><img src=\"assets/uml/03_liste_durchlaufen.svg\" alt=\"UML-Schaubild zum Durchlaufen einer Liste\"><figcaption>Ein Listendurchlauf verarbeitet die Elemente nacheinander.</figcaption></figure></div>\n<div class=\"content-card\"><h2>1. Direkter Listendurchlauf</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>verkäufe = [28, 31, 24, 35]\nfor wert in verkäufe:\n    print(wert)</pre></div><p>Die Schleifenvariable <code>wert</code> übernimmt nacheinander jedes <strong>Element</strong>. Wenn zusätzlich die Position gebraucht wird, kann über <code>range(len(liste))</code> gearbeitet werden.</p></div>\n<div class=\"content-card\"><h2>2. Summe, Durchschnitt und Zähler</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>summe = 0\nanzahl_kritisch = 0\nfor bestand in bestände:\n    summe += bestand\n    if bestand < 10:\n        anzahl_kritisch += 1\n\ndurchschnitt = summe / len(bestände)</pre></div><p>Eine <strong>Summenvariable</strong> sammelt Werte. Ein <strong>Zähler</strong> wird nur erhöht, wenn eine Bedingung erfüllt ist. Der Durchschnitt wird nach dem vollständigen Durchlauf berechnet.</p></div>\n<div class=\"content-card\"><h2>3. Minimum und Maximum algorithmisch bestimmen</h2><p>Für ein Minimum oder Maximum eignet sich das erste Element als Startwert.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>kleinster = bestände[0]\ngrößter = bestände[0]\nfor bestand in bestände:\n    if bestand < kleinster:\n        kleinster = bestand\n    if bestand > größter:\n        größter = bestand</pre></div><figure class=\"explain-figure\"><img src=\"assets/uml/04_liste_auswerten.svg\" alt=\"UML-Schaubild zur Auswertung einer Liste\"><figcaption>Beim Durchlaufen können gleichzeitig Kennzahlen aktualisiert werden.</figcaption></figure></div><div class=\"content-card\"><h2>4. Indexschleife und parallele Listen</h2><p>Eine <strong>Indexschleife</strong> verwendet Positionen statt Werte. Sie ist sinnvoll, wenn Sie Listenelemente verändern oder zugehörige Werte in mehreren Listen verarbeiten.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>namen = [&quot;Eis&quot;, &quot;Saft&quot;, &quot;Wasser&quot;]\nbestand = [4, 9, 2]\nfor i in range(len(bestand)):\n    if bestand[i] &lt; 5:\n        print(namen[i])</pre></div><p>Bei einer leeren Liste dürfen Sie weder auf Index 0 zugreifen noch durch ihre Länge teilen. Prüfen Sie vor diesen Operationen <code>len(werte) == 0</code>.</p></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte: Auswerten</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>summe = 0\nfor wert in werte:\n    summe += wert\n\ndurchschnitt = summe / len(werte)</pre></div><ul><li><strong>Direkter Durchlauf:</strong> <code>for wert in werte</code></li><li><strong>Indexdurchlauf:</strong> <code>for i in range(len(werte))</code></li><li><strong>Summe:</strong> Start bei 0</li><li><strong>Minimum/Maximum:</strong> sinnvoller Start mit erstem Listenelement</li></ul></div>",
    "tasks": [
      {
        "id": "2-e1",
        "level": "entry",
        "title": "Direkten Listendurchlauf erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Schleife gibt jedes Element der Liste preise nacheinander aus?",
        "options": [
          "for preis in preise:\n    print(preis)",
          "for preis in range(preise):\n    print(preis)",
          "while preise:\n    print(preise)",
          "for preise in preis:\n    print(preise)"
        ],
        "correct": 0,
        "hint": "Beim direkten Listendurchlauf steht nach in die Liste.",
        "explanation": "for preis in preise durchläuft die Listenelemente direkt."
      },
      {
        "id": "2-e2",
        "level": "entry",
        "title": "Begriffe zuordnen",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Aufgabe dem passenden Konzept zu.",
        "categories": [
          "Summenvariable",
          "Zähler",
          "Minimum",
          "Durchschnitt"
        ],
        "items": [
          [
            "Alle Tagesverkäufe zusammenrechnen",
            "Summenvariable"
          ],
          [
            "Tage mit weniger als 10 Stück Bestand zählen",
            "Zähler"
          ],
          [
            "Niedrigsten Bestand ermitteln",
            "Minimum"
          ],
          [
            "Summe durch Anzahl der Werte teilen",
            "Durchschnitt"
          ]
        ],
        "hint": "Unterscheiden Sie Addieren, bedingtes Zählen, Extremwert und Quotient.",
        "explanation": "Jedes Konzept erfüllt eine andere Auswertungsfunktion."
      },
      {
        "id": "2-e12",
        "level": "entry",
        "title": "Schleifenvariable",
        "xp": 10,
        "type": "single",
        "prompt": "Was enthält x bei for x in [9, 4, 1] im zweiten Durchlauf?",
        "explanation": "Der zweite Wert ist 4.",
        "hint": "x ist ein Element, kein Index.",
        "options": [
          "0",
          "1",
          "4",
          "9"
        ],
        "correct": 2
      },
      {
        "id": "2-e13",
        "level": "entry",
        "title": "Indexschleife",
        "xp": 10,
        "type": "single",
        "prompt": "range(len([8, 5, 2])) liefert die Indizes 0, 1 und 2.",
        "explanation": "range(3) endet vor 3.",
        "hint": "Die Obergrenze ist ausgeschlossen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0
      },
      {
        "id": "2-e14",
        "level": "entry",
        "title": "Zähler initialisieren",
        "xp": 10,
        "type": "single",
        "prompt": "Mit welchem Startwert zählen Sie Treffer?",
        "explanation": "Ein Zähler startet bei null Treffern.",
        "hint": "Vor der Schleife wurde noch nichts geprüft.",
        "options": [
          "1",
          "0",
          "len(liste)",
          "liste[0]"
        ],
        "correct": 1
      },
      {
        "id": "2-e15",
        "level": "entry",
        "title": "Extremwert starten",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Initialisierung ist bei einer nichtleeren Liste auch mit negativen Zahlen für ein Maximum geeignet?",
        "explanation": "Der Startwert ist ein tatsächlich vorhandenes Element.",
        "hint": "Denken Sie an ausschließlich negative Werte.",
        "options": [
          "maximum = 0",
          "maximum = 999",
          "maximum = werte[0]",
          "maximum = len(werte)"
        ],
        "correct": 2
      },
      {
        "id": "2-e16",
        "level": "entry",
        "title": "Auswertungsziele",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie Auswertungsziele den Rechenoperationen zu.",
        "explanation": "Die Zuordnung folgt aus den beschriebenen Eigenschaften.",
        "hint": "Ein Zähler zählt Fälle, keine Mengen.",
        "items": [
          [
            "Gesamtverkäufe",
            "Summe"
          ],
          [
            "Mittlerer Tagesverkauf",
            "Summe / Anzahl"
          ],
          [
            "Anzahl Tage unter 10",
            "Bedingter Zähler"
          ],
          [
            "Höchster Tagesverkauf",
            "Maximum"
          ]
        ],
        "categories": [
          "Summe",
          "Summe / Anzahl",
          "Bedingter Zähler",
          "Maximum"
        ]
      },
      {
        "id": "2-e17",
        "level": "entry",
        "title": "Durchschnitt",
        "xp": 10,
        "type": "single",
        "prompt": "Bei leerer Liste ist summe / len(werte) ohne weitere Prüfung möglich.",
        "explanation": "Eine leere Liste hat Länge 0; Division durch 0 ist nicht erlaubt.",
        "hint": "Prüfen Sie den Nenner.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1
      },
      {
        "id": "2-t1",
        "level": "training",
        "title": "Summe und Durchschnitt berechnen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Gegeben ist verkäufe = [12, 18, 10, 20]. Welche zwei Zahlen werden ausgegeben?\nsumme = 0\nfor wert in verkäufe:\n    summe += wert\nprint(summe)\nprint(summe / len(verkäufe))",
        "answers": [
          "60\n15.0",
          "60\n15"
        ],
        "hint": "Addieren Sie alle vier Werte und teilen Sie die Summe durch 4.",
        "explanation": "Die Summe beträgt 60; 60 / 4 ergibt 15."
      },
      {
        "id": "2-t2",
        "level": "training",
        "title": "Kritische Bestände zählen",
        "xp": 20,
        "type": "code",
        "prompt": "Für bestände = [14, 6, 9, 21, 4] sollen alle Werte unter 10 gezählt werden. Schreiben Sie die Auswertung und geben Sie den Zähler aus.",
        "starter": "bestände = [14, 6, 9, 21, 4]\n",
        "required": [],
        "normalizeCode": true,
        "hint": "Initialisieren Sie den Zähler vor der Schleife mit 0.",
        "explanation": "Die Bedingung ist bei 6, 9 und 4 erfüllt; der Zähler erreicht 3.",
        "solutionCode": "bestände = [14, 6, 9, 21, 4]\nanzahl = 0\nfor bestand in bestände:\n    if bestand < 10:\n        anzahl += 1\nprint(anzahl)",
        "manual": true
      },
      {
        "id": "2-t3",
        "level": "training",
        "title": "Minimum algorithmisch bestimmen",
        "xp": 20,
        "type": "order",
        "prompt": "Bringen Sie die Schritte zum Ermitteln des kleinsten Bestands in die richtige Reihenfolge.",
        "items": [
          "Erstes Listenelement als bisheriges Minimum speichern",
          "Liste vollständig durchlaufen",
          "Aktuellen Wert mit dem bisherigen Minimum vergleichen",
          "Bei kleinerem Wert das Minimum aktualisieren",
          "Nach dem Durchlauf das Minimum ausgeben"
        ],
        "hint": "Ein gültiger Startwert muss vor dem Vergleich feststehen.",
        "explanation": "Das erste Element liefert einen realen Startwert; danach kann jeder weitere Wert verglichen werden."
      },
      {
        "id": "2-t4",
        "level": "training",
        "title": "Direkter oder indexbasierter Durchlauf?",
        "xp": 20,
        "type": "multi",
        "prompt": "Wann ist ein indexbasierter Durchlauf mit range(len(...)) besonders sinnvoll?",
        "options": [
          "Wenn die Position eines Elements benötigt wird.",
          "Wenn parallele Listen über denselben Index verbunden werden.",
          "Wenn nur jeder Wert einmal ausgegeben werden soll und die Position egal ist.",
          "Wenn ein bestimmtes Listenelement während des Durchlaufs ersetzt werden soll."
        ],
        "correct": [
          0,
          1,
          3
        ],
        "hint": "Ein Index ist vor allem dann nützlich, wenn Position oder mehrere Listen wichtig sind.",
        "explanation": "Für reine Wertverarbeitung genügt meist der direkte Durchlauf; Positionen und parallele Listen sprechen für Indizes.",
        "bonus": true
      },
      {
        "id": "2-t14",
        "level": "training",
        "title": "Summentrace",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgaben zeilenweise an.\ns = 0\nfor x in [3, 7, 2]:\n    s += x\n    print(s)",
        "explanation": "Die Summe wird schrittweise aufgebaut.",
        "hint": "Behalten Sie den vorherigen Wert von s.",
        "answers": [
          "3\n10\n12"
        ]
      },
      {
        "id": "2-t15",
        "level": "training",
        "title": "Treffer an einer Grenze",
        "xp": 20,
        "type": "textExact",
        "prompt": "Was wird ausgegeben?\nn = 0\nfor x in [4, 10, 9, 10, 12]:\n    if x <= 10:\n        n += 1\nprint(n)",
        "explanation": "4, 10, 9 und 10 erfüllen die Bedingung.",
        "hint": "<= schließt den Grenzwert ein.",
        "answers": [
          "4"
        ]
      },
      {
        "id": "2-t16",
        "level": "training",
        "title": "Index und Wert",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Zeilen werden ausgegeben?\nwerte = [8, 2, 6]\nfor i in range(len(werte)):\n    print(i, werte[i])",
        "explanation": "i läuft von 0 bis 2.",
        "hint": "Index und Element sind verschieden.",
        "answers": [
          "0 8\n1 2\n2 6"
        ]
      },
      {
        "id": "2-t17",
        "level": "training",
        "title": "Gesamtmenge berechnen",
        "xp": 20,
        "type": "code",
        "prompt": "Berechnen Sie die Summe von [16, 23, 8, 19, 14] ausschließlich mit einer for-Schleife und geben Sie sie aus.",
        "explanation": "16 + 23 + 8 + 19 + 14 = 80.",
        "hint": "Initialisieren Sie die Summe mit 0.",
        "starter": "",
        "solutionCode": "verkaeufe = [16, 23, 8, 19, 14]\nsumme = 0\nfor wert in verkaeufe:\n    summe += wert\nprint(summe)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t18",
        "level": "training",
        "title": "Durchschnittlicher Verkauf",
        "xp": 20,
        "type": "code",
        "prompt": "Berechnen Sie für [15, 25, 30, 10] den Durchschnitt mittels Schleife.",
        "explanation": "80 / 4 = 20.0.",
        "hint": "Teilen Sie erst nach dem Durchlauf.",
        "starter": "",
        "solutionCode": "werte = [15, 25, 30, 10]\nsumme = 0\nfor wert in werte:\n    summe += wert\nprint(summe / len(werte))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t19",
        "level": "training",
        "title": "Nachbestellungen filtern",
        "xp": 20,
        "type": "code",
        "prompt": "Übernehmen Sie alle Bestände unter 7 aus [12, 6, 7, 3, 9, 0] in eine neue Liste und geben Sie diese aus.",
        "explanation": "Erwartet: [6, 3, 0].",
        "hint": "Nutzen Sie if und append.",
        "starter": "",
        "solutionCode": "bestaende = [12, 6, 7, 3, 9, 0]\nknapp = []\nfor bestand in bestaende:\n    if bestand < 7:\n        knapp.append(bestand)\nprint(knapp)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t20",
        "level": "training",
        "title": "Werte an Positionen ändern",
        "xp": 20,
        "type": "code",
        "prompt": "Erhöhen Sie jeden Bestand in [4, 7, 10] mittels Indexschleife um 2. Geben Sie die geänderte Liste aus.",
        "explanation": "Erwartet: [6, 9, 12].",
        "hint": "Schreiben Sie über den Index zurück.",
        "starter": "",
        "solutionCode": "bestaende = [4, 7, 10]\nfor i in range(len(bestaende)):\n    bestaende[i] += 2\nprint(bestaende)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t21",
        "level": "training",
        "title": "Maximum bestimmen",
        "xp": 20,
        "type": "code",
        "prompt": "Bestimmen Sie ohne max() das Maximum von [13, 27, 21, 31, 18].",
        "explanation": "Das Maximum ist 31.",
        "hint": "Vergleichen Sie jeden Wert mit dem bisherigen Maximum.",
        "starter": "",
        "solutionCode": "werte = [13, 27, 21, 31, 18]\nmaximum = werte[0]\nfor wert in werte:\n    if wert > maximum:\n        maximum = wert\nprint(maximum)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t22",
        "level": "training",
        "title": "Minimum bestimmen",
        "xp": 20,
        "type": "code",
        "prompt": "Bestimmen Sie ohne min() das Minimum von [5, 0, 12, 3].",
        "explanation": "Das Minimum ist 0.",
        "hint": "Beginnen Sie beim ersten Element.",
        "starter": "",
        "solutionCode": "werte = [5, 0, 12, 3]\nminimum = werte[0]\nfor wert in werte:\n    if wert < minimum:\n        minimum = wert\nprint(minimum)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t23",
        "level": "training",
        "title": "Namen kritischer Produkte",
        "xp": 20,
        "type": "code",
        "prompt": "Gegeben sind namen = [\"Eis\", \"Saft\", \"Wasser\"] und bestand = [4, 12, 2]. Geben Sie nur die Namen mit Bestand unter 5 aus.",
        "explanation": "Eis und Wasser werden ausgegeben.",
        "hint": "Verwenden Sie denselben Index für beide Listen.",
        "starter": "",
        "solutionCode": "namen = [\"Eis\", \"Saft\", \"Wasser\"]\nbestand = [4, 12, 2]\nfor i in range(len(bestand)):\n    if bestand[i] < 5:\n        print(namen[i])",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t24",
        "level": "training",
        "title": "Umsatz je Produkt",
        "xp": 20,
        "type": "code",
        "prompt": "Berechnen Sie den Gesamtumsatz aus preise = [2, 3, 4] und mengen = [5, 2, 3] mit einer Indexschleife.",
        "explanation": "2 × 5 + 3 × 2 + 4 × 3 = 28 Euro.",
        "hint": "Multiplizieren Sie jeweils zusammengehörige Werte.",
        "starter": "",
        "solutionCode": "preise = [2, 3, 4]\nmengen = [5, 2, 3]\numsatz = 0\nfor i in range(len(preise)):\n    umsatz += preise[i] * mengen[i]\nprint(umsatz)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-t25",
        "level": "training",
        "title": "Auswertung planen",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie die Schritte zur Durchschnittsberechnung einer nichtleeren Liste.",
        "explanation": "Erst wird die Summe aufgebaut, dann der Durchschnitt berechnet.",
        "hint": "Die Division erfolgt nach der Schleife.",
        "items": [
          "Summe mit 0 initialisieren",
          "Alle Elemente durchlaufen",
          "Jeden Wert zur Summe addieren",
          "Summe durch Listenlänge teilen",
          "Durchschnitt ausgeben"
        ],
        "shuffled": [
          "Alle Elemente durchlaufen",
          "Jeden Wert zur Summe addieren",
          "Summe durch Listenlänge teilen",
          "Durchschnitt ausgeben",
          "Summe mit 0 initialisieren"
        ]
      },
      {
        "id": "2-c1",
        "level": "challenge",
        "title": "Auswertung fachlich erklären",
        "xp": 30,
        "type": "text",
        "prompt": "Der Kiosk möchte Gesamtverkauf, durchschnittlichen Tagesverkauf und die Anzahl schwacher Tage mit weniger als 20 Verkäufen bestimmen. Erklären Sie in eigenen Worten, welche Variablen und Verarbeitungsschritte dafür benötigt werden.",
        "multiline": true,
        "hint": "Trennen Sie Aufsummieren, bedingtes Zählen und die Berechnung nach der Schleife.",
        "explanation": "Gesamtwert und Zähler werden während des Durchlaufs gepflegt; der Durchschnitt folgt danach.",
        "selfCheckSolution": "Vor der Schleife werden eine Summenvariable und ein Zähler mit 0 initialisiert. In jedem Durchlauf wird der aktuelle Tagesverkauf zur Summe addiert. Ist der Tagesverkauf kleiner als 20, wird der Zähler erhöht. Nach der Schleife wird der Durchschnitt als Summe geteilt durch die Anzahl der Listenelemente berechnet."
      },
      {
        "id": "2-c2",
        "level": "challenge",
        "title": "Bestände auswerten und interpretieren",
        "xp": 30,
        "type": "code",
        "prompt": "Gegeben ist bestände = [14, 6, 9, 21, 4]. Bestimmen Sie algorithmisch den kleinsten und größten Wert und geben Sie beide aus.",
        "starter": "bestände = [14, 6, 9, 21, 4]\n",
        "required": [],
        "normalizeCode": true,
        "hint": "Initialisieren Sie beide Extremwerte mit dem ersten Listenelement.",
        "explanation": "Das Minimum ist 4, das Maximum 21. Beide Werte werden beim Listendurchlauf aktualisiert.",
        "solutionCode": "bestände = [14, 6, 9, 21, 4]\nkleinster = bestände[0]\ngrößter = bestände[0]\nfor bestand in bestände:\n    if bestand < kleinster:\n        kleinster = bestand\n    if bestand > größter:\n        größter = bestand\nprint(\"Minimum:\", kleinster)\nprint(\"Maximum:\", größter)",
        "bonus": true,
        "manual": true
      },
      {
        "id": "2-c12",
        "level": "challenge",
        "title": "Fehler bei der Initialisierung",
        "xp": 30,
        "type": "text",
        "prompt": "Eine Schleife sucht das Maximum von [-8, -3, -6], startet aber mit maximum = 0. Erklären Sie das falsche Ergebnis und die Korrektur.",
        "explanation": "Kein Element ist größer als 0. Die falsche Ausgabe ist 0, obwohl 0 nicht vorkommt. maximum = werte[0] liefert nach dem Durchlauf -3.",
        "hint": "Der Startwert muss aus der Liste stammen.",
        "selfCheckSolution": "Kein Element ist größer als 0. Die falsche Ausgabe ist 0, obwohl 0 nicht vorkommt. maximum = werte[0] liefert nach dem Durchlauf -3.",
        "bonus": false
      },
      {
        "id": "2-c13",
        "level": "challenge",
        "title": "Robuster Durchschnitt",
        "xp": 30,
        "type": "code",
        "prompt": "Schreiben Sie eine Funktion durchschnitt(werte), die bei leerer Liste None zurückgibt, sonst den Durchschnitt per Schleife. Testen Sie [] und [2, 8].",
        "explanation": "Erwartet: None und 5.0.",
        "hint": "Behandeln Sie die leere Liste vor der Division.",
        "starter": "",
        "solutionCode": "def durchschnitt(werte):\n    if len(werte) == 0:\n        return None\n    summe = 0\n    for wert in werte:\n        summe += wert\n    return summe / len(werte)\nprint(durchschnitt([]))\nprint(durchschnitt([2, 8]))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-c14",
        "level": "challenge",
        "title": "Nachbestellbericht",
        "xp": 30,
        "type": "code",
        "prompt": "Erstellen Sie aus namen = [\"Eis\", \"Saft\", \"Wasser\", \"Apfel\"] und bestand = [2, 8, 0, 5] eine Liste der Namen mit weniger als 5 Stück und berechnen Sie, wie viele Stück bis zum Zielbestand 5 insgesamt fehlen.",
        "explanation": "Eis und Wasser; 3 + 5 = 8 fehlende Stück.",
        "hint": "Kombinieren Sie Auswahl und Summierung.",
        "starter": "",
        "solutionCode": "namen = [\"Eis\", \"Saft\", \"Wasser\", \"Apfel\"]\nbestand = [2, 8, 0, 5]\nnachbestellen = []\nfehlmenge = 0\nfor i in range(len(bestand)):\n    if bestand[i] < 5:\n        nachbestellen.append(namen[i])\n        fehlmenge += 5 - bestand[i]\nprint(nachbestellen, fehlmenge)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-c15",
        "level": "challenge",
        "title": "Position des größten Verkaufs",
        "xp": 30,
        "type": "code",
        "prompt": "Ermitteln Sie für [14, 22, 22, 9] den Index des ersten Maximums ohne max oder index. Begründen Sie im Kommentar, warum der Vergleich strikt größer sein soll.",
        "explanation": "Index 1; >= würde zum späteren gleichen Wert wechseln.",
        "hint": "Speichern Sie die Position statt nur des Wertes.",
        "starter": "",
        "solutionCode": "werte = [14, 22, 22, 9]\nposition = 0\nfor i in range(len(werte)):\n    if werte[i] > werte[position]:\n        position = i\n# Bei Gleichheit bleibt die erste Position erhalten.\nprint(position)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "2-c16",
        "level": "challenge",
        "title": "Schleifentyp begründen",
        "xp": 30,
        "type": "text",
        "prompt": "Eine Kollegin schreibt for wert in bestand: wert = wert + 1. Warum bleiben die Listenwerte bei Zahlen unverändert? Erklären Sie eine Alternative.",
        "explanation": "wert ist eine lokale Schleifenvariable. Eine Zuweisung daran ersetzt kein Listenelement. Mit for i in range(len(bestand)): bestand[i] += 1 wird die Liste geändert.",
        "hint": "Unterscheiden Sie Variable und Zugriff auf die Liste.",
        "selfCheckSolution": "wert ist eine lokale Schleifenvariable. Eine Zuweisung daran ersetzt kein Listenelement. Mit for i in range(len(bestand)): bestand[i] += 1 wird die Liste geändert.",
        "bonus": false
      },
      {
        "id": "2-c17",
        "level": "challenge",
        "title": "Bonus: Tagesreport",
        "xp": 30,
        "type": "code",
        "prompt": "Berechnen Sie für [20, 12, 35, 18, 25] in einem Durchlauf Summe, Maximum und Zahl der Tage mit mindestens 20 Verkäufen. Geben Sie auch den Durchschnitt aus.",
        "explanation": "110, 35, 3, 22.0.",
        "hint": "Initialisieren Sie drei Variablen vor dem Durchlauf.",
        "starter": "",
        "solutionCode": "werte = [20, 12, 35, 18, 25]\nsumme = 0\nmaximum = werte[0]\nanzahl = 0\nfor wert in werte:\n    summe += wert\n    if wert > maximum:\n        maximum = wert\n    if wert >= 20:\n        anzahl += 1\nprint(summe, maximum, anzahl, summe / len(werte))",
        "manual": true,
        "bonus": true,
        "required": []
      }
    ]
  },
  "3": {
    "id": 3,
    "icon": "🔎",
    "title": "In Listen suchen",
    "subtitle": "Passende Daten zuverlässig finden",
    "description": "Sie vergleichen lineare und binäre Suche und wählen das passende Suchverfahren.",
    "tags": [
      "Lineare Suche",
      "Binäre Suche",
      "Verfahrenswahl"
    ],
    "intro": "<div class=\"content-card\"><h2>🔎 Suchauftrag im Kiosk</h2><p>Artikelnummern, Preise oder Bestände müssen schnell gefunden werden. <strong>Suchen</strong> bedeutet: feststellen, ob ein Suchwert vorkommt und gegebenenfalls an welcher Position.</p><figure class=\"explain-figure\"><img src=\"assets/uml/01_verfahrenswahl.svg\" alt=\"Schaubild zur Wahl eines Suchverfahrens\"><figcaption>Die Wahl des Verfahrens hängt vor allem davon ab, ob der Datenbestand sortiert ist.</figcaption></figure></div>\n<div class=\"content-card\"><h2>1. Lineare Suche</h2><p>Die <strong>lineare Suche</strong> prüft die Elemente der Reihe nach. Sie funktioniert auch bei <strong>ungeordneten</strong> Listen.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def lineare_suche(werte, suchwert):\n    for index in range(len(werte)):\n        if werte[index] == suchwert:\n            return index\n    return -1</pre></div><p><code>-1</code> kennzeichnet: Der Suchwert wurde nicht gefunden.</p><figure class=\"explain-figure\"><img src=\"assets/uml/04_linear.svg\" alt=\"UML-Darstellung einer linearen Suche\"><figcaption>Die lineare Suche prüft Position für Position.</figcaption></figure></div>\n<div class=\"content-card\"><h2>2. Binäre Suche</h2><p>Die <strong>binäre Suche</strong> halbiert den Suchbereich. Voraussetzung ist eine <strong>aufsteigend sortierte Liste</strong>. Verglichen wird jeweils mit dem mittleren Element.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>links = 0\nrechts = len(werte) - 1\nwhile links <= rechts:\n    mitte = (links + rechts) // 2\n    ...</pre></div><figure class=\"explain-figure\"><img src=\"assets/uml/05_binaer.svg\" alt=\"UML-Darstellung einer binären Suche\"><figcaption>Nach jedem Vergleich kann etwa die Hälfte des verbleibenden Suchbereichs ausgeschlossen werden.</figcaption></figure></div>\n<div class=\"content-card\"><h2>3. Welches Verfahren passt?</h2><ul><li><strong>Ungeordnete Liste:</strong> lineare Suche.</li><li><strong>Kleine Liste, einmalige Suche:</strong> häufig lineare Suche.</li><li><strong>Große, sortierte Liste mit häufigen Suchen:</strong> binäre Suche kann vorteilhaft sein.</li></ul></div><div class=\"content-card\"><h2>4. Suchfunktionen vollständig nutzen</h2><p>Eine <strong>Funktion</strong> bündelt einen wiederverwendbaren Algorithmus. <strong>Parameter</strong> stehen in der Definition, Argumente beim Aufruf. <strong>return</strong> beendet die Funktion und gibt ein Ergebnis zurück. Bei beiden Suchfunktionen bedeutet -1: nicht gefunden. Prüfen Sie -1 vor dem Zugriff auf die Liste.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def lineare_suche(werte, suchwert):\n    for i in range(len(werte)):\n        if werte[i] == suchwert:\n            return i\n    return -1\n\ndef binaere_suche(werte, suchwert):\n    links = 0\n    rechts = len(werte) - 1\n    while links &lt;= rechts:\n        mitte = (links + rechts) // 2\n        if werte[mitte] == suchwert:\n            return mitte\n        elif werte[mitte] &lt; suchwert:\n            links = mitte + 1\n        else:\n            rechts = mitte - 1\n    return -1\n\n</pre></div><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>werte = [12, 24, 40, 65]\ni = binaere_suche(werte, 40)\nif i != -1:\n    print(werte[i])</pre></div><p><a href=\"material/kiosk_algorithmen.py\" download>Kursmodul herunterladen</a>. Die binäre Suche setzt eine aufsteigend sortierte Liste voraus. Bei Duplikaten kann sie einen beliebigen passenden Index liefern.</p><div id=\"search-demo\"></div></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte: Suchen</h2><table class=\"data-table\"><tr><th>Verfahren</th><th>Voraussetzung</th><th>Prinzip</th></tr><tr><td>Linear</td><td>keine Sortierung nötig</td><td>von vorne nacheinander prüfen</td></tr><tr><td>Binär</td><td>aufsteigend sortiert</td><td>Suchbereich wiederholt halbieren</td></tr></table><div class=\"code-block\"><span class=\"code-label\">Trefferauswertung</span><pre>position = lineare_suche(artikelnummern, suchwert)\nif position == -1:\n    print(\"Nicht gefunden\")\nelse:\n    print(\"Gefunden an Index\", position)</pre></div></div><div class=\"content-card\"><h2>Suchfunktionen</h2><p><a href=\"material/kiosk_algorithmen.py\" download>Python-Modul herunterladen</a>.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>from kiosk_algorithmen import lineare_suche, binaere_suche\nprint(lineare_suche([8, 3, 6], 3))\nprint(binaere_suche([3, 6, 8], 6))</pre></div></div>",
    "tasks": [
      {
        "id": "3-e1",
        "level": "entry",
        "title": "Lineare Suche erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Aussage zur linearen Suche ist richtig?",
        "options": [
          "Sie setzt immer eine sortierte Liste voraus.",
          "Sie prüft Listenelemente nacheinander.",
          "Sie beginnt grundsätzlich in der Mitte der Liste.",
          "Sie funktioniert nur mit Zahlen."
        ],
        "correct": 1,
        "hint": "Denken Sie an das schrittweise Prüfen von Position 0 an.",
        "explanation": "Die lineare Suche prüft Elemente nacheinander und benötigt keine Sortierung."
      },
      {
        "id": "3-e2",
        "level": "entry",
        "title": "Voraussetzungen zuordnen",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Situation dem passenden Suchverfahren zu.",
        "categories": [
          "lineare Suche",
          "binäre Suche"
        ],
        "items": [
          [
            "Ungeordnete Liste von Produktcodes",
            "lineare Suche"
          ],
          [
            "Aufsteigend sortierte Liste, viele Suchanfragen",
            "binäre Suche"
          ],
          [
            "Kleine unsortierte Liste, einmalige Suche",
            "lineare Suche"
          ],
          [
            "Sortierte Liste, Suchbereich soll jeweils halbiert werden",
            "binäre Suche"
          ]
        ],
        "hint": "Binäre Suche benötigt eine aufsteigende Sortierung.",
        "explanation": "Ohne Sortierung bleibt die lineare Suche direkt anwendbar."
      },
      {
        "id": "3-e12",
        "level": "entry",
        "title": "Suchergebnis",
        "xp": 10,
        "type": "single",
        "prompt": "Was bedeutet return -1 in den Suchfunktionen dieses Kurses?",
        "explanation": "-1 ist hier ein vereinbarter Rückgabewert für Nicht-Treffer.",
        "hint": "Unterscheiden Sie Rückgabewert und negativen Index.",
        "options": [
          "Das letzte Element ist der Treffer.",
          "Nicht gefunden.",
          "Der erste Index.",
          "Die Liste ist immer leer."
        ],
        "correct": 1
      },
      {
        "id": "3-e13",
        "level": "entry",
        "title": "Unsortierte Daten",
        "xp": 10,
        "type": "single",
        "prompt": "Die binäre Suche funktioniert zuverlässig mit beliebig unsortierten Zahlenlisten.",
        "explanation": "Der Ausschluss einer Hälfte setzt eine sortierte Liste voraus.",
        "hint": "Warum darf eine Hälfte ausgeschlossen werden?",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1
      },
      {
        "id": "3-e14",
        "level": "entry",
        "title": "Mitte berechnen",
        "xp": 10,
        "type": "single",
        "prompt": "Wie groß ist mitte bei links = 2 und rechts = 7?",
        "explanation": "(2 + 7) // 2 = 4.",
        "hint": "Ganzzahldivision rundet hier ab.",
        "options": [
          "4",
          "4.5",
          "5",
          "9"
        ],
        "correct": 0
      },
      {
        "id": "3-e15",
        "level": "entry",
        "title": "Abbruchbedingung",
        "xp": 10,
        "type": "single",
        "prompt": "Wann ist der Suchbereich der binären Suche leer?",
        "explanation": "Bei links > rechts gibt es keinen zulässigen Index mehr.",
        "hint": "Ein Bereich mit einem Element ist noch nicht leer.",
        "options": [
          "links == rechts",
          "links > rechts",
          "mitte == 0",
          "rechts == len(werte)"
        ],
        "correct": 1
      },
      {
        "id": "3-e16",
        "level": "entry",
        "title": "Suchzustände",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Situationen bei aufsteigend sortierten Daten zu.",
        "explanation": "Die Zuordnung folgt aus den beschriebenen Eigenschaften.",
        "hint": "Vergleichen Sie Suchwert und Mitte.",
        "items": [
          [
            "suchwert < werte[mitte]",
            "Links weitersuchen"
          ],
          [
            "suchwert > werte[mitte]",
            "Rechts weitersuchen"
          ],
          [
            "suchwert == werte[mitte]",
            "Treffer"
          ],
          [
            "links > rechts",
            "Nicht gefunden"
          ]
        ],
        "categories": [
          "Links weitersuchen",
          "Rechts weitersuchen",
          "Treffer",
          "Nicht gefunden"
        ]
      },
      {
        "id": "3-e17",
        "level": "entry",
        "title": "Doppelte Werte",
        "xp": 10,
        "type": "single",
        "prompt": "Lineare Suche mit sofortigem return liefert bei Duplikaten den ersten Treffer.",
        "explanation": "Die Schleife läuft vom kleinsten Index an und endet beim ersten Treffer.",
        "hint": "Achten Sie auf die Position des return.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0
      },
      {
        "id": "3-t1",
        "level": "training",
        "title": "Linearen Suchweg nachvollziehen",
        "xp": 20,
        "type": "order",
        "prompt": "Gegeben ist [42, 17, 81, 35] und Suchwert 81. Ordnen Sie die Prüfschritte.",
        "items": [
          "Index 0 prüfen: 42 ist nicht 81",
          "Index 1 prüfen: 17 ist nicht 81",
          "Index 2 prüfen: 81 ist der Suchwert",
          "Index 2 als Trefferposition zurückgeben"
        ],
        "hint": "Die lineare Suche beginnt beim ersten Element.",
        "explanation": "Die Suche stoppt beim ersten Treffer an Index 2."
      },
      {
        "id": "3-t2",
        "level": "training",
        "title": "Treffer und Nicht-Treffer auswerten",
        "xp": 20,
        "type": "multi",
        "prompt": "Welche Aussagen passen zu einer Suchfunktion, die den Trefferindex oder -1 zurückgibt?",
        "options": [
          "position == -1 bedeutet: Suchwert nicht gefunden.",
          "Ein Rückgabewert 0 kann ein gültiger Treffer sein.",
          "-1 bezeichnet immer das letzte Element als Treffer.",
          "Mit dem Trefferindex können parallele Listen ausgewertet werden."
        ],
        "correct": [
          0,
          1,
          3
        ],
        "hint": "Unterscheiden Sie den speziellen Rückgabewert -1 vom Python-Index -1 bei normalen Listen.",
        "explanation": "Die Suchfunktion nutzt -1 als vereinbartes Nicht-Treffer-Signal; 0 ist ein gültiger erster Index."
      },
      {
        "id": "3-t3",
        "level": "training",
        "title": "Lineare Suche anwenden",
        "xp": 20,
        "type": "code",
        "prompt": "Verwenden Sie eine vorbereitete Funktion lineare_suche(werte, suchwert). Suchen Sie in artikelnummern = [310, 125, 480, 205] nach 480 und geben Sie bei einem Treffer die Position aus.",
        "starter": "artikelnummern = [310, 125, 480, 205]\n# Importieren Sie die Funktion oder definieren Sie sie zuerst.\n",
        "required": [],
        "normalizeCode": true,
        "hint": "Speichern Sie den Rückgabewert der Suchfunktion zuerst in einer Variablen.",
        "explanation": "480 befindet sich an Index 2. Der Rückgabewert kann anschließend geprüft und ausgegeben werden.",
        "solutionCode": "from kiosk_algorithmen import lineare_suche\nartikelnummern = [310, 125, 480, 205]\nposition = lineare_suche(artikelnummern, 480)\nif position != -1:\n    print(\"Gefunden an Index\", position)\nelse:\n    print(\"Nicht gefunden\")",
        "manual": true
      },
      {
        "id": "3-t4",
        "level": "training",
        "title": "Binäre Suche: nächsten Bereich wählen",
        "xp": 20,
        "type": "single",
        "prompt": "Die sortierte Liste lautet [10, 20, 30, 40, 50, 60, 70]. Gesucht wird 60. Das mittlere Element ist 40. Welcher Bereich muss als Nächstes betrachtet werden?",
        "options": [
          "Nur die Werte links von 40",
          "Nur die Werte rechts von 40",
          "Die gesamte Liste erneut",
          "Nur der Wert 40"
        ],
        "correct": 1,
        "hint": "Der Suchwert 60 ist größer als das mittlere Element 40.",
        "explanation": "Bei aufsteigender Sortierung kann die linke Hälfte ausgeschlossen werden."
      },
      {
        "id": "3-t14",
        "level": "training",
        "title": "Linearer Treffer",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie den Index des ersten Treffers an: werte = [41, 18, 55, 18], suchwert = 18.",
        "explanation": "18 steht erstmals bei Index 1.",
        "hint": "Beginnen Sie links bei Index 0.",
        "answers": [
          "1"
        ]
      },
      {
        "id": "3-t15",
        "level": "training",
        "title": "Vergleiche bei Nicht-Treffer",
        "xp": 20,
        "type": "textExact",
        "prompt": "Wie viele Elementvergleiche benötigt die lineare Suche nach 17 in [9, 4, 28, 12, 3]?",
        "explanation": "Alle fünf Elemente müssen geprüft werden.",
        "hint": "Keines der Elemente ist der Suchwert.",
        "answers": [
          "5"
        ]
      },
      {
        "id": "3-t16",
        "level": "training",
        "title": "Binärer Suchtrace",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die geprüften Indizes als Python-Liste an. Aufsteigende Liste [10, 20, 30, 40, 50, 60, 70], gesucht wird 60. Mitte = (links + rechts) // 2.",
        "explanation": "Zuerst Index 3 (40), danach Index 5 (60).",
        "hint": "Beginnen Sie mit links = 0 und rechts = 6.",
        "answers": [
          "[3, 5]"
        ]
      },
      {
        "id": "3-t17",
        "level": "training",
        "title": "Binär nicht gefunden",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die geprüften Indizes als Python-Liste an. Liste [2, 4, 8, 12, 16], gesucht wird 7. Mitte = (links + rechts) // 2.",
        "explanation": "8 ist zu groß, 2 und 4 zu klein; der Bereich wird leer.",
        "hint": "Setzen Sie die jeweilige Grenze auf mitte ± 1.",
        "answers": [
          "[2, 0, 1]"
        ]
      },
      {
        "id": "3-t18",
        "level": "training",
        "title": "Lineare Suche aufrufen",
        "xp": 20,
        "type": "code",
        "prompt": "Verwenden Sie die Funktion lineare_suche aus der Erklärung (oder importieren Sie sie aus kiosk_algorithmen). Suchen Sie 82 in [31, 82, 15, 82] und geben Sie den Rückgabewert aus.",
        "explanation": "Die Funktion liefert Index 1.",
        "hint": "Übergeben Sie Liste und Suchwert.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import lineare_suche\nwerte = [31, 82, 15, 82]\nprint(lineare_suche(werte, 82))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-t19",
        "level": "training",
        "title": "Nicht-Treffer behandeln",
        "xp": 20,
        "type": "code",
        "prompt": "Rufen Sie lineare_suche für [14, 27, 8] und Suchwert 5 auf. Geben Sie bei -1 „Nicht gefunden“ aus, sonst das gefundene Element.",
        "explanation": "Nicht gefunden. Ohne Prüfung würde werte[-1] fälschlich 8 liefern.",
        "hint": "Prüfen Sie -1 vor dem Indexzugriff.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import lineare_suche\nwerte = [14, 27, 8]\nindex = lineare_suche(werte, 5)\nif index == -1:\n    print(\"Nicht gefunden\")\nelse:\n    print(werte[index])",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-t20",
        "level": "training",
        "title": "Artikelname zum Treffer",
        "xp": 20,
        "type": "code",
        "prompt": "Suchen Sie Artikelnummer 204 in nummern = [301, 204, 108] und geben Sie den zugehörigen Namen aus namen = [\"Saft\", \"Eis\", \"Wasser\"] aus. Behandeln Sie einen Nicht-Treffer.",
        "explanation": "Eis (Index 1).",
        "hint": "Verwenden Sie dieselbe Position in beiden Listen.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import lineare_suche\nnummern = [301, 204, 108]\nnamen = [\"Saft\", \"Eis\", \"Wasser\"]\ni = lineare_suche(nummern, 204)\nif i != -1:\n    print(namen[i])\nelse:\n    print(\"Nicht gefunden\")",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-t21",
        "level": "training",
        "title": "Binäre Suche aufrufen",
        "xp": 20,
        "type": "code",
        "prompt": "Verwenden Sie binaere_suche aus der Erklärung oder dem Kursmodul. Suchen Sie 54 in [11, 23, 37, 54, 68] und geben Sie den Index aus.",
        "explanation": "Index 3.",
        "hint": "Übergeben Sie eine aufsteigend sortierte Liste.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import binaere_suche\nwerte = [11, 23, 37, 54, 68]\nprint(binaere_suche(werte, 54))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-t22",
        "level": "training",
        "title": "Mehrere Anfragen",
        "xp": 20,
        "type": "code",
        "prompt": "Suchen Sie die Werte 5, 9 und 21 in der sortierten Liste [3, 5, 8, 21]. Verwenden Sie eine Schleife und binaere_suche.",
        "explanation": "Ausgaben: 1, -1, 3.",
        "hint": "Die Suchwertliste steuert die Schleife.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import binaere_suche\nwerte = [3, 5, 8, 21]\nfor gesucht in [5, 9, 21]:\n    print(binaere_suche(werte, gesucht))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-t23",
        "level": "training",
        "title": "Binäre Suche strukturieren",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie den Ablauf bis zu einem Vergleich.",
        "explanation": "Die Schleife prüft den gültigen Bereich vor der Mitte.",
        "hint": "Initialisieren Sie zuerst die Grenzen.",
        "items": [
          "links = 0 und rechts = len(werte)-1 setzen",
          "Prüfen, ob links <= rechts",
          "Mitte berechnen",
          "Suchwert mit mittlerem Element vergleichen",
          "Treffer zurückgeben oder Grenze anpassen"
        ],
        "shuffled": [
          "Prüfen, ob links <= rechts",
          "Mitte berechnen",
          "Suchwert mit mittlerem Element vergleichen",
          "Treffer zurückgeben oder Grenze anpassen",
          "links = 0 und rechts = len(werte)-1 setzen"
        ]
      },
      {
        "id": "3-t24",
        "level": "training",
        "title": "Lineare Suche schreiben",
        "xp": 20,
        "type": "code",
        "prompt": "Implementieren Sie eine eigene lineare Suchfunktion für eine Liste und einen Suchwert. Testen Sie Treffer und Nicht-Treffer mit [7, 2, 10].",
        "explanation": "Erwartet: 1 und -1.",
        "hint": "return -1 gehört hinter die Schleife.",
        "starter": "",
        "solutionCode": "def suche(werte, suchwert):\n    for i in range(len(werte)):\n        if werte[i] == suchwert:\n            return i\n    return -1\nprint(suche([7, 2, 10], 2))\nprint(suche([7, 2, 10], 9))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-t25",
        "level": "training",
        "title": "Grenze ändern",
        "xp": 20,
        "type": "single",
        "prompt": "Liste [4, 8, 12, 16, 20], Suchwert 20, Mitte ist Index 2. Welche neue Grenze ist korrekt?",
        "explanation": "12 ist kleiner als 20, also links = mitte + 1.",
        "hint": "Die Mitte wurde bereits geprüft.",
        "options": [
          "rechts = 1",
          "links = 3",
          "links = 2",
          "rechts = 2"
        ],
        "correct": 1
      },
      {
        "id": "3-c1",
        "level": "challenge",
        "title": "Binäre Suche erklären",
        "xp": 30,
        "type": "text",
        "prompt": "Erklären Sie, warum die binäre Suche eine sortierte Liste benötigt und wie sie nach einem Vergleich mit dem mittleren Element entscheidet, welcher Bereich weiter durchsucht wird.",
        "multiline": true,
        "hint": "Nutzen Sie die Begriffe aufsteigend sortiert, Mitte, kleiner und größer.",
        "explanation": "Die Ordnung ermöglicht es, nach dem Vergleich eine ganze Hälfte sicher auszuschließen.",
        "selfCheckSolution": "Die binäre Suche benötigt eine aufsteigend sortierte Liste, weil nur dann aus dem Vergleich mit dem mittleren Element auf die richtige Seite geschlossen werden kann. Ist der Suchwert kleiner als das mittlere Element, wird nur links weitergesucht. Ist er größer, wird nur rechts weitergesucht. Dadurch wird der verbleibende Suchbereich wiederholt verkleinert."
      },
      {
        "id": "3-c2",
        "level": "challenge",
        "title": "Suchstrategie im Warenbestand",
        "xp": 30,
        "type": "multi",
        "prompt": "Ein Warenwirtschaftssystem verarbeitet eine aufsteigend sortierte Liste mit vielen Artikelnummern und führt regelmäßig Suchanfragen aus. Welche Aussagen sind fachlich richtig?",
        "options": [
          "Eine binäre Suche kann direkt genutzt werden.",
          "Eine lineare Suche wäre grundsätzlich unmöglich.",
          "Die Sortierung ist eine Voraussetzung für die binäre Suche.",
          "Bei jedem binären Schritt kann ein Teil des Suchbereichs ausgeschlossen werden.",
          "Vor jeder einzelnen Suche muss die Liste zwingend neu sortiert werden."
        ],
        "correct": [
          0,
          2,
          3
        ],
        "hint": "Unterscheiden Sie „geeignet“ von „einzig möglich“ und beachten Sie, dass die Liste bereits sortiert ist.",
        "explanation": "Binäre Suche ist auf sortierten Daten anwendbar; lineare Suche bleibt möglich, nutzt die Ordnung aber nicht aus.",
        "bonus": true
      },
      {
        "id": "3-c12",
        "level": "challenge",
        "title": "Früher Abbruch als Fehler",
        "xp": 30,
        "type": "text",
        "prompt": "Warum ist return -1 innerhalb einer for-Schleife direkt nach dem ersten ungleichen Element falsch? Geben Sie ein Gegenbeispiel.",
        "explanation": "Die Suche bricht nach dem ersten Nicht-Treffer ab. Beispiel [4, 9], gesucht 9: Nach 4 wäre fälschlich -1 erreicht. return -1 gehört erst hinter die Schleife.",
        "hint": "Ein Nicht-Treffer an einer Position sagt nichts über spätere Positionen.",
        "selfCheckSolution": "Die Suche bricht nach dem ersten Nicht-Treffer ab. Beispiel [4, 9], gesucht 9: Nach 4 wäre fälschlich -1 erreicht. return -1 gehört erst hinter die Schleife.",
        "bonus": false
      },
      {
        "id": "3-c13",
        "level": "challenge",
        "title": "Alle Treffer finden",
        "xp": 30,
        "type": "code",
        "prompt": "Entwickeln Sie eine Funktion alle_treffer(werte, suchwert), die alle passenden Indizes in einer Liste zurückgibt. Testen Sie [8, 1, 8, 8] mit 8.",
        "explanation": "Erwartet: [0, 2, 3].",
        "hint": "Sammeln Sie Treffer statt sofort zurückzukehren.",
        "starter": "",
        "solutionCode": "def alle_treffer(werte, suchwert):\n    treffer = []\n    for i in range(len(werte)):\n        if werte[i] == suchwert:\n            treffer.append(i)\n    return treffer\nprint(alle_treffer([8, 1, 8, 8], 8))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-c14",
        "level": "challenge",
        "title": "Verfahrenswahl begründen",
        "xp": 30,
        "type": "text",
        "prompt": "Der Kiosk hat eine täglich unsortiert eintreffende Liste von 12 Beständen und eine sortierte Liste mit 800 Artikelnummern für viele Abfragen. Wählen und begründen Sie je ein Verfahren.",
        "explanation": "Für die kleine unsortierte Liste ist die lineare Suche direkt geeignet. Bei der großen sortierten Liste ist die binäre Suche sinnvoll, weil sie den Suchbereich wiederholt halbiert.",
        "hint": "Berücksichtigen Sie Sortierung und Häufigkeit.",
        "selfCheckSolution": "Für die kleine unsortierte Liste ist die lineare Suche direkt geeignet. Bei der großen sortierten Liste ist die binäre Suche sinnvoll, weil sie den Suchbereich wiederholt halbiert.",
        "bonus": false
      },
      {
        "id": "3-c15",
        "level": "challenge",
        "title": "Binäre Suche implementieren",
        "xp": 30,
        "type": "code",
        "prompt": "Implementieren Sie eine binäre Suchfunktion für aufsteigend sortierte Listen und testen Sie [4, 11, 19, 28] mit 28 und 7 sowie [] mit 7.",
        "explanation": "Ausgaben 3, -1, -1.",
        "hint": "Die Grenzen müssen sich in jedem Nicht-Treffer-Schritt verkleinern.",
        "starter": "",
        "solutionCode": "def suche(werte, suchwert):\n    links = 0\n    rechts = len(werte) - 1\n    while links <= rechts:\n        mitte = (links + rechts) // 2\n        if werte[mitte] == suchwert:\n            return mitte\n        elif werte[mitte] < suchwert:\n            links = mitte + 1\n        else:\n            rechts = mitte - 1\n    return -1\nprint(suche([4, 11, 19, 28], 28))\nprint(suche([4, 11, 19, 28], 7))\nprint(suche([], 7))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "3-c16",
        "level": "challenge",
        "title": "Duplikate in binärer Suche",
        "xp": 30,
        "type": "text",
        "prompt": "In [1, 5, 5, 5, 9] wird 5 binär gesucht. Erläutern Sie, warum die Standardfunktion nicht zwingend den ersten Treffer liefert. Wie finden Sie alle Positionen?",
        "explanation": "Die Mitte ist Index 2 und bereits ein Treffer, obwohl Index 1 ebenfalls 5 enthält. Eine lineare Suche ohne frühen Abbruch kann alle Indizes sammeln; bei sortierten Daten kann man alternativ vom Treffer nach links und rechts bis zu anderen Werten gehen.",
        "hint": "Die Funktion endet beim ersten geprüften Treffer.",
        "selfCheckSolution": "Die Mitte ist Index 2 und bereits ein Treffer, obwohl Index 1 ebenfalls 5 enthält. Eine lineare Suche ohne frühen Abbruch kann alle Indizes sammeln; bei sortierten Daten kann man alternativ vom Treffer nach links und rechts bis zu anderen Werten gehen.",
        "bonus": false
      },
      {
        "id": "3-c17",
        "level": "challenge",
        "title": "Bonus: Suchprotokoll",
        "xp": 30,
        "type": "code",
        "prompt": "Verwenden Sie lineare_suche für [91, 24, 73] und die Anfragen [24, 99, 91]. Sammeln Sie gefundene Werte in einer Liste und zählen Sie Nicht-Treffer.",
        "explanation": "[24, 91] und 1.",
        "hint": "Kombinieren Sie Funktion, Schleife und Fallunterscheidung.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import lineare_suche\nwerte = [91, 24, 73]\ngefunden = []\nfehlend = 0\nfor ziel in [24, 99, 91]:\n    i = lineare_suche(werte, ziel)\n    if i == -1:\n        fehlend += 1\n    else:\n        gefunden.append(werte[i])\nprint(gefunden, fehlend)",
        "manual": true,
        "bonus": true,
        "required": []
      }
    ]
  },
  "4": {
    "id": 4,
    "icon": "↕️",
    "title": "Listen sortieren",
    "subtitle": "Daten in eine sinnvolle Reihenfolge bringen",
    "description": "Sie verstehen Bubble Sort und Selection Sort und wenden Sortierkriterien auf betriebliche Daten an.",
    "tags": [
      "Sortierkriterium",
      "Bubble Sort",
      "Selection Sort"
    ],
    "intro": "<div class=\"content-card\"><h2>↕️ Warum sortieren?</h2><p><strong>Sortieren</strong> verändert die Reihenfolge eines Datenbestands nach einem festgelegten <strong>Sortierkriterium</strong>. Preise können etwa aufsteigend geordnet werden, damit günstige Angebote zuerst stehen. Bei einer Rangfolge kann dagegen eine absteigende Sortierung sinnvoll sein.</p><div class=\"callout\"><span class=\"callout-icon\">📌</span><div><strong>Grundregel</strong><br>Vor dem Sortieren müssen Merkmal und Richtung feststehen.</div></div></div>\n<div class=\"content-card\"><h2>1. Bubble Sort</h2><p><strong>Bubble Sort</strong> vergleicht benachbarte Elemente. Stehen sie in der falschen Reihenfolge, werden sie vertauscht. Nach einem vollständigen aufsteigenden Durchlauf steht der größte Wert am Ende.</p><div class=\"code-block\"><span class=\"code-label\">Beispiel</span><pre>[8, 3, 6, 2]\n→ [3, 8, 6, 2]\n→ [3, 6, 8, 2]\n→ [3, 6, 2, 8]</pre></div><figure class=\"explain-figure\"><img src=\"assets/uml/02_bubble.svg\" alt=\"UML-Schaubild zu Bubble Sort\"><figcaption>Bubble Sort arbeitet mit wiederholten Nachbarvergleichen.</figcaption></figure></div>\n<div class=\"content-card\"><h2>2. Selection Sort</h2><p><strong>Selection Sort</strong> sucht im noch unsortierten Bereich das kleinste Element und setzt es an die nächste freie Position. Für absteigende Sortierung wird entsprechend das größte Element ausgewählt.</p><div class=\"code-block\"><span class=\"code-label\">Beispiel</span><pre>[8, 3, 6, 2]\nkleinstes Element: 2\n→ 2 an Position 0 setzen</pre></div><figure class=\"explain-figure\"><img src=\"assets/uml/03_selection.svg\" alt=\"UML-Schaubild zu Selection Sort\"><figcaption>Selection Sort wählt gezielt ein Extremum aus dem noch unsortierten Bereich.</figcaption></figure></div>\n<div class=\"content-card\"><h2>3. Parallele Daten mitdenken</h2><p>Werden Preise sortiert, dürfen zugehörige Namen oder Artikelnummern nicht ihre Zuordnung verlieren. Bei <strong>parallelen Listen</strong> müssen zusammengehörige Werte gemeinsam vertauscht werden.</p></div><div class=\"content-card\"><h2>4. Algorithmen als Funktionen verwenden</h2><p>Beide Kursfunktionen erstellen mit <code>copy()</code> eine <strong>Kopie</strong> und liefern diese sortiert zurück. Die Originaldaten bleiben unverändert. Andere Bibliotheken können direkt in der Originalliste sortieren; lesen Sie deren Dokumentation.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def bubble_sort(werte):\n    a = werte.copy()\n    for i in range(len(a) - 1):\n        for j in range(len(a) - 1 - i):\n            if a[j] &gt; a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n    return a\n\ndef selection_sort(werte):\n    a = werte.copy()\n    for i in range(len(a) - 1):\n        m = i\n        for j in range(i + 1, len(a)):\n            if a[j] &lt; a[m]:\n                m = j\n        a[i], a[m] = a[m], a[i]\n    return a\n</pre></div><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>preise = [8, 3, 5]\nsortiert = bubble_sort(preise)\nprint(sortiert)  # [3, 5, 8]\nprint(preise)   # [8, 3, 5]</pre></div><p>Ein <strong>Modul</strong> ist eine Python-Datei mit wiederverwendbarem Code. Ein <strong>Paket</strong> bündelt importierbaren Code und kann über eine Paketverwaltung installiert werden.</p><p><a href=\"material/kiosk_algorithmen.py\" download>kiosk_algorithmen.py herunterladen</a>. Speichern Sie die Datei im selben Ordner wie Ihr Hauptprogramm. Geben Sie dem Hauptprogramm einen anderen Namen, z. B. <code>kiosk_test.py</code>.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>from kiosk_algorithmen import bubble_sort, selection_sort, binaere_suche\nwerte = bubble_sort([42, 17, 91, 25])\nprint(binaere_suche(werte, 42))  # 2</pre></div><div id=\"sort-demo\"></div></div><div class=\"content-card\"><h2>5. Pakete in Thonny installieren</h2><p>Das Kursmodul funktioniert ohne Installation. Optional können Sie mit Zustimmung Ihrer Lehrkraft ein externes Paket ausprobieren.</p><ol><li>Starten Sie Thonny auf dem Computer. Prüfen Sie den verwendeten Python-Interpreter (Python 3.9 oder neuer für das Beispiel).</li><li>Öffnen Sie <strong>Werkzeuge → Pakete verwalten</strong> (Tools → Manage packages).</li><li>Suchen Sie nach <code>sorting-techniques</code>. Prüfen Sie, ob es das beabsichtigte und freigegebene Paket ist, und wählen Sie Installieren.</li><li>Testen Sie den Import in einem neuen Programm. Der Installationsname enthält einen Bindestrich, der Importname einen Unterstrich.</li></ol><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>from sorting_techniques import bubble_sort\nwerte = [15, 3, 11]\nprint(bubble_sort(werte))  # [3, 11, 15]</pre></div><p>Bei ModuleNotFoundError kontrollieren Sie Paketname, Interpreter und Installation. Alternativ verwenden Sie das mitgelieferte Kursmodul. Auf dem Handy bearbeiten Sie die Kursaufgaben im Browser; die Installation in Thonny erfolgt auf einem geeigneten Computer.</p><p>Weiterlesen: <a href=\"https://github.com/thonny/thonny/wiki/InstallingPackages\" target=\"_blank\" rel=\"noopener\">Thonny-Paketverwaltung</a> · <a href=\"https://pypi.org/project/sorting-techniques/\" target=\"_blank\" rel=\"noopener\">Paketdokumentation</a>.</p></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte: Sortieren</h2><table class=\"data-table\"><tr><th>Verfahren</th><th>Kernidee</th></tr><tr><td>Bubble Sort</td><td>Benachbarte Werte vergleichen und bei Bedarf vertauschen</td></tr><tr><td>Selection Sort</td><td>Kleinstes/größtes Element im Restbereich suchen und nach vorne setzen</td></tr></table><p><strong>Aufsteigend:</strong> klein → groß. <strong>Absteigend:</strong> groß → klein.</p><p>Bei parallelen Listen müssen alle zusammengehörigen Werte bei einem Tausch synchron verschoben werden.</p></div><div class=\"content-card\"><h2>Funktionen und Modul</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>from kiosk_algorithmen import bubble_sort, selection_sort, binaere_suche\nwerte = [6, 2, 4]\na = bubble_sort(werte)\nb = selection_sort(werte)\nprint(binaere_suche(a, 4))</pre></div><p><a href=\"material/kiosk_algorithmen.py\" download>Python-Modul herunterladen</a>.</p></div>",
    "tasks": [
      {
        "id": "4-e1",
        "level": "entry",
        "title": "Sortierbegriffe erkennen",
        "xp": 10,
        "type": "multi",
        "prompt": "Welche Aussagen sind richtig?",
        "options": [
          "Aufsteigend bedeutet beispielsweise 2, 4, 7, 9.",
          "Absteigend bedeutet beispielsweise 9, 7, 4, 2.",
          "Sortieren verändert grundsätzlich die Werte selbst.",
          "Vor dem Sortieren sollte das Sortierkriterium feststehen."
        ],
        "correct": [
          0,
          1,
          3
        ],
        "hint": "Sortieren verändert die Reihenfolge, nicht die inhaltlichen Zahlenwerte.",
        "explanation": "Sortieren ordnet vorhandene Werte nach Kriterium und Richtung."
      },
      {
        "id": "4-e2",
        "level": "entry",
        "title": "Verfahren zuordnen",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie das Merkmal dem passenden Sortierverfahren zu.",
        "categories": [
          "Bubble Sort",
          "Selection Sort"
        ],
        "items": [
          [
            "Benachbarte Elemente vergleichen",
            "Bubble Sort"
          ],
          [
            "Kleinstes Element im unsortierten Rest suchen",
            "Selection Sort"
          ],
          [
            "Bei falscher Nachbarreihenfolge vertauschen",
            "Bubble Sort"
          ],
          [
            "Ausgewähltes Extremum an die nächste freie Position setzen",
            "Selection Sort"
          ]
        ],
        "hint": "Bubble = Nachbarn; Selection = auswählen.",
        "explanation": "Die beiden Verfahren unterscheiden sich vor allem in der Art, wie die nächste richtige Position entsteht."
      },
      {
        "id": "4-e12",
        "level": "entry",
        "title": "Bubble-Vergleich",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Elemente vergleicht Bubble Sort in einem inneren Schritt?",
        "explanation": "Bubble Sort vergleicht Nachbarn.",
        "hint": "Denken Sie an j und j+1.",
        "options": [
          "Zwei benachbarte",
          "Immer erstes und letztes",
          "Zwei zufällige",
          "Nur das Minimum und Maximum"
        ],
        "correct": 0
      },
      {
        "id": "4-e13",
        "level": "entry",
        "title": "Selection-Auswahl",
        "xp": 10,
        "type": "single",
        "prompt": "Was sucht Selection Sort für eine aufsteigende Sortierung im unsortierten Rest?",
        "explanation": "Das Minimum des Restbereichs wird ausgewählt.",
        "hint": "Welche Zahl soll an die nächste freie Position?",
        "options": [
          "Den größten Index",
          "Das kleinste Element",
          "Einen zufälligen Wert",
          "Den Durchschnitt"
        ],
        "correct": 1
      },
      {
        "id": "4-e14",
        "level": "entry",
        "title": "Sortierrichtung",
        "xp": 10,
        "type": "single",
        "prompt": "Bei aufsteigender Sortierung gilt bei jedem Nachbarpaar links <= rechts.",
        "explanation": "Die Werte werden von klein nach groß geordnet.",
        "hint": "Gleiche Werte sind erlaubt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0
      },
      {
        "id": "4-e15",
        "level": "entry",
        "title": "Funktionsaufruf",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Zeile ruft eine Funktion bubble_sort mit der Liste preise auf und speichert ihr Ergebnis?",
        "explanation": "Klammern übergeben die Liste als Argument.",
        "hint": "Achten Sie auf Zuweisung und Aufruf.",
        "options": [
          "bubble_sort = preise",
          "ergebnis = bubble_sort(preise)",
          "def bubble_sort(preise)",
          "import preise"
        ],
        "correct": 1
      },
      {
        "id": "4-e16",
        "level": "entry",
        "title": "Import",
        "xp": 10,
        "type": "single",
        "prompt": "Eine Datei kiosk_algorithmen.py im selben Ordner kann als Modul importiert werden.",
        "explanation": "Python kann Funktionen aus einer solchen Datei importieren.",
        "hint": "Modulname ohne .py verwenden.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0
      },
      {
        "id": "4-e17",
        "level": "entry",
        "title": "Rückgabewert",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Anweisung liefert das Ergebnis einer Funktion an die aufrufende Stelle?",
        "explanation": "return gibt einen Wert zurück.",
        "hint": "Ausgeben und zurückgeben sind nicht identisch.",
        "options": [
          "print",
          "return",
          "import",
          "range"
        ],
        "correct": 1
      },
      {
        "id": "4-e18",
        "level": "entry",
        "title": "Python-Werkzeuge",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie zu.",
        "explanation": "Die Zuordnung folgt aus den beschriebenen Eigenschaften.",
        "hint": "Jeder Ausdruck hat eine andere Rolle.",
        "items": [
          [
            "def",
            "Funktion definieren"
          ],
          [
            "return",
            "Ergebnis zurückgeben"
          ],
          [
            "from … import …",
            "Funktion importieren"
          ],
          [
            "funktion(liste)",
            "Funktion aufrufen"
          ]
        ],
        "categories": [
          "Funktion definieren",
          "Ergebnis zurückgeben",
          "Funktion importieren",
          "Funktion aufrufen"
        ]
      },
      {
        "id": "4-e19",
        "level": "entry",
        "title": "Parallele Listen",
        "xp": 10,
        "type": "single",
        "prompt": "Wenn nur die Preisliste sortiert wird, bleiben zugehörige Produktnamen an ihren ursprünglichen Positionen und können falsch zugeordnet werden.",
        "explanation": "Die Indexverbindung geht verloren, wenn nur eine Liste umgeordnet wird.",
        "hint": "Denken Sie an die gemeinsame Position.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0
      },
      {
        "id": "4-t1",
        "level": "training",
        "title": "Ersten Bubble-Durchlauf ordnen",
        "xp": 20,
        "type": "order",
        "prompt": "Sortieren Sie [8, 3, 6, 2] aufsteigend. Bringen Sie die Zustände des ersten vollständigen Bubble-Sort-Durchlaufs in die richtige Reihenfolge.",
        "items": [
          "[3, 8, 6, 2]",
          "[3, 6, 8, 2]",
          "[3, 6, 2, 8]"
        ],
        "hint": "Vergleichen Sie nacheinander die Paare 8/3, 8/6 und 8/2.",
        "explanation": "Der Wert 8 wandert durch drei Nachbarvergleiche schrittweise an das Listenende."
      },
      {
        "id": "4-t2",
        "level": "training",
        "title": "Selection-Schritt nachvollziehen",
        "xp": 20,
        "type": "single",
        "prompt": "Gegeben ist [8, 3, 6, 2]. Was passiert beim ersten Schritt von Selection Sort für aufsteigende Reihenfolge?",
        "options": [
          "8 bleibt an Position 0, weil es zuerst steht.",
          "2 wird als kleinster Wert gewählt und an Position 0 gesetzt.",
          "6 wird mit 3 vertauscht.",
          "Die Liste wird von rechts nach links ausgegeben."
        ],
        "correct": 1,
        "hint": "Selection Sort sucht im noch unsortierten Bereich das kleinste Element.",
        "explanation": "Im gesamten Ausgangsbereich ist 2 das Minimum und gehört an die erste Position."
      },
      {
        "id": "4-t3",
        "level": "training",
        "title": "Sortierkriterium im Betrieb wählen",
        "xp": 20,
        "type": "mapping",
        "prompt": "Ordnen Sie die betriebliche Zielsetzung der passenden Sortierrichtung zu.",
        "categories": [
          "aufsteigend",
          "absteigend"
        ],
        "items": [
          [
            "Günstigstes Lieferangebot soll zuerst stehen",
            "aufsteigend"
          ],
          [
            "Höchster Jahresverbrauchswert soll zuerst stehen",
            "absteigend"
          ],
          [
            "Kleinster Preis soll zuerst stehen",
            "aufsteigend"
          ],
          [
            "Größter Kennzahlenwert soll zuerst stehen",
            "absteigend"
          ]
        ],
        "hint": "Fragen Sie, ob kleine oder große Werte vorne stehen sollen.",
        "explanation": "Das fachliche Ziel bestimmt die Sortierrichtung."
      },
      {
        "id": "4-t4",
        "level": "training",
        "title": "Sortierfunktion anwenden",
        "xp": 20,
        "type": "code",
        "prompt": "Eine vorbereitete Funktion bubble_sort(werte) liefert eine aufsteigend sortierte Kopie. Sortieren Sie preise = [3.20, 1.80, 2.50, 2.10] und geben Sie das Ergebnis aus.",
        "starter": "preise = [3.20, 1.80, 2.50, 2.10]\n# Importieren Sie die Funktion oder definieren Sie sie zuerst.\n",
        "required": [],
        "normalizeCode": true,
        "hint": "Speichern Sie den Rückgabewert der Funktion in einer neuen Variablen.",
        "explanation": "Die sortierte Reihenfolge lautet [1.8, 2.1, 2.5, 3.2].",
        "solutionCode": "from kiosk_algorithmen import bubble_sort\npreise = [3.20, 1.80, 2.50, 2.10]\nsortiert = bubble_sort(preise)\nprint(sortiert)",
        "bonus": true,
        "manual": true
      },
      {
        "id": "4-t14",
        "level": "training",
        "title": "Bubble: erster Durchlauf",
        "xp": 20,
        "type": "textExact",
        "prompt": "Führen Sie bei [7, 2, 5, 1] genau einen vollständigen Bubble-Durchlauf von links nach rechts aus (aufsteigend). Geben Sie die Liste an.",
        "explanation": "7 wird dreimal nach rechts getauscht.",
        "hint": "Vergleichen Sie nacheinander (0,1), (1,2), (2,3).",
        "answers": [
          "[2, 5, 1, 7]"
        ]
      },
      {
        "id": "4-t15",
        "level": "training",
        "title": "Bubble: zweiter Durchlauf",
        "xp": 20,
        "type": "textExact",
        "prompt": "Nach dem ersten Durchlauf liegt [4, 2, 1, 9] vor. Führen Sie den nächsten Durchlauf im unsortierten Teil mit den Vergleichen (0,1) und (1,2) aus.",
        "explanation": "4 wandert an Index 2, 9 bleibt am Ende.",
        "hint": "Der letzte Platz ist bereits fertig.",
        "answers": [
          "[2, 1, 4, 9]"
        ]
      },
      {
        "id": "4-t16",
        "level": "training",
        "title": "Selection: erstes Minimum",
        "xp": 20,
        "type": "textExact",
        "prompt": "Führen Sie den ersten Selection-Schritt bei [8, 3, 6, 1, 4] aus.",
        "explanation": "Minimum 1 an Index 3 wird mit Index 0 getauscht.",
        "hint": "Nur der abschließende Tausch verändert die Liste.",
        "answers": [
          "[1, 3, 6, 8, 4]"
        ]
      },
      {
        "id": "4-t17",
        "level": "training",
        "title": "Selection: zweiter Schritt",
        "xp": 20,
        "type": "textExact",
        "prompt": "Nach dem ersten Schritt liegt [1, 9, 3, 7, 4] vor. Führen Sie den zweiten Selection-Schritt aus.",
        "explanation": "Im Rest ab Index 1 liegt 3 an Index 2; tauschen Sie mit Index 1.",
        "hint": "Der erste Platz bleibt unverändert.",
        "answers": [
          "[1, 3, 9, 7, 4]"
        ]
      },
      {
        "id": "4-t18",
        "level": "training",
        "title": "Bubble mit gleichen Werten",
        "xp": 20,
        "type": "textExact",
        "prompt": "Sortieren Sie [3, 1, 3, 2] vollständig aufsteigend.",
        "explanation": "Beide Dreien bleiben enthalten.",
        "hint": "Sortieren entfernt keine Duplikate.",
        "answers": [
          "[1, 2, 3, 3]"
        ]
      },
      {
        "id": "4-t19",
        "level": "training",
        "title": "Bubble-Funktion anwenden",
        "xp": 20,
        "type": "code",
        "prompt": "Importieren Sie bubble_sort aus dem Kursmodul kiosk_algorithmen oder übernehmen Sie die Definition aus der Erklärung. Sortieren Sie [19, 4, 11, 8] und geben Sie Ergebnis und ursprüngliche Liste aus.",
        "explanation": "[4, 8, 11, 19] und [19, 4, 11, 8]. Die Kursfunktion erstellt eine Kopie.",
        "hint": "Speichern Sie den Rückgabewert.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort\nbestand = [19, 4, 11, 8]\nergebnis = bubble_sort(bestand)\nprint(ergebnis)\nprint(bestand)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t20",
        "level": "training",
        "title": "Selection-Funktion anwenden",
        "xp": 20,
        "type": "code",
        "prompt": "Importieren Sie selection_sort und sortieren Sie die Tagesverkäufe [27, 16, 35, 12, 16] aufsteigend. Geben Sie die sortierte Liste aus.",
        "explanation": "[12, 16, 16, 27, 35].",
        "hint": "Die Funktion benötigt die Liste als Argument.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import selection_sort\nverkaeufe = [27, 16, 35, 12, 16]\nprint(selection_sort(verkaeufe))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t21",
        "level": "training",
        "title": "Zwei Funktionen vergleichen",
        "xp": 20,
        "type": "code",
        "prompt": "Wenden Sie bubble_sort und selection_sort auf [6, 1, 4, 1] an und prüfen Sie mit ==, ob ihre Rückgaben übereinstimmen.",
        "explanation": "Beide liefern [1, 1, 4, 6]; Vergleich True.",
        "hint": "Beide Funktionen sortieren aufsteigend.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort, selection_sort\nwerte = [6, 1, 4, 1]\na = bubble_sort(werte)\nb = selection_sort(werte)\nprint(a, b)\nprint(a == b)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t22",
        "level": "training",
        "title": "Sortieren und ausgeben",
        "xp": 20,
        "type": "code",
        "prompt": "Sortieren Sie [18, 7, 12, 5] mit Bubble Sort. Geben Sie die sortierten Werte einzeln mit einer for-Schleife aus.",
        "explanation": "Ausgaben: 5, 7, 12, 18.",
        "hint": "Die Rückgabe ist wieder eine Liste.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort\nwerte = bubble_sort([18, 7, 12, 5])\nfor wert in werte:\n    print(wert)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t23",
        "level": "training",
        "title": "Sortieren und filtern",
        "xp": 20,
        "type": "code",
        "prompt": "Sortieren Sie [9, 2, 12, 5, 7] mit Selection Sort. Geben Sie anschließend alle Werte unter 8 aus.",
        "explanation": "2, 5 und 7.",
        "hint": "Verknüpfen Sie Sortierfunktion und Bedingung.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import selection_sort\nwerte = selection_sort([9, 2, 12, 5, 7])\nfor wert in werte:\n    if wert < 8:\n        print(wert)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t24",
        "level": "training",
        "title": "Sortieren und binär suchen",
        "xp": 20,
        "type": "code",
        "prompt": "Sortieren Sie [42, 17, 91, 25] mit bubble_sort und suchen Sie anschließend 42 binär. Geben Sie die sortierte Liste und den Trefferindex aus.",
        "explanation": "[17, 25, 42, 91], Index 2 in der sortierten Liste.",
        "hint": "Die Reihenfolge muss vor der binären Suche stimmen.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort, binaere_suche\nwerte = bubble_sort([42, 17, 91, 25])\nprint(werte)\nprint(binaere_suche(werte, 42))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t25",
        "level": "training",
        "title": "Sortierte Grenzwerte",
        "xp": 20,
        "type": "code",
        "prompt": "Sortieren Sie [3, 11, 7, 2, 6] mit selection_sort. Geben Sie danach den kleinsten und größten Wert über Indizes aus.",
        "explanation": "2 und 11.",
        "hint": "In aufsteigender Reihenfolge stehen die Extremwerte außen.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import selection_sort\nwerte = selection_sort([3, 11, 7, 2, 6])\nprint(werte[0], werte[-1])",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t26",
        "level": "training",
        "title": "Mehrere Bestandslisten",
        "xp": 20,
        "type": "code",
        "prompt": "Sortieren Sie die drei Listen [7, 3], [9, 1, 5] und [4] mit einer Schleife und bubble_sort. Geben Sie jeweils das Ergebnis aus.",
        "explanation": "[3, 7], [1, 5, 9], [4].",
        "hint": "Jede Schleifenvariable ist hier selbst eine Liste.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort\nlisten = [[7, 3], [9, 1, 5], [4]]\nfor liste in listen:\n    print(bubble_sort(liste))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t27",
        "level": "training",
        "title": "Thonny: Paket installieren",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie die Schritte für ein freigegebenes externes Python-Paket.",
        "explanation": "Zunächst installieren, anschließend den Import testen.",
        "hint": "Installation und Import sind getrennte Schritte.",
        "items": [
          "Werkzeuge / Tools öffnen",
          "Pakete verwalten / Manage packages wählen",
          "Paketnamen suchen und korrektes Paket auswählen",
          "Installation ausführen",
          "Import in Python testen"
        ],
        "shuffled": [
          "Pakete verwalten / Manage packages wählen",
          "Paketnamen suchen und korrektes Paket auswählen",
          "Installation ausführen",
          "Import in Python testen",
          "Werkzeuge / Tools öffnen"
        ]
      },
      {
        "id": "4-t28",
        "level": "training",
        "title": "Modulfehler diagnostizieren",
        "xp": 20,
        "type": "single",
        "prompt": "from kiosk_algorithmen import bubble_sort meldet ModuleNotFoundError. Was prüfen Sie zuerst?",
        "explanation": "Der Interpreter kann das Modul nicht finden.",
        "hint": "Die Meldung entsteht vor der Sortierung.",
        "options": [
          "Ob das Modul im Programmordner liegt oder im verwendeten Interpreter installiert ist.",
          "Ob die Liste aufsteigend sortiert ist.",
          "Ob der Index 0 existiert.",
          "Ob print groß geschrieben wurde."
        ],
        "correct": 0
      },
      {
        "id": "4-t29",
        "level": "training",
        "title": "Eigenes Modul nutzen",
        "xp": 20,
        "type": "code",
        "prompt": "Speichern Sie die bereitgestellte Datei kiosk_algorithmen.py neben Ihrem Hauptprogramm. Schreiben Sie das Hauptprogramm: Importieren Sie selection_sort und sortieren Sie [13, 6, 2].",
        "explanation": "[2, 6, 13]. Das Hauptprogramm muss nicht die ganze Funktion enthalten.",
        "hint": "Importieren Sie ohne Dateiendung .py.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import selection_sort\nprint(selection_sort([13, 6, 2]))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-t30",
        "level": "training",
        "title": "Externes Paket (optional)",
        "xp": 20,
        "type": "code",
        "prompt": "Nach Freigabe und Installation von sorting-techniques: Importieren Sie bubble_sort daraus und sortieren Sie [15, 3, 11]. Geben Sie das Ergebnis aus. Alternativ verwenden Sie das Kursmodul und dokumentieren den geänderten Import.",
        "explanation": "[3, 11, 15]. Alternativ: from kiosk_algorithmen import bubble_sort.",
        "hint": "Installationsname und Importname unterscheiden sich durch Bindestrich/Unterstrich.",
        "starter": "",
        "solutionCode": "from sorting_techniques import bubble_sort\nprint(bubble_sort([15, 3, 11]))",
        "manual": true,
        "bonus": true,
        "required": []
      },
      {
        "id": "4-c1",
        "level": "challenge",
        "title": "Parallele Listen beim Sortieren erklären",
        "xp": 30,
        "type": "text",
        "prompt": "Der Kiosk speichert produktnamen und preise in zwei parallelen Listen. Erklären Sie, warum es fachlich falsch wäre, nur die Preisliste zu sortieren. Beschreiben Sie, was bei einem Tausch stattdessen passieren muss.",
        "multiline": true,
        "hint": "Denken Sie an die Bedeutung desselben Index in beiden Listen.",
        "explanation": "Ein Preis muss seinem Produkt zugeordnet bleiben; deshalb müssen zusammengehörige Werte gemeinsam vertauscht werden.",
        "selfCheckSolution": "Nur die Preisliste zu sortieren würde die Zuordnung zwischen Produkt und Preis zerstören. Wenn zwei Preispositionen vertauscht werden, müssen deshalb die Produktnamen an denselben beiden Indizes ebenfalls vertauscht werden. So bezeichnet jeder Index weiterhin denselben vollständigen Datensatz."
      },
      {
        "id": "4-c2",
        "level": "challenge",
        "title": "Suchen und Sortieren verbinden",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Betrieb besitzt eine große ungeordnete Liste von Artikelnummern und möchte künftig sehr häufig danach suchen. Entwickeln Sie eine sinnvolle Vorgehensweise aus Sortieren und Suchen und begründen Sie, warum diese Kombination geeignet sein kann.",
        "multiline": true,
        "hint": "Überlegen Sie, welche Voraussetzung die binäre Suche hat und warum sich einmaliger Vorbereitungsaufwand bei häufigen Suchen lohnen kann.",
        "explanation": "Eine mögliche Strategie ist: Liste einmal aufsteigend sortieren und anschließend wiederholt binär suchen.",
        "selfCheckSolution": "Eine sinnvolle Vorgehensweise ist, die Artikelnummern zunächst aufsteigend zu sortieren und die sortierte Reihenfolge anschließend beizubehalten. Danach können die häufigen Suchanfragen mit der binären Suche durchgeführt werden. Die einmalige Sortierung schafft die notwendige Voraussetzung; bei vielen späteren Suchen kann das wiederholte Halbieren des Suchbereichs gegenüber einer jedes Mal linearen Suche vorteilhaft sein.",
        "bonus": true
      },
      {
        "id": "4-c12",
        "level": "challenge",
        "title": "Kopie und Seiteneffekt",
        "xp": 30,
        "type": "text",
        "prompt": "Warum speichert man im Kurs ergebnis = bubble_sort(werte), statt lediglich bubble_sort(werte) aufzurufen? Erklären Sie den Unterschied zur In-place-Sortierung.",
        "explanation": "Die Kursfunktion sortiert eine Kopie und liefert diese mit return. Ohne Zuweisung wird die Rückgabe verworfen. Bei einer In-place-Funktion wird die übergebene Liste selbst geändert; der Rückgabewert hängt von der Funktion ab.",
        "hint": "Prüfen Sie den Vertrag der Funktion.",
        "selfCheckSolution": "Die Kursfunktion sortiert eine Kopie und liefert diese mit return. Ohne Zuweisung wird die Rückgabe verworfen. Bei einer In-place-Funktion wird die übergebene Liste selbst geändert; der Rückgabewert hängt von der Funktion ab.",
        "bonus": false
      },
      {
        "id": "4-c13",
        "level": "challenge",
        "title": "Bubble Sort selbst entwickeln",
        "xp": 30,
        "type": "code",
        "prompt": "Implementieren Sie Bubble Sort als Funktion, die eine Kopie sortiert und zurückgibt. Testen Sie [5, 1, 4, 1] sowie [].",
        "explanation": "[1, 1, 4, 5] und [].",
        "hint": "Die innere Schleife endet vor dem bereits sortierten Ende.",
        "starter": "",
        "solutionCode": "def bubble_sort(werte):\n    a = werte.copy()\n    for i in range(len(a)-1):\n        for j in range(len(a)-1-i):\n            if a[j] > a[j+1]:\n                a[j], a[j+1] = a[j+1], a[j]\n    return a\nprint(bubble_sort([5, 1, 4, 1]))\nprint(bubble_sort([]))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-c14",
        "level": "challenge",
        "title": "Selection Sort selbst entwickeln",
        "xp": 30,
        "type": "code",
        "prompt": "Implementieren Sie Selection Sort als Funktion mit Kopie. Testen Sie [8, 2, 5, 2] und [7].",
        "explanation": "[2, 2, 5, 8] und [7].",
        "hint": "Merken Sie den Index des kleinsten Restwerts.",
        "starter": "",
        "solutionCode": "def selection_sort(werte):\n    a = werte.copy()\n    for i in range(len(a)-1):\n        m = i\n        for j in range(i+1, len(a)):\n            if a[j] < a[m]:\n                m = j\n        a[i], a[m] = a[m], a[i]\n    return a\nprint(selection_sort([8, 2, 5, 2]))\nprint(selection_sort([7]))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-c15",
        "level": "challenge",
        "title": "Sortieren und Originalposition",
        "xp": 30,
        "type": "code",
        "prompt": "Gegeben sind nummern = [70, 20, 50, 10]. Sortieren Sie per Selection Sort, suchen Sie 70 binär in der neuen Liste und linear in der alten Liste. Erklären Sie die unterschiedlichen Positionen im Kommentar.",
        "explanation": "Sortiert: Index 3; ursprünglich: Index 0. Indizes beziehen sich auf unterschiedliche Listen.",
        "hint": "Ein Index gehört immer zu einer konkreten Liste.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import selection_sort, binaere_suche, lineare_suche\nnummern = [70, 20, 50, 10]\nsortiert = selection_sort(nummern)\nprint(binaere_suche(sortiert, 70))\nprint(lineare_suche(nummern, 70))\n# 70 steht sortiert an Index 3 und ursprünglich an Index 0.",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-c16",
        "level": "challenge",
        "title": "Parallele Listen gemeinsam sortieren",
        "xp": 30,
        "type": "code",
        "prompt": "Sortieren Sie preise = [4, 2, 3] und namen = [\"Eis\", \"Wasser\", \"Saft\"] mit Bubble Sort nach Preis. Tauschen Sie bei jedem Preistausch auch die Namen.",
        "explanation": "[2, 3, 4] und [\"Wasser\", \"Saft\", \"Eis\"].",
        "hint": "Tauschen Sie beide Paare an identischen Indizes.",
        "starter": "",
        "solutionCode": "preise = [4, 2, 3]\nnamen = [\"Eis\", \"Wasser\", \"Saft\"]\nfor i in range(len(preise)-1):\n    for j in range(len(preise)-1-i):\n        if preise[j] > preise[j+1]:\n            preise[j], preise[j+1] = preise[j+1], preise[j]\n            namen[j], namen[j+1] = namen[j+1], namen[j]\nprint(preise, namen)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-c17",
        "level": "challenge",
        "title": "Algorithmen vergleichen",
        "xp": 30,
        "type": "text",
        "prompt": "Bei der Liste [2, 4, 6, 8] vergleichen beide Verfahren Werte. Erklären Sie, warum die hier gezeigte Bubble-Version keine Tausche benötigt, aber trotzdem Vergleiche ausführt. Wie könnte man vorzeitig abbrechen?",
        "explanation": "Jedes Nachbarpaar ist bereits geordnet, daher kein Tausch. Die gezeigten Schleifen laufen trotzdem. Eine Variable getauscht, die je Durchlauf False startet und bei einem Tausch True wird, ermöglicht den Abbruch nach einem Durchlauf ohne Tausch.",
        "hint": "Ein Vergleich führt nicht zwingend zu einem Tausch.",
        "selfCheckSolution": "Jedes Nachbarpaar ist bereits geordnet, daher kein Tausch. Die gezeigten Schleifen laufen trotzdem. Eine Variable getauscht, die je Durchlauf False startet und bei einem Tausch True wird, ermöglicht den Abbruch nach einem Durchlauf ohne Tausch.",
        "bonus": false
      },
      {
        "id": "4-c18",
        "level": "challenge",
        "title": "Testfälle für Sortierfunktionen",
        "xp": 30,
        "type": "code",
        "prompt": "Testen Sie bubble_sort und selection_sort mit [], [8], [2,2,1], [1,2,3] und [3,2,1]. Vergleichen Sie jede Rückgabe mit sorted(liste) und geben Sie die Prüfergebnisse aus.",
        "explanation": "Fünf Zeilen True True. sorted dient hier nur als Referenz.",
        "hint": "Testen Sie Randfälle und Wiederholungen.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort, selection_sort\nfor liste in [[], [8], [2,2,1], [1,2,3], [3,2,1]]:\n    erwartet = sorted(liste)\n    print(bubble_sort(liste) == erwartet, selection_sort(liste) == erwartet)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "4-c19",
        "level": "challenge",
        "title": "Bonus: Kiosk-Auswertung verknüpfen",
        "xp": 30,
        "type": "code",
        "prompt": "Sortieren Sie [22, 5, 13, 8, 5] mit Bubble Sort. Sammeln Sie alle Bestände unter 10 in einer neuen Liste, berechnen Sie deren Summe und suchen Sie 13 binär in der sortierten Gesamtliste.",
        "explanation": "[5, 5, 8, 13, 22]; [5, 5, 8]; 18; Index 3.",
        "hint": "Sortieren, filtern, summieren und suchen sind getrennte Schritte.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort, binaere_suche\nwerte = bubble_sort([22, 5, 13, 8, 5])\nknapp = []\nsumme = 0\nfor wert in werte:\n    if wert < 10:\n        knapp.append(wert)\n        summe += wert\nprint(werte, knapp, summe, binaere_suche(werte, 13))",
        "manual": true,
        "bonus": true,
        "required": []
      }
    ]
  },
  "5": {
    "id": 5,
    "icon": "🏆",
    "title": "Abschlusstest",
    "subtitle": "Kompetenzen verknüpfen",
    "description": "Prüfen Sie Ihre Kenntnisse aus allen vier Lernkapiteln.",
    "tags": [
      "Listen",
      "Schleifen",
      "Suchen",
      "Sortieren"
    ],
    "intro": "<div class=\"content-card\"><h2>Abschlussmission</h2><p>Bearbeiten Sie die Aufgaben zunächst ohne Hinweise und vergleichen Sie danach Ihre Ergebnisse. Programmieraufgaben werden in Thonny ausgeführt und anhand der Musterlösung selbst geprüft. Der Test dient der Selbstkontrolle, nicht einer beaufsichtigten Leistungsbewertung.</p><button class=\"button primary\" onclick=\"currentTab='tasks';renderChapter()\">Test öffnen</button></div>",
    "toolcard": "<div class=\"content-card\"><h2>Nach dem Test</h2><p>Nutzen Sie die Kompetenz-Checkliste in der Navigation, um Ihre nächsten Übungsschritte zu planen.</p></div>",
    "tasks": [
      {
        "id": "5-e10",
        "level": "entry",
        "title": "Listenindex",
        "xp": 10,
        "type": "single",
        "prompt": "Welchen Index hat das dritte Element?",
        "explanation": "Indizes starten bei 0.",
        "hint": "Zählen Sie ab null.",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 1
      },
      {
        "id": "5-e11",
        "level": "entry",
        "title": "Suchvoraussetzung",
        "xp": 10,
        "type": "single",
        "prompt": "Eine aufsteigend sortierte Liste ist Voraussetzung für die hier gezeigte binäre Suche.",
        "explanation": "Nur dann lässt sich eine Hälfte begründet ausschließen.",
        "hint": "Denken Sie an die mittlere Position.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0
      },
      {
        "id": "5-e12",
        "level": "entry",
        "title": "Sortierprinzip",
        "xp": 10,
        "type": "single",
        "prompt": "Welches Verfahren sucht das Minimum im unsortierten Rest?",
        "explanation": "Selection Sort wählt das Minimum.",
        "hint": "Welche Methode wählt gezielt aus?",
        "options": [
          "Lineare Suche",
          "Bubble Sort",
          "Selection Sort",
          "Binäre Suche"
        ],
        "correct": 2
      },
      {
        "id": "5-t10",
        "level": "training",
        "title": "Liste aktualisieren",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Ausgabe entsteht?\na = [5, 8, 1]\na[2] = 9\na.append(4)\nprint(a)",
        "explanation": "Index 2 wird ersetzt, 4 angehängt.",
        "hint": "Bearbeiten Sie die Zeilen nacheinander.",
        "answers": [
          "[5, 8, 9, 4]"
        ]
      },
      {
        "id": "5-t11",
        "level": "training",
        "title": "Schleifenauswertung",
        "xp": 20,
        "type": "code",
        "prompt": "Zählen Sie in [11, 3, 14, 6, 2] alle Werte unter 7 und geben Sie die Anzahl aus.",
        "explanation": "3 Treffer.",
        "hint": "Zähler vor der Schleife initialisieren.",
        "starter": "",
        "solutionCode": "werte = [11, 3, 14, 6, 2]\nanzahl = 0\nfor wert in werte:\n    if wert < 7:\n        anzahl += 1\nprint(anzahl)",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "5-t12",
        "level": "training",
        "title": "Binärer Trace",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Indizes werden bei der binären Suche nach 2 in [2, 5, 7, 9, 11] geprüft? Geben Sie eine Python-Liste an.",
        "explanation": "Mitte 2 (7), danach Mitte 0 (2).",
        "hint": "Berechnen Sie die neue rechte Grenze.",
        "answers": [
          "[2, 0]"
        ]
      },
      {
        "id": "5-t13",
        "level": "training",
        "title": "Bubble-Durchlauf",
        "xp": 20,
        "type": "textExact",
        "prompt": "Führen Sie einen vollständigen Bubble-Durchlauf auf [9, 3, 7, 2] aus.",
        "explanation": "9 wandert nach rechts.",
        "hint": "Vergleichen Sie die benachbarten Paare.",
        "answers": [
          "[3, 7, 2, 9]"
        ]
      },
      {
        "id": "5-t14",
        "level": "training",
        "title": "Funktion importieren",
        "xp": 20,
        "type": "code",
        "prompt": "Importieren Sie selection_sort aus kiosk_algorithmen und sortieren Sie [8, 4, 10, 2].",
        "explanation": "[2, 4, 8, 10].",
        "hint": "Importname ohne .py.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import selection_sort\nprint(selection_sort([8, 4, 10, 2]))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "5-t15",
        "level": "training",
        "title": "Suche und Ausgabe",
        "xp": 20,
        "type": "code",
        "prompt": "Suchen Sie 12 in [7, 12, 9] linear und geben Sie den Index aus.",
        "explanation": "Index 1.",
        "hint": "Liste und Zielwert übergeben.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import lineare_suche\nprint(lineare_suche([7, 12, 9], 12))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "5-c10",
        "level": "challenge",
        "title": "Fehlerdiagnose",
        "xp": 30,
        "type": "text",
        "prompt": "Erklären Sie, warum bei zwei parallelen Listen (Produktname und Preis) das alleinige Sortieren der Preise problematisch ist. Beschreiben Sie eine Lösung.",
        "explanation": "Der gleiche Index verbindet Name und Preis. Nur Preise umzuordnen zerstört die Zuordnung. Tauschen Sie die Namen bei jedem Preistausch mit oder sortieren Sie zusammengehörige Datensätze als Einheit.",
        "hint": "Denken Sie an die Bedeutung des Index.",
        "selfCheckSolution": "Der gleiche Index verbindet Name und Preis. Nur Preise umzuordnen zerstört die Zuordnung. Tauschen Sie die Namen bei jedem Preistausch mit oder sortieren Sie zusammengehörige Datensätze als Einheit.",
        "bonus": false
      },
      {
        "id": "5-c11",
        "level": "challenge",
        "title": "Gesamtmission",
        "xp": 30,
        "type": "code",
        "prompt": "Sortieren Sie [24, 8, 13, 3] mit einer Kursfunktion. Geben Sie die Bestände unter 10 per Schleife aus und suchen Sie 13 binär.",
        "explanation": "Ausgaben 3, 8, 2.",
        "hint": "Die Suche bezieht sich auf die sortierte Liste.",
        "starter": "",
        "solutionCode": "from kiosk_algorithmen import bubble_sort, binaere_suche\nwerte = bubble_sort([24, 8, 13, 3])\nfor wert in werte:\n    if wert < 10:\n        print(wert)\nprint(binaere_suche(werte, 13))",
        "manual": true,
        "bonus": false,
        "required": []
      },
      {
        "id": "5-c12",
        "level": "challenge",
        "title": "Bonus: Teststrategie",
        "xp": 30,
        "type": "text",
        "prompt": "Nennen Sie vier sinnvolle Testfälle für eine Sortierfunktion und geben Sie jeweils das erwartete Ergebnis an. Begründen Sie Ihre Auswahl.",
        "explanation": "Beispielsweise [] → [], [5] → [5], [3,1,3] → [1,3,3], [3,2,1] → [1,2,3]. Diese Fälle prüfen leere Liste, Einzelelement, Duplikate und umgekehrte Reihenfolge.",
        "hint": "Prüfen Sie typische Randfälle.",
        "selfCheckSolution": "Beispielsweise [] → [], [5] → [5], [3,1,3] → [1,3,3], [3,2,1] → [1,2,3]. Diese Fälle prüfen leere Liste, Einzelelement, Duplikate und umgekehrte Reihenfolge.",
        "bonus": true
      }
    ]
  }
};
Object.values(chapters).forEach(ch=>ch.tasks.forEach(t=>{t.afb=t.level==="entry"?1:t.level==="training"?2:3;}));

const levelNames = {
  entry: { label: "AFB 1 · Einstieg", icon: "🌊", className: "level-entry" },
  training: { label: "AFB 2 · Training", icon: "🏋️", className: "level-training" },
  challenge: { label: "AFB 3 · Transfer", icon: "🚀", className: "level-challenge" }
};

const state = loadState();
let currentRoute = "home";
let currentChapter = 1;
let currentTab = "intro";
let currentTaskIndex = 0;
let hintUsed = false;
let solutionViewed = false;
let pendingSolutionTask = null;
let orderState = [];
let orderSource = [];
let umlState = {};
let selectedUmlCard = null;

const view = document.getElementById("view");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("drawerBackdrop");
const profileDialog = document.getElementById("profileDialog");
const solutionConfirmDialog = document.getElementById("solutionConfirmDialog");
const solutionDialog = document.getElementById("solutionDialog");
const toast = document.getElementById("toast");

function defaultState() { return { solved: {}, answers: {}, checklist: {}, xp: 0, badges: {}, shopSpent: 0, inventory: [], equipped: { avatar: "🧑‍💻", pet: "", outfit: "", theme: "default" }, game: { streak: 0, bestStreak: 0, clean: {}, achievements: {} } }; }
function loadState() {
  try { return { ...defaultState(), ...(JSON.parse(localStorage.getItem("sonnenbadProgressListenSuchenSortieren")) || {}) }; }
  catch { return defaultState(); }
}
function saveState() {
  localStorage.setItem("sonnenbadProgressListenSuchenSortieren", JSON.stringify(state));
  refreshStats();
}
function solvedCount(chapterId) { return chapters[chapterId].tasks.filter(t => state.solved[t.id]).length; }
function chapterPercent(chapterId) { return Math.round((solvedCount(chapterId) / chapters[chapterId].tasks.length) * 100); }
function totalTasks() { return Object.values(chapters).reduce((sum, c) => sum + c.tasks.length, 0); }
function totalSolved() { return Object.values(chapters).reduce((sum, ch) => sum + ch.tasks.filter(t => state.solved[t.id]).length, 0); }
function overallPercent() { return Math.round((totalSolved() / totalTasks()) * 100); }

function refreshStats() {
  document.getElementById("xpValue").textContent = state.xp;
  Object.values(chapters).forEach(ch => {
    const el = document.getElementById(`navProgress${ch.id}`);
    if (el) el.textContent = `${chapterPercent(ch.id)}%`;
  });
  updateBadges();
}
function updateBadges() {
  const badges = {
    first: totalSolved() >= 1,
    chapter1: chapterPercent(1) === 100,
    chapter2: chapterPercent(2) === 100,
    chapter3: chapterPercent(3) === 100,
    chapter4: chapterPercent(4) === 100,
    xp500: state.xp >= 500,
    xp1500: state.xp >= 1500,
    course: Object.values(chapters).every(ch => chapterPercent(ch.id) === 100)
  };
  state.badges = badges;
}

function navigate(route) {
  currentRoute = route;
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.toggle("active", btn.dataset.route === route));
  closeDrawer();
  if (route === "home") renderHome();
  const match = route.match(/^chapter-(\d+)$/);
  if (match && chapters[Number(match[1])]) openChapter(Number(match[1]));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  const percent = overallPercent();
  view.innerHTML = `
    <section class="hero"><div><span class="eyebrow">🧺🔎↕️ Python-Lernkurs</span><h1>Listen speichern, finden und ordnen.</h1><p>Vier kompakte Kapitel führen von den Grundlagen der Liste über Auswertungen zu linearem und binärem Suchen sowie Bubble Sort und Selection Sort. Der Kurs enthält ${totalTasks()} interaktive Aufgaben und einen durchgängigen Kiosk-Fall.</p><div class="hero-actions"><button class="button primary" data-start="1">Kurs starten</button><button class="button secondary" data-start="3">Zu Suchen & Sortieren</button></div></div><div class="hero-art" aria-hidden="true"><div class="pool-scene"><span>🧺🔎↕️</span></div></div></section>
    <div class="section-head"><div><h2>Ihre Lernroute</h2><p>Grundlagen, Anwendungen und Transfer – mit vielen Übungen und Transferaufgaben.</p></div><div class="overall-progress"><div class="progress-label"><span>Gesamtfortschritt</span><strong>${percent}%</strong></div><div class="progress"><span style="width:${percent}%"></span></div></div></div>
    <section class="chapter-grid">${Object.values(chapters).map(ch => chapterCard(ch)).join("")}</section>
    <section class="info-strip"><div class="info-item"><span>🎮</span><div><strong>Gamifiziert</strong><small>XP, Serien, Boss-Missionen, Shop, Avatare, Haustiere und Themes.</small></div></div><div class="info-item"><span>🧠</span><div><strong>Faire Selbstkontrolle</strong><small>Längere Begründungen werden von Ihnen selbst mit einer Musterlösung verglichen.</small></div></div><div class="info-item"><span>📱</span><div><strong>Mobil und installierbar</strong><small>Responsive PWA für Android, iPhone, iPad, Windows und macOS.</small></div></div></section>`;
  view.querySelectorAll("[data-start]").forEach(btn => btn.addEventListener("click", () => navigate(`chapter-${btn.dataset.start}`)));
  view.querySelectorAll("[data-open-chapter]").forEach(btn => btn.addEventListener("click", () => navigate(`chapter-${btn.dataset.openChapter}`)));
}
function chapterCard(ch) {
  const percent = chapterPercent(ch.id);
  return `<article class="chapter-card" data-icon="${ch.icon}">
    <div class="chapter-icon">${ch.icon}</div><h3>${ch.id}. ${ch.title}</h3><p>${ch.description}</p>
    <div class="chapter-meta">${ch.tags.map(tag => `<span class="tag">✓ ${tag}</span>`).join("")}</div>
    <div class="chapter-card-footer"><div class="mini-progress">
      <div class="progress-label"><span>${solvedCount(ch.id)} von ${ch.tasks.length} Aufgaben</span><strong>${percent}%</strong></div>
      <div class="progress"><span style="width:${percent}%"></span></div>
    </div><button class="button primary small" data-open-chapter="${ch.id}">${percent ? "Fortsetzen" : "Öffnen"}</button></div>
  </article>`;
}
function openChapter(id) { currentChapter = id; currentTab = "intro"; currentTaskIndex = 0; renderChapter(); }
function renderChapter() {
  const ch = chapters[currentChapter], percent = chapterPercent(currentChapter);
  view.innerHTML = `
    <section class="chapter-header"><div>
      <span class="eyebrow" style="background:#dff7fb;color:#155e75">Kapitel ${ch.id}</span>
      <h1>${ch.title}</h1><p>${ch.subtitle}. ${ch.description}</p>
      <div class="chapter-toolbar"><div class="progress-wrap">
        <div class="progress-label"><span>${solvedCount(ch.id)} von ${ch.tasks.length} Aufgaben gelöst</span><strong>${percent}%</strong></div>
        <div class="progress"><span style="width:${percent}%"></span></div>
      </div></div></div><div class="chapter-badge">${ch.icon}</div>
    </section>
    <div class="tabbar">
      <button class="tab-button ${currentTab === "intro" ? "active" : ""}" data-tab="intro">📖 Erklärung</button>
      <button class="tab-button ${currentTab === "tasks" ? "active" : ""}" data-tab="tasks">🎮 Übungen</button>
      <button class="tab-button ${currentTab === "toolcard" ? "active" : ""}" data-tab="toolcard">🧰 Werkzeugkarte</button>
    </div><section id="chapterBody"></section>`;
  view.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => { currentTab = btn.dataset.tab; renderChapter(); }));
  renderChapterBody();
}
function renderChapterBody() {
  const body = document.getElementById("chapterBody"), ch = chapters[currentChapter];
  if (currentTab === "intro") {
    body.innerHTML = ch.intro + `<div class="content-card"><h2>🎮 Bereit für die Übungen?</h2>
      <div class="level-overview">
        <div class="level-card"><span class="level-icon">🌊</span><h3>Einstieg</h3><p>Syntax erkennen, Abläufe vorhersagen und Begriffe zuordnen.</p></div>
        <div class="level-card"><span class="level-icon">🏋️</span><h3>Training</h3><p>Kurze Programme schreiben und bekannte VBWL-Verfahren automatisieren.</p></div>
        <div class="level-card"><span class="level-icon">🚀</span><h3>Challenge</h3><p>Komplexere Algorithmen entwickeln, prüfen und fachlich auswerten.</p></div>
      </div><button class="button primary" id="startTasks">Übungen starten</button></div>`;
    document.getElementById("startTasks").addEventListener("click", () => {
      currentTab = "tasks"; currentTaskIndex = firstUnsolvedIndex(ch.tasks); renderChapter();
    });
  } else if (currentTab === "tasks") renderTask();
  else body.innerHTML = chapters[currentChapter].toolcard;
}
function firstUnsolvedIndex(tasks) { const i = tasks.findIndex(t => !state.solved[t.id]); return i === -1 ? 0 : i; }

function renderTask() {
  const body = document.getElementById("chapterBody"), ch = chapters[currentChapter], task = ch.tasks[currentTaskIndex], level = levelNames[task.level];
  hintUsed = false; solutionViewed = false; orderState = []; orderSource = []; umlState = {}; selectedUmlCard = null;
  body.innerHTML = `<div class="task-shell"><article class="task-main">
    <div class="task-topline"><span class="level-pill ${level.className}">${level.icon} ${level.label}</span>
    <span class="task-count">Aufgabe ${currentTaskIndex + 1} von ${ch.tasks.length} · ${task.xp} XP</span></div>
    <h2 class="task-title">${task.title}</h2><div class="task-prompt">${formatPrompt(task.prompt)}</div>
    <div class="answer-area" id="answerArea"></div>
    <div class="task-actions">
      <button class="button primary" id="checkAnswer">Antwort prüfen</button>
      <button class="button secondary" id="showHint">💡 Hinweis</button>
      <button class="button solution-button" id="showSolution">👁️ Lösung anzeigen</button>
      <button class="button ghost" id="showTheory">📖 Erklärung öffnen</button>
    </div>
    <div class="feedback" id="feedback"></div>
    <div class="task-nav"><button class="button ghost" id="prevTask" ${currentTaskIndex === 0 ? "disabled" : ""}>← Zurück</button>
    <button class="button ghost" id="nextTask" ${currentTaskIndex === ch.tasks.length - 1 ? "disabled" : ""}>Weiter →</button></div>
    </article><aside class="task-aside"><h3>Kapitel-Fortschritt</h3>
      <div class="progress-label"><span>Gelöst</span><strong>${chapterPercent(ch.id)}%</strong></div>
      <div class="progress"><span style="width:${chapterPercent(ch.id)}%"></span></div>
      <div class="task-dots">${ch.tasks.map((t,i) => `<button class="task-dot ${i === currentTaskIndex ? "current" : ""} ${state.solved[t.id] ? "done" : ""}" data-task-index="${i}">${state.solved[t.id] ? "✓" : i+1}</button>`).join("")}</div>
      <small>Hinweise und angezeigte Lösungen entfernen den Bonus für eine Lösung ohne Hilfe.</small>
    </aside></div>`;
  renderAnswer(task);
  document.getElementById("checkAnswer").addEventListener("click", () => checkAnswer(task));
  document.getElementById("showHint").addEventListener("click", () => showHint(task));
  document.getElementById("showSolution").addEventListener("click", () => requestSolution(task));
  document.getElementById("showTheory").addEventListener("click", () => { currentTab = "intro"; renderChapter(); });
  document.getElementById("prevTask").addEventListener("click", () => { if (currentTaskIndex > 0) { currentTaskIndex--; renderTask(); }});
  document.getElementById("nextTask").addEventListener("click", () => { if (currentTaskIndex < ch.tasks.length - 1) { currentTaskIndex++; renderTask(); }});
  body.querySelectorAll("[data-task-index]").forEach(btn => btn.addEventListener("click", () => { currentTaskIndex = Number(btn.dataset.taskIndex); renderTask(); }));
}
function formatPrompt(text) {
  return text.split("\n").map(line => {
    const e = escapeHtml(line), t = line.trim();
    if (t.startsWith("print") || t.startsWith("#") || t.startsWith("for ") || t.startsWith("while ") || t.startsWith("if ") || t.startsWith("elif ") || t.startsWith("else") || t.includes(" = ")) return `<code>${e}</code>`;
    return e || "<br>";
  }).join("<br>");
}
function renderAnswer(task) {
  const area = document.getElementById("answerArea");
  if (task.type === "single") area.innerHTML = task.options.map((o,i) => `<label class="option"><input type="radio" name="answer" value="${i}"><span><pre class="option-code">${escapeHtml(o)}</pre></span></label>`).join("");
  if (task.type === "multi") area.innerHTML = task.options.map((o,i) => `<label class="option"><input type="checkbox" name="answer" value="${i}"><span>${escapeHtml(o)}</span></label>`).join("");
  if (task.type === "mapping") area.innerHTML = `<div class="mapping-list">${task.items.map((item,i) => `<label class="mapping-row"><span>${escapeHtml(item[0])}</span><select class="select-input" data-map-index="${i}"><option value="">Bitte auswählen</option>${task.categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}</select></label>`).join("")}</div>`;
  if (task.type === "order") {
    orderSource = task.shuffled ? [...task.shuffled] : shuffle([...task.items]);
    area.innerHTML = `<div class="order-label">Verfügbare Schritte – antippen</div><div class="order-bank" id="orderBank"></div><div class="order-label">Ihre Reihenfolge</div><div class="order-result" id="orderResult"></div><button class="button ghost small" id="resetOrder">Zurücksetzen</button>`;
    renderOrderControls(); document.getElementById("resetOrder").addEventListener("click", () => { orderState=[]; orderSource=shuffle([...task.items]); renderOrderControls(); });
  }
  if (task.type === "text" || task.type === "textExact") area.innerHTML = `<textarea class="${task.multiline ? "code-input" : "text-input"}" id="textAnswer" rows="6" placeholder="Ihre Antwort oder Begründung …"></textarea>`;
  if (task.type === "code") area.innerHTML = `<textarea class="code-input" id="codeAnswer" spellcheck="false">${escapeHtml(task.starter || "")}</textarea><p class="code-check-note">Die Prüfung bewertet zentrale Syntax- und Fachbestandteile. Andere sachlich korrekte Formulierungen können ebenfalls möglich sein; vergleichen Sie bei Bedarf mit der Musterlösung.</p>`;
  if (task.type === "umlBuilder") renderUmlBuilder(task);
  if (task.type === "umlDraw") area.innerHTML = renderUmlDrawChecklist(task, false);
  if (task.type === "umlDrawCode") area.innerHTML = renderUmlDrawChecklist(task, true);
}
function renderOrderControls() {
  const bank = document.getElementById("orderBank"), result = document.getElementById("orderResult");
  bank.innerHTML = ""; result.innerHTML = "";
  orderSource.forEach((text,i) => {
    const b = document.createElement("button"); b.type="button"; b.className="order-chip"; b.textContent=text;
    b.addEventListener("click", () => { orderState.push(text); orderSource.splice(i,1); renderOrderControls(); }); bank.appendChild(b);
  });
  orderState.forEach((text,i) => {
    const b = document.createElement("button"); b.type="button"; b.className="order-chip"; b.textContent=`${i+1}. ${text}`;
    b.addEventListener("click", () => { orderSource.push(text); orderState.splice(i,1); renderOrderControls(); }); result.appendChild(b);
  });
}
function renderUmlBuilder(task) {
  const area = document.getElementById("answerArea");
  area.innerHTML = `<div class="uml-builder-info"><strong>🧩 Bedienung:</strong> Ziehe eine Karte auf ein Ziel. Auf Touch-Geräten können Sie zuerst die Karte und anschließend das Ziel antippen.</div>
    <div class="uml-palette" id="umlPalette"></div><div class="uml-slot-grid" id="umlSlots"></div>
    <button class="button ghost small" id="resetUml">Diagramm zurücksetzen</button>`;
  drawUmlBuilder(task);
  document.getElementById("resetUml").addEventListener("click", () => { umlState={}; selectedUmlCard=null; drawUmlBuilder(task); });
}
function drawUmlBuilder(task) {
  const palette = document.getElementById("umlPalette"), slots = document.getElementById("umlSlots");
  palette.innerHTML = ""; slots.innerHTML = "";
  const placed = new Set(Object.values(umlState));
  task.palette.filter(card => !placed.has(card.id)).forEach(card => {
    const el = document.createElement("button"); el.type="button"; el.className=`uml-card ${selectedUmlCard===card.id?"selected":""}`;
    el.draggable=true; el.dataset.cardId=card.id; el.innerHTML=`<small>${escapeHtml(card.kind)}</small><span>${escapeHtml(card.label)}</span>`;
    el.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", card.id));
    el.addEventListener("click", () => { selectedUmlCard = selectedUmlCard===card.id ? null : card.id; drawUmlBuilder(task); });
    palette.appendChild(el);
  });
  task.slots.forEach(slot => {
    const wrap=document.createElement("div"); wrap.className="uml-slot"; wrap.dataset.slotId=slot.id;
    const cardId=umlState[slot.id], card=task.palette.find(c=>c.id===cardId);
    wrap.innerHTML=`<strong>${escapeHtml(slot.label)}</strong><div class="uml-dropzone">${card ? `<small>${escapeHtml(card.kind)}</small><span>${escapeHtml(card.label)}</span>` : "Element hier ablegen"}</div>`;
    wrap.addEventListener("dragover",e=>{e.preventDefault();wrap.classList.add("dragover")});
    wrap.addEventListener("dragleave",()=>wrap.classList.remove("dragover"));
    wrap.addEventListener("drop",e=>{e.preventDefault();wrap.classList.remove("dragover");placeUmlCard(task,slot.id,e.dataTransfer.getData("text/plain"))});
    wrap.addEventListener("click",()=>{if(selectedUmlCard)placeUmlCard(task,slot.id,selectedUmlCard);else if(cardId){delete umlState[slot.id];drawUmlBuilder(task)}});
    slots.appendChild(wrap);
  });
}
function placeUmlCard(task, slotId, cardId) {
  if (!task.palette.some(c=>c.id===cardId)) return;
  Object.keys(umlState).forEach(s => { if (umlState[s]===cardId) delete umlState[s]; });
  umlState[slotId]=cardId; selectedUmlCard=null; drawUmlBuilder(task);
}
function renderUmlDrawChecklist(task, withCode) {
  return `<div class="uml-draw-panel"><div class="callout"><span class="callout-icon">✏️</span><div><strong>Externe Bearbeitung</strong><br>Erstellen Sie das Diagramm auf Papier oder in draw.io. Hake anschließend die Kriterien ab.</div></div>
    <div class="uml-checklist">${task.checklist.map((x,i)=>`<label class="option"><input type="checkbox" class="uml-check" value="${i}"><span>${escapeHtml(x)}</span></label>`).join("")}</div>
    <label class="option confirm-work"><input type="checkbox" id="umlWorkConfirmed"><span>Ich habe mein Diagramm vollständig erstellt und anhand der Kriterien geprüft.</span></label>
    ${withCode ? `<h3>Passender Python-Code</h3><textarea class="code-input" id="codeAnswer" spellcheck="false">${escapeHtml(task.starter || "")}</textarea>` : ""}
  </div>`;
}

function checkAnswer(task) {
  let correct=false;
  if (task.type==="single") { const s=document.querySelector('input[name="answer"]:checked'); correct=!!s&&Number(s.value)===task.correct; }
  if (task.type==="multi") { const s=[...document.querySelectorAll('input[name="answer"]:checked')].map(x=>Number(x.value)).sort((a,b)=>a-b); correct=JSON.stringify(s)===JSON.stringify([...task.correct].sort((a,b)=>a-b)); }
  if (task.type==="mapping") { const v=[...document.querySelectorAll("[data-map-index]")].map(x=>x.value); correct=v.every((x,i)=>x===task.items[i][1]); }
  if (task.type==="order") correct=JSON.stringify(orderState)===JSON.stringify(task.items);
  if (task.type==="text") { const v=normalize(document.getElementById("textAnswer").value); correct=task.required.every(w=>v.includes(normalize(w))); }
  if (task.type==="textExact") { const v=normalizeLines(document.getElementById("textAnswer").value); correct=task.answers.some(a=>normalizeLines(a)===v); }
  if (task.type==="code") { let v=document.getElementById("codeAnswer").value; v=task.normalizeCode?normalizeCode(v):normalize(v); correct=task.required.every(r=>v.includes(task.normalizeCode?normalizeCode(r):normalize(r))); }
  if (task.type==="umlBuilder") correct=Object.entries(task.correct).every(([slot,card])=>umlState[slot]===card);
  if (task.type==="umlDraw") correct=!!document.getElementById("umlWorkConfirmed")?.checked;
  if (task.type==="umlDrawCode") {
    const confirmed=!!document.getElementById("umlWorkConfirmed")?.checked;
    const v=normalizeCode(document.getElementById("codeAnswer").value);
    correct=confirmed&&task.required.every(r=>v.includes(normalizeCode(r)));
  }
  const feedback=document.getElementById("feedback"); feedback.className=`feedback show ${correct?"correct":"wrong"}`;
  if (correct) {
    if (!state.solved[task.id]) {
      state.solved[task.id]=true; state.xp+=task.xp+((hintUsed||solutionViewed)?0:5); saveState();
      showToast(`✅ Gelöst! +${task.xp}${(hintUsed||solutionViewed)?"":" + 5 Bonus"} XP`);
    }
    feedback.innerHTML=`<strong>✅ Richtig beziehungsweise vollständig bestätigt.</strong><br>${task.explanation}`;
    if (currentTaskIndex<chapters[currentChapter].tasks.length-1) document.getElementById("nextTask").classList.add("primary");
  } else {
    feedback.innerHTML = task.type.startsWith("umlDraw")
      ? `<strong>❌ Noch nicht vollständig.</strong><br>Erstellen Sie das Diagramm, prüfen Sie alle Kriterien und bestätigen Sie anschließend Ihre Arbeit.`
      : `<strong>❌ Noch nicht korrekt.</strong><br>Prüfen Sie Ihre Antwort. Bei Codeaufgaben sind insbesondere die genannten Variablen, Operatoren und Kontrollstrukturen relevant.`;
  }
}
function showHint(task) {
  hintUsed=true; const f=document.getElementById("feedback"); f.className="feedback show hint"; f.innerHTML=`<strong>💡 Hinweis</strong><br>${task.hint}`;
}
function requestSolution(task) {
  pendingSolutionTask=task;
  solutionConfirmDialog.showModal();
}
function showPendingSolution() {
  if (!pendingSolutionTask) return;
  solutionViewed=true; hintUsed=true;
  solutionConfirmDialog.close();
  document.getElementById("solutionDialogTitle").textContent = pendingSolutionTask.title;
  document.getElementById("solutionContent").innerHTML = getSolutionHtml(pendingSolutionTask);
  solutionDialog.showModal();
}
function getSolutionHtml(task) {
  let html = `<div class="solution-intro"><strong>Eine mögliche Lösung</strong><p>${escapeHtml(task.explanation || "")}</p></div>`;
  if (task.solutionHtml) html += task.solutionHtml;
  if (task.solutionImage) html += `<figure class="uml-figure solution-uml"><img src="assets/uml/${escapeHtml(task.solutionImage)}.svg" alt="Grafische UML-Musterlösung" loading="lazy"><figcaption>Grafische UML-Musterlösung</figcaption></figure>`;
  if (task.type==="single") html += `<div class="solution-answer"><strong>Richtige Antwort:</strong><pre>${escapeHtml(task.options[task.correct])}</pre></div>`;
  if (task.type==="multi") html += `<div class="solution-answer"><strong>Richtige Auswahl:</strong><ul>${task.correct.map(i=>`<li>${escapeHtml(task.options[i])}</li>`).join("")}</ul></div>`;
  if (task.type==="mapping") html += `<div class="solution-answer"><strong>Zuordnung:</strong><table class="data-table">${task.items.map(x=>`<tr><td>${escapeHtml(x[0])}</td><td>${escapeHtml(x[1])}</td></tr>`).join("")}</table></div>`;
  if (task.type==="order") html += `<div class="solution-answer"><strong>Reihenfolge:</strong><ol>${task.items.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ol></div>`;
  if (task.type==="textExact") html += `<div class="solution-answer"><strong>Erwartete Ausgabe:</strong><pre>${escapeHtml(task.answers[0])}</pre></div>`;
  if (task.solutionCode) html += `<div class="code-block"><span class="code-label">Musterlösung</span><pre>${escapeHtml(task.solutionCode)}</pre></div>`;
  else if ((task.type==="code"||task.type==="text") && task.required) html += `<div class="solution-answer"><strong>Erwartungshorizont:</strong><ul>${task.required.map(x=>`<li><code>${escapeHtml(x)}</code></li>`).join("")}</ul></div>`;
  if (task.type==="umlBuilder") html += `<div class="solution-answer"><strong>Richtige Platzierung:</strong><table class="data-table">${task.slots.map(s=>{const card=task.palette.find(c=>c.id===task.correct[s.id]);return `<tr><td>${escapeHtml(s.label)}</td><td>${escapeHtml(card?.label||"")}</td></tr>`}).join("")}</table></div>`;
  if (task.type==="umlDraw"||task.type==="umlDrawCode") html += `<div class="solution-answer"><p>Vergleichen Sie insbesondere Entscheidungsknoten, Guards, Rücksprung, Initialisierung und die Position der Ergebnis-Ausgabe.</p></div>`;
  return html;
}

function openProfile() {
  updateBadges();
  const badgeData=[["first","🌟","Erste Mission","Mindestens eine Aufgabe gelöst"],["chapter1","🧺","Listen-Profi","Kapitel 1 vollständig"],["chapter2","📊","Daten-Auswerter","Kapitel 2 vollständig"],["chapter3","🔎","Such-Profi","Kapitel 3 vollständig"],["chapter4","↕️","Sortier-Profi","Kapitel 4 vollständig"],["xp500","🥉","500-XP-Club","Mindestens 500 XP"],["xp1500","🥈","1500-XP-Club","Mindestens 1500 XP"],["course","🏆","Daten-Champion","Alle Aufgaben abgeschlossen"]];
  document.getElementById("profileContent").innerHTML=`<div class="content-card" style="margin:0 0 16px;padding:18px"><div class="progress-label"><span>Gesamtfortschritt</span><strong>${overallPercent()}%</strong></div><div class="progress"><span style="width:${overallPercent()}%"></span></div><p style="margin-bottom:0;color:var(--muted)">${totalSolved()} von ${totalTasks()} Aufgaben · ${state.xp} XP</p></div><div class="badge-grid">${badgeData.map(([k,i,t,d])=>`<div class="badge-card ${state.badges[k]?"unlocked":""}"><span class="badge-icon">${i}</span><div><strong>${t}</strong><small>${d}</small></div></div>`).join("")}</div>`;
  profileDialog.showModal();
}
function resetProgress() { if (!confirm("Soll der gesamte Fortschritt auf diesem Gerät wirklich gelöscht werden?")) return; state.solved={};state.xp=0;state.badges={};saveState();profileDialog.close();navigate("home");showToast("Fortschritt wurde zurückgesetzt."); }
function normalize(text) { return String(text).toLowerCase().replace(/[ä]/g,"ae").replace(/[ö]/g,"oe").replace(/[ü]/g,"ue").replace(/ß/g,"ss").replace(/[–—]/g,"-").replace(/\s+/g," ").trim(); }
function normalizeLines(text) { return String(text).replace(/\r/g,"").split("\n").map(x=>x.trim()).filter((x,i,a)=>x!==""||a.length===1).join("\n").trim(); }
function normalizeCode(text) { return normalize(text).replace(/\s+/g,""); }
function escapeHtml(text) { return String(text).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch])); }
function shuffle(arr) { for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr; }
let toastTimer; function showToast(message){clearTimeout(toastTimer);toast.textContent=message;toast.classList.add("show");toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}
function closeDrawer(){sidebar.classList.remove("open");backdrop.classList.remove("show");}

document.getElementById("menuButton").addEventListener("click",()=>{sidebar.classList.toggle("open");backdrop.classList.toggle("show")});
backdrop.addEventListener("click",closeDrawer);
document.getElementById("homeButton").addEventListener("click",()=>navigate("home"));
document.querySelectorAll(".nav-item[data-route]").forEach(btn=>btn.addEventListener("click",()=>navigate(btn.dataset.route)));
document.getElementById("profileButton").addEventListener("click",openProfile);
document.getElementById("closeProfile").addEventListener("click",()=>profileDialog.close());
document.getElementById("closeProfileBottom").addEventListener("click",()=>profileDialog.close());
document.getElementById("resetProgress").addEventListener("click",resetProgress);
document.getElementById("closeSolutionConfirm").addEventListener("click",()=>solutionConfirmDialog.close());
document.getElementById("keepTryingSolution").addEventListener("click",()=>solutionConfirmDialog.close());
document.getElementById("confirmShowSolution").addEventListener("click",showPendingSolution);
document.getElementById("closeSolution").addEventListener("click",()=>solutionDialog.close());
document.getElementById("closeSolutionBottom").addEventListener("click",()=>solutionDialog.close());

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
refreshStats();navigate("home");
