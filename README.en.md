# Crossword

## **Index**
- [Español 🇪🇸](README.md)
- [Français 🇫🇷](README.fr.md)
- [English 🇬🇧](README.en.md)
- [Deutsch 🇩🇪](README.de.md)

## **Crossword 🇬🇧**
- [Generate your own crossword 💡](#generate-your-own-crossword-)
- [Generate your own crossword using a JSON](#generate-your-own-crossword-using-a-json)
- [Print the crossword 🖨️](#print-the-crossword)

### **Generate your own crossword** 💡

Write the word that will be displayed vertically and then click the **🚀Let’s go!** button.

![Generate crossword](assets/readme/generator.png)

Two text boxes will be displayed for each letter of the word:

![Generate crossword](assets/readme/inputs.png)

- On the _left_, enter the _word_ that needs to be guessed (the answer).
- On the _right_, enter the _description_, which will act as a clue.

You can also [generate your own crossword using a JSON](#generate-your-own-crossword-using-a-json), instead of manually entering each word and its description.

### **Generate your own crossword using a JSON**

With this tool, you can load the desired structure to create your own **custom crossword**. The crossword must follow the **JSON format**, with the structure shown below. An example JSON is also included. Simply modifying the values of the sample JSON allows you to create a new crossword.

Access the tool [by clicking here](https://m0nt4ld0.github.io/crucigrama/).

The JSON to be inserted must contain the following format:

- **vword**: The main word, shown vertically as a "hint".
- **refs**: Array with the crossword references (clues for the player to guess the word).
- **answers**: Array with the answer words.

Below is an example:

```
[
  {
     "vword": "Freud",
     "refs": [
        "Ancient pseudoscientific theory, now invalid, that claimed to determine character and personality traits based on the shape of the skull and facial features.",
        "Force that during the analysis ‘defends itself by all means against the cure and clings to the illness and suffering at all costs’",
        "Complex of...",
        "Source of constantly flowing stimuli, originating from internal excitation (unlike external stimulus), linked to a temporary object. Its satisfaction is partial.",
        "Projection, introjection, projective identification—these are all defense mechanisms..."
     ],
     "answers": [
        "phrenology",
        "resistance",
        "Oedipus",
        "drive",
        "defense"       
     ]
  }
]
```

This JSON will create the following crossword:

![image](assets/readme/play-puzzle.png)

### Print the crossword

Once your custom crossword is loaded, you can print it by clicking the corresponding button. It will open a new blank page with the crossword to fill in and its clues. You can print it or save it on your device as a PDF.

Click the **Print** button  

![image](assets/readme/print.png)

The following page will open for printing. In the selection panel on the right, you can choose to print it (with your configured printer) or save it as a PDF.
