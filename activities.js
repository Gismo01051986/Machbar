
export const activities = [
  {
    id: "kreativ-020",
    category: "kreativ",
    title: {
      de: "Die unmögliche Kettenreaktion",
      en: "The Impossible Chain Reaction"
    },
    description: {
      de: "Entwickle eine eigene Maschine, bei der ein Ereignis das nächste auslöst und am Ende eine Aufgabe erfüllt wird.",
      en: "Create your own machine in which one event triggers the next until a final task is completed."
    },
    duration: {
      preparation: { min: 10, max: 15 },
      active: { min: 50, max: 90 },
      waiting: { min: 0, max: 20 },
      total: { min: 60, max: 125 }
    },
    difficulty: "medium",
    materials: {
      de: ["Karton", "Kugeln", "Schnur", "Dominosteine", "Alltagsgegenstände"],
      en: ["Cardboard", "Balls", "String", "Dominoes", "Everyday objects"]
    },
    steps: {
      de: [
        "Lege fest, welche Aufgabe am Ende erfüllt werden soll.",
        "Plane mindestens fünf aufeinanderfolgende Ereignisse.",
        "Sammle passende Materialien.",
        "Baue die einzelnen Stationen.",
        "Verbinde die Stationen miteinander.",
        "Teste die gesamte Kettenreaktion und verbessere sie."
      ],
      en: [
        "Decide what the machine should accomplish at the end.",
        "Plan at least five consecutive events.",
        "Collect suitable materials.",
        "Build the individual stations.",
        "Connect the stations.",
        "Test and improve the complete chain reaction."
      ]
    },
    images: [],
    shortVersion: {
      de: "Baue eine kleine Kettenreaktion mit drei Stationen.",
      en: "Build a small chain reaction with three stations."
    }
  },

  {
    id: "kreativ-019",
    category: "kreativ",
    title: {
      de: "So sieht Musik aus",
      en: "What Music Looks Like"
    },
    description: {
      de: "Verwandle den Klang eines Musikstücks in ein eigenes abstraktes Kunstwerk.",
      en: "Turn the sound of a piece of music into your own abstract artwork."
    },
    duration: {
      preparation: { min: 5, max: 10 },
      active: { min: 20, max: 35 },
      waiting: { min: 0, max: 0 },
      total: { min: 25, max: 45 }
    },
    difficulty: "easy",
    materials: {
      de: ["Papier", "Stifte oder Farben", "Musik"],
      en: ["Paper", "Pens or paints", "Music"]
    },
    steps: {
      de: [
        "Wähle ein Musikstück aus.",
        "Achte auf Rhythmus, Stimmung und Klangveränderungen.",
        "Ordne verschiedenen Klängen Farben und Formen zu.",
        "Gestalte dein Bild während des Hörens.",
        "Gib deinem Kunstwerk einen passenden Titel."
      ],
      en: [
        "Choose a piece of music.",
        "Notice its rhythm, mood and changes in sound.",
        "Assign colors and shapes to different sounds.",
        "Create your picture while listening.",
        "Give your artwork a suitable title."
      ]
    },
    images: [],
    shortVersion: {
      de: "Gestalte ein kleines Bild zu einem kurzen Musikausschnitt.",
      en: "Create a small picture inspired by a short music excerpt."
    }
  },

  {
    id: "upcycling-001",
    category: "upcycling",
    title: {
      de: "Die geheime Box aus einem alten Buch",
      en: "The Secret Box from an Old Book"
    },
    description: {
      de: "Verwandle ein ausgedientes Buch in eine versteckte Aufbewahrungsbox.",
      en: "Transform an old book into a hidden storage box."
    },
    duration: {
      preparation: { min: 10, max: 15 },
      active: { min: 40, max: 60 },
      waiting: { min: 30, max: 60 },
      total: { min: 80, max: 135 }
    },
    difficulty: "medium",
    materials: {
      de: ["Altes Buch", "Bastelkleber", "Pinsel", "Lineal", "Bleistift"],
      en: ["Old book", "Craft glue", "Brush", "Ruler", "Pencil"]
    },
    steps: {
      de: [
        "Wähle ein Buch aus, das nicht mehr gebraucht wird.",
        "Markiere den Bereich für das spätere Fach.",
        "Lass einen Erwachsenen beim sicheren Zuschneiden der Seiten helfen.",
        "Klebe die Seiten im Inneren zusammen.",
        "Lass den Kleber vollständig trocknen.",
        "Gestalte und nutze deine fertige Box."
      ],
      en: [
        "Choose a book that is no longer needed.",
        "Mark the area for the compartment.",
        "Ask an adult to help safely cut the pages.",
        "Glue the pages together inside.",
        "Let the glue dry completely.",
        "Decorate and use your finished box."
      ]
    },
    images: [],
    shortVersion: {
      de: "Gestalte zunächst einen kleinen Prototyp aus einem alten Notizbuch.",
      en: "Start with a small prototype using an old notebook."
    }
  }
];

export default activities;
