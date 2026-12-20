# Kreuzworträtsel

## **Index**
- [Español 🇪🇸](README.md)
- [Français 🇫🇷](README.fr.md)
- [English 🇬🇧](README.en.md)
- [Deutsch 🇩🇪](#kreuzworträtsel-)

## **Kreuzworträtsel 🇩🇪**
- [Bastel dir dein eigenes Kreuzworträtsel](#bastel-dir-dein-eigenes-kreuzworträtsel-)
- [Bau dein Kreuzworträtsel mit einer JSON-Datei](#bau-dein-kreuzworträtsel-mit-einer-json-datei)
- [Ab aufs Papier: Kreuzworträtsel drucken](#ab-aufs-papier-kreuzworträtsel-drucken-)

### **Bastel dir dein eigenes Kreuzworträtsel** 💡

Tipp das Wort ein, das senkrecht angezeigt werden soll, und klick danach auf den Button **🚀Los geht's!**

![Generate crossword](assets/readme/generator.png)

Für jeden Buchstaben des Wortes erscheinen zwei Textfelder:

![Generate crossword](assets/readme/inputs.png)

- Links trägst du das _gesuchte Wort_ ein (die Lösung).
- Rechts kommt die _Beschreibung_ rein – die ist dann dein Hinweis.

Du kannst dein Kreuzworträtsel auch [mit einer JSON-Datei bauen](#bau-dein-kreuzworträtsel-mit-einer-json-datei), statt jedes Wort und seine Beschreibung von Hand einzutippen.

### **Bau dein Kreuzworträtsel mit einer JSON-Datei**

Mit dem Tool kannst du die Struktur, die du haben willst, einfach laden und so dein ganz eigenes **Kreuzworträtsel** zusammenbauen. Das Rätsel muss dem **JSON-Format** folgen, mit der Struktur, die du gleich siehst. Ein Beispiel-JSON ist auch dabei: Ändere einfach die Werte darin, und ruck, zuck hast du ein neues Kreuzworträtsel.

Das Tool findest du [hier](https://m0nt4ld0.github.io/crucigrama/).


Das JSON, das du einfügst, muss so aufgebaut sein:

- **vword**: Das Wort, das senkrecht als „Hinweis“ angezeigt wird.
- **refs**: Array mit den Referenzen des Kreuzworträtsels (Beschreibungen als Hinweise, damit die Spielenden die Wörter erraten können).
- **answers**: Array mit den Lösungswörtern.

Hier mal ein Beispiel:

```
[
  {
     "vword": "Freud",
     "refs": [
        "Veraltete pseudowissenschaftliche Theorie, heute ungültig, die behauptete, Charakter- und Persönlichkeitsmerkmale anhand der Schädelform und der Gesichtszüge bestimmen zu können.",
        "Kraft, die sich während der Analyse „mit allen Mitteln gegen die Heilung wehrt und um jeden Preis an der Krankheit und dem Leiden festhalten will“.",
        "...-Komplex",
        "Quelle ständig fließender Reize, die aus einer inneren Erregung stammt (im Gegensatz zum äußeren Reiz) und an ein vorübergehendes Objekt gebunden ist. Ihre Befriedigung ist nur teilweise.",
        "Projektion, Introjektion, projektive Identifikation – all dies sind Mechanismen der..."
     ],
     "answers": [
        "Phrenologie",
        "Widerstand",
        "Ödipus",
        "Trieb",
        "Abwehr"
     ]
  }
]
```

Aus diesem JSON wird dann das folgende Kreuzworträtsel:

![image](assets/readme/play-puzzle.png)

### **Ab aufs Papier: Kreuzworträtsel drucken** 🖨️

Sobald dein Kreuzworträtsel geladen ist, kannst du es mit einem Klick auf den passenden Button ausdrucken. Es öffnet sich eine neue, leere Seite mit dem Rätsel zum Ausfüllen und den dazugehörigen Hinweisen. Du kannst es ausdrucken oder als PDF auf deinem Rechner speichern.

Klick auf den Button **Drucken**

![image](assets/readme/print.png)

Jetzt öffnet sich die Druckseite. Im Auswahlfeld rechts entscheidest du, ob du es mit deinem eingerichteten Drucker ausdruckst oder als PDF speicherst.