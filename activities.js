
export const activities = [
  {
    id: "kreativ-020",
category: "creative",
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
category: "creative",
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
  },

  {
    id: "kreativ-001",
    category: "creative",
    title: {
      de: "Eine Stadt mit eigenen Naturgesetzen",
      en: "A City with Its Own Laws of Nature"
    },
    description: {
      de: "Erschaffe eine Stadt, in der die Natur ganz anders funktioniert als bei uns. Vielleicht regnet es dort nach oben, Pflanzen leuchten nachts oder Häuser wachsen wie Bäume. Entwickle eine eigene Welt, gib ihr Regeln und zeichne einen Ausschnitt davon.",
      en: "Create a city where nature works differently than it does here. Perhaps rain falls upwards, plants glow at night, or houses grow like trees. Invent your own world, give it rules, and draw a scene from it."
    },
    duration: {
      preparation: { min: 5, max: 10 },
      active: { min: 35, max: 60 },
      waiting: { min: 0, max: 0 },
      total: { min: 40, max: 70 }
    },
    difficulty: "medium",
    materials: {
      de: [
        "Papier oder Skizzenbuch",
        "Bleistift und Radiergummi",
        "Buntstifte, Filzstifte oder andere Zeichenmaterialien",
        "Optional: Lineal und Farbreferenzen"
      ],
      en: [
        "Paper or a sketchbook",
        "Pencil and eraser",
        "Colored pencils, markers, or other drawing materials",
        "Optional: ruler and color references"
      ]
    },
    steps: {
      de: [
        "Lege fest, wo deine Stadt liegt: auf einer schwebenden Insel, unter Wasser, in einem riesigen Baum oder an einem ganz anderen Ort.",
        "Erfinde drei Naturgesetze, die in deiner Stadt gelten. Zum Beispiel: Schatten bewegen sich selbstständig, Wasser fließt bergauf oder Pflanzen geben nachts Licht ab.",
        "Überlege dir, wie diese Gesetze den Alltag verändern. Wie wohnen die Menschen? Wie kommen sie zur Schule oder zur Arbeit? Welche Gebäude und Verkehrsmittel gibt es?",
        "Zeichne einen Ausschnitt deiner Stadt. Zeige dabei mindestens zwei Dinge, die durch deine Naturgesetze möglich werden.",
        "Ergänze kleine Details wie Schilder, ungewöhnliche Pflanzen, Fahrzeuge oder besondere Gebäude.",
        "Gib deiner Stadt einen Namen und schreibe ihre drei wichtigsten Naturgesetze dazu."
      ],
      en: [
        "Decide where your city is located: on a floating island, underwater, inside a giant tree, or somewhere completely different.",
        "Invent three laws of nature that apply in your city. For example: shadows move independently, water flows uphill, or plants glow at night.",
        "Think about how these laws change everyday life. How do people live? How do they get to school or work? What buildings and transport exist?",
        "Draw a scene from your city. Show at least two things made possible by your invented laws of nature.",
        "Add small details such as signs, unusual plants, vehicles, or special buildings.",
        "Give your city a name and write down its three most important laws of nature."
      ]
    },
    images: [],
    shortVersion: {
      de: "Erfinde drei ungewöhnliche Naturgesetze und zeichne eine kleine Szene, in der mindestens zwei davon sichtbar werden.",
      en: "Invent three unusual laws of nature and draw a small scene showing at least two of them."
    }
  },
  
  {
    id: "kreativ-002",
    category: "creative",
    title: {
      de: "Reisebüro für unmögliche Orte",
      en: "Travel Agency for Impossible Places"
    },
    description: {
      de: "Eröffne dein eigenes Reisebüro und verkaufe Reisen zu Orten, die es nur in deiner Fantasie gibt. Entwickle ein Reiseziel mit besonderen Eigenschaften und gestalte ein überzeugendes Reiseangebot, das neugierig macht.",
      en: "Open your own travel agency and sell trips to places that exist only in your imagination. Create a destination with unusual features and design a travel offer that makes people curious."
    },
    duration: {
      preparation: { min: 5, max: 10 },
      active: { min: 35, max: 55 },
      waiting: { min: 0, max: 0 },
      total: { min: 40, max: 65 }
    },
    difficulty: "medium",
    materials: {
      de: [
        "Papier oder ein Blatt im A4-Format",
        "Bleistift und Radiergummi",
        "Buntstifte oder Filzstifte",
        "Optional: Zeitschriften, alte Prospekte oder Bildmaterial"
      ],
      en: [
        "Paper or an A4 sheet",
        "Pencil and eraser",
        "Colored pencils or markers",
        "Optional: magazines, old brochures, or picture materials"
      ]
    },
    steps: {
      de: [
        "Erfinde ein Reiseziel, das es in Wirklichkeit nicht geben kann. Zum Beispiel eine Insel zwischen zwei Wolken, eine Stadt im Inneren eines riesigen Kristalls oder einen Wald, in dem die Jahreszeiten gleichzeitig stattfinden.",
        "Gib deinem Ort einen Namen und beschreibe drei außergewöhnliche Eigenschaften.",
        "Überlege dir, welche Erlebnisse Reisende dort erwarten. Was kann man entdecken, sehen oder ausprobieren?",
        "Erfinde eine passende Unterkunft und ein besonderes Transportmittel, mit dem man dein Reiseziel erreicht.",
        "Gestalte ein Reiseplakat oder eine kleine Broschüre mit einem Bild, einem Titel und den wichtigsten Informationen.",
        "Ergänze einen kurzen Werbeslogan, der Lust auf diese ungewöhnliche Reise macht."
      ],
      en: [
        "Invent a destination that cannot exist in reality. For example, an island between two clouds, a city inside a giant crystal, or a forest where all seasons happen at once.",
        "Give your place a name and describe three unusual features.",
        "Think about the experiences travelers can have there. What can they discover, see, or try?",
        "Invent suitable accommodation and a special means of transport to reach your destination.",
        "Create a travel poster or small brochure with an image, a title, and the most important information.",
        "Add a short advertising slogan that makes people want to visit this unusual place."
      ]
    },
    images: [],
    shortVersion: {
      de: "Erfinde einen unmöglichen Urlaubsort, gib ihm einen Namen und gestalte ein kleines Reiseplakat.",
      en: "Invent an impossible holiday destination, give it a name, and create a small travel poster."
    }
  },
{
  id: "kreativ-003",
  category: "creative",
  title: {
    de: "Der Gegenstand mit geheimer Funktion",
    en: "The Object with a Secret Function"
  },
  description: {
    de: "Wähle einen gewöhnlichen Gegenstand und erfinde eine völlig neue, überraschende Funktion für ihn. Entwickle eine kleine Produktidee und präsentiere sie wie eine echte Erfindung.",
    en: "Choose an ordinary object and invent a completely new, surprising function for it. Develop a small product idea and present it like a real invention."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 25, max: 40 },
    waiting: { min: 0, max: 0 },
    total: { min: 30, max: 50 }
  },
  difficulty: "easy",
  materials: {
    de: ["Ein gewöhnlicher Gegenstand", "Papier", "Stifte"],
    en: ["An everyday object", "Paper", "Pens"]
  },
  steps: {
    de: [
      "Wähle einen gewöhnlichen Gegenstand aus deiner Umgebung.",
      "Überlege dir drei ungewöhnliche Funktionen, die dieser Gegenstand haben könnte.",
      "Entscheide dich für die spannendste Idee.",
      "Gib deiner Erfindung einen Namen.",
      "Zeichne den Gegenstand mit seiner neuen Funktion.",
      "Schreibe eine kurze Produktbeschreibung und einen Werbeslogan."
    ],
    en: [
      "Choose an ordinary object from your surroundings.",
      "Think of three unusual functions this object could have.",
      "Choose the most interesting idea.",
      "Give your invention a name.",
      "Draw the object with its new function.",
      "Write a short product description and an advertising slogan."
    ]
  },
  images: [],
  shortVersion: {
    de: "Erfinde eine neue Funktion für einen Alltagsgegenstand und zeichne deine Idee.",
    en: "Invent a new function for an everyday object and draw your idea."
  }
},
  {
  id: "kreativ-004",
  category: "creative",
  title: {
    de: "Was ist das eigentlich?",
    en: "What Could This Be?"
  },
  description: {
    de: "Betrachte eine ungewöhnliche Form oder ein Detail eines Gegenstands aus nächster Nähe. Verwandle das Gesehene in etwas völlig anderes und entwickle daraus ein eigenes Bild.",
    en: "Look closely at an unusual shape or detail of an object. Transform what you see into something completely different and turn it into your own picture."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 20, max: 35 },
    waiting: { min: 0, max: 0 },
    total: { min: 25, max: 45 }
  },
  difficulty: "easy",
  materials: {
    de: ["Papier", "Bleistift", "Buntstifte oder Filzstifte", "Optional: ein kleiner Gegenstand als Vorlage"],
    en: ["Paper", "Pencil", "Colored pencils or markers", "Optional: a small object as a reference"]
  },
  steps: {
    de: [
      "Suche dir ein interessantes Detail: zum Beispiel eine Rundung, eine ungewöhnliche Oberfläche oder eine interessante Schattenform.",
      "Betrachte nur die Form und versuche zunächst nicht zu erkennen, wozu sie gehört.",
      "Überlege dir mindestens drei verschiedene Dinge, an die dich diese Form erinnert.",
      "Wähle eine Idee aus und ergänze Linien, Formen und Details.",
      "Verwandle die ursprüngliche Form in eine vollständige Zeichnung.",
      "Gib deinem Bild einen Titel, der die neue Bedeutung verrät."
    ],
    en: [
      "Find an interesting detail, such as a curve, an unusual surface, or an interesting shadow shape.",
      "Look only at the shape and try not to identify what it belongs to.",
      "Think of at least three different things the shape reminds you of.",
      "Choose one idea and add lines, shapes, and details.",
      "Turn the original shape into a complete drawing.",
      "Give your picture a title that reveals its new meaning."
    ]
  },
  images: [],
  shortVersion: {
    de: "Verwandle eine ungewöhnliche Form in eine kleine Fantasiezeichnung.",
    en: "Turn an unusual shape into a small imaginative drawing."
  }
},
];

export default activities;
