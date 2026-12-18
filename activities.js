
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
  {
  i:d "kreativ-005",
  category: "creative",
  title: {
    de: "Schatten werden zu Fantasiewesen",
    en: "Shadows Become Fantasy Creatures"
  },
  description: {
    de: "Verwandle echte Schatten in ungewöhnliche Figuren und Fantasiewesen. Nutze eine Lichtquelle, Gegenstände und deine Vorstellungskraft, um aus zufälligen Schattenformen eigene Charaktere und kleine Geschichten entstehen zu lassen.",
    en: "Transform real shadows into unusual characters and fantasy creatures. Use a light source, objects, and your imagination to turn random shadow shapes into original characters and little stories."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 25, max: 40 },
    waiting: { min: 0, max: 0 },
    total: { min: 30, max: 50 }
  },
  difficulty: "easy",
  materials: {
    de: [
      "Eine helle Lampe oder Sonnenlicht",
      "Ein Blatt Papier oder eine helle Wand",
      "Kleine Gegenstände mit interessanten Formen",
      "Bleistift",
      "Buntstifte oder Filzstifte"
    ],
    en: [
      "A bright lamp or sunlight",
      "A sheet of paper or a light-colored wall",
      "Small objects with interesting shapes",
      "Pencil",
      "Colored pencils or markers"
    ]
  },
  steps: {
    de: [
      "Suche dir einen Platz, an dem du eine deutliche Schattenfläche sehen kannst.",
      "Stelle einen Gegenstand zwischen die Lichtquelle und die Wand oder das Papier.",
      "Bewege den Gegenstand vorsichtig, bis ein interessanter Schatten entsteht.",
      "Betrachte den Schatten aus verschiedenen Blickwinkeln und überlege, an welches Wesen oder welche Figur er dich erinnert.",
      "Zeichne die Schattenform auf Papier nach und ergänze Augen, Körperteile, Kleidung oder andere Details.",
      "Gib deinem Fantasiewesen einen Namen und überlege dir eine besondere Fähigkeit.",
      "Erfinde einen kurzen Satz, der erzählt, wo dein Wesen lebt oder was es erlebt."
    ],
    en: [
      "Find a place where you can see a clear shadow.",
      "Place an object between the light source and the wall or paper.",
      "Carefully move the object until an interesting shadow appears.",
      "Look at the shadow from different angles and think about which creature or character it reminds you of.",
      "Trace the shadow shape on paper and add eyes, body parts, clothing, or other details.",
      "Give your fantasy creature a name and invent a special ability for it.",
      "Write a short sentence describing where your creature lives or what it experiences."
    ]
  },
  images: [],
  shortVersion: {
    de: "Verwandle einen ungewöhnlichen Schatten in ein Fantasiewesen und gib ihm einen Namen.",
    en: "Turn an unusual shadow into a fantasy creature and give it a name."
  }
},
  {
  id: "kreativ-006",
  category: "creative",
  title: {
    de: "Nachrichten aus einer anderen Welt",
    en: "News from Another World"
  },
  description: {
    de: "Stell dir vor, du bist Reporter in einer völlig fremden Welt. Dort passieren Dinge, die auf der Erde undenkbar wären. Erfinde eine außergewöhnliche Nachricht und gestalte daraus eine eigene Titelseite oder einen kurzen Nachrichtenbericht.",
    en: "Imagine you are a reporter in a completely different world. Strange things happen there that would be unimaginable on Earth. Invent an extraordinary news story and turn it into your own newspaper front page or a short news report."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 30, max: 45 },
    waiting: { min: 0, max: 0 },
    total: { min: 35, max: 55 }
  },
  difficulty: "medium",
  materials: {
    de: [
      "Papier oder ein Blatt im A4-Format",
      "Bleistift und Radiergummi",
      "Buntstifte oder Filzstifte",
      "Optional: alte Zeitungen oder Zeitschriften als Gestaltungsvorlage"
    ],
    en: [
      "Paper or an A4 sheet",
      "Pencil and eraser",
      "Colored pencils or markers",
      "Optional: old newspapers or magazines for layout inspiration"
    ]
  },
  steps: {
    de: [
      "Erfinde eine Welt, in der ungewöhnliche Dinge möglich sind. Das kann ein fremder Planet, eine Unterwasserstadt oder eine geheime Parallelwelt sein.",
      "Überlege dir ein überraschendes Ereignis, über das unbedingt berichtet werden müsste.",
      "Gib deiner Nachricht eine auffällige Überschrift, die neugierig macht.",
      "Schreibe einen kurzen Bericht mit den wichtigsten Informationen: Was ist passiert? Wo ist es passiert? Wer ist beteiligt? Warum ist es außergewöhnlich?",
      "Erfinde einen Namen für deine Zeitung oder deinen Nachrichtensender.",
      "Gestalte eine Titelseite mit Überschrift, Bericht, einem passenden Bild und kleinen Zusatzmeldungen.",
      "Ergänze optional ein kurzes Reporter-Zitat oder eine erfundene Expertenmeinung."
    ],
    en: [
      "Invent a world where unusual things are possible. It could be an alien planet, an underwater city, or a secret parallel world.",
      "Think of a surprising event that deserves to be reported.",
      "Give your story a striking headline that makes people curious.",
      "Write a short report with the key information: What happened? Where did it happen? Who was involved? Why is it unusual?",
      "Invent a name for your newspaper or news channel.",
      "Create a front page with a headline, report, matching picture, and small additional stories.",
      "Optionally add a short reporter quote or an invented expert opinion."
    ]
  },
  images: [],
  shortVersion: {
    de: "Erfinde eine verrückte Nachricht aus einer Fantasiewelt und gestalte eine kleine Titelseite.",
    en: "Invent a strange news story from a fantasy world and create a small newspaper front page."
  }
},
  {
  id: "kreativ-007",
  category: "creative",
  title: {
    de: "Das Museum der merkwürdigen Dinge",
    en: "The Museum of Strange Things"
  },
  description: {
    de: "Eröffne dein eigenes Museum mit Ausstellungsstücken, die es nirgendwo sonst gibt. Erfinde ungewöhnliche Fundstücke, gib ihnen geheimnisvolle Geschichten und gestalte eine kleine Ausstellung.",
    en: "Open your own museum filled with exhibits that exist nowhere else. Invent unusual discoveries, give them mysterious stories, and create a small exhibition."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 35, max: 50 },
    waiting: { min: 0, max: 0 },
    total: { min: 40, max: 60 }
  },
  difficulty: "medium",
  materials: {
    de: [
      "Papier oder ein kleines Heft",
      "Bleistift und Radiergummi",
      "Buntstifte oder Filzstifte",
      "Optional: kleine Fundstücke oder Verpackungsreste"
    ],
    en: [
      "Paper or a small notebook",
      "Pencil and eraser",
      "Colored pencils or markers",
      "Optional: small found objects or packaging leftovers"
    ]
  },
  steps: {
    de: [
      "Überlege dir ein ungewöhnliches Museumsthema. Zum Beispiel ein Museum vergessener Geräusche, verschwundener Farben oder ausgestorbener Fantasiegegenstände.",
      "Erfinde mindestens drei Ausstellungsstücke, die zu deinem Thema passen.",
      "Gib jedem Ausstellungsstück einen besonderen Namen.",
      "Schreibe zu jedem Stück eine kurze Beschreibung: Woher stammt es? Wofür wurde es benutzt? Warum ist es so besonders?",
      "Zeichne deine Ausstellungsstücke oder gestalte kleine Modelle aus vorhandenen Materialien.",
      "Ordne deine Exponate in einer kleinen Ausstellung an.",
      "Gestalte ein Eingangsschild mit dem Namen deines Museums und einem kurzen Einladungstext."
    ],
    en: [
      "Think of an unusual museum theme, such as a museum of forgotten sounds, vanished colors, or extinct imaginary objects.",
      "Invent at least three exhibits that fit your theme.",
      "Give each exhibit a special name.",
      "Write a short description for each one: Where did it come from? What was it used for? Why is it special?",
      "Draw your exhibits or create small models from materials you already have.",
      "Arrange your exhibits into a small exhibition.",
      "Create an entrance sign with your museum's name and a short invitation."
    ]
  },
  images: [],
  shortVersion: {
    de: "Erfinde drei merkwürdige Ausstellungsstücke und eröffne dein eigenes Fantasiemuseum.",
    en: "Invent three strange exhibits and open your own imaginary museum."
  }
},
  {
  id: "kreativ-008",
  category: "creative",
  title: {
    de: "Entwirf dein eigenes Stoffdesign",
    en: "Design Your Own Fabric Pattern"
  },
  description: {
    de: "Entwickle ein eigenes Muster, das später auf Stoff, Kleidung oder Accessoires gedruckt werden könnte. Experimentiere mit Formen, Farben und Wiederholungen und gestalte daraus ein zusammenhängendes Design.",
    en: "Create your own pattern that could later be printed on fabric, clothing, or accessories. Experiment with shapes, colors, and repetition to create a coordinated design."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 30, max: 45 },
    waiting: { min: 0, max: 0 },
    total: { min: 35, max: 55 }
  },
  difficulty: "easy",
  materials: {
    de: [
      "Papier oder ein Blatt im A4-Format",
      "Bleistift und Radiergummi",
      "Buntstifte oder Filzstifte",
      "Lineal",
      "Optional: Transparentpapier oder kariertes Papier"
    ],
    en: [
      "Paper or an A4 sheet",
      "Pencil and eraser",
      "Colored pencils or markers",
      "Ruler",
      "Optional: tracing paper or squared paper"
    ]
  },
  steps: {
    de: [
      "Entscheide dich für ein Thema für dein Stoffdesign. Das kann Natur, Weltraum, geometrische Formen, Tiere oder etwas völlig Eigenes sein.",
      "Zeichne drei bis fünf kleine Grundelemente, die in deinem Muster vorkommen sollen.",
      "Überlege dir, wie diese Elemente angeordnet werden: regelmäßig, versetzt, gespiegelt oder scheinbar zufällig.",
      "Zeichne ein kleines Musterfeld und wiederhole deine Elemente darin.",
      "Achte darauf, dass die Formen zusammenpassen und das Muster auch aus etwas Entfernung interessant wirkt.",
      "Färbe dein Design mit einer bewusst ausgewählten Farbpalette aus.",
      "Zeichne einen Ausschnitt deines Musters auf eine größere Fläche, damit es wie ein echter Stoff aussehen kann.",
      "Gib deinem Design einen Namen und überlege dir, auf welchem Produkt es besonders gut wirken würde."
    ],
    en: [
      "Choose a theme for your fabric design. It could be nature, space, geometric shapes, animals, or something completely original.",
      "Draw three to five small basic elements that will appear in your pattern.",
      "Decide how these elements should be arranged: regularly, staggered, mirrored, or seemingly randomly.",
      "Draw a small pattern area and repeat your elements throughout it.",
      "Make sure the shapes work together and that the pattern looks interesting from a distance.",
      "Color your design using a deliberately chosen color palette.",
      "Draw a section of your pattern across a larger area so it looks like real fabric.",
      "Give your design a name and decide which product it would look best on."
    ]
  },
  images: [],
  shortVersion: {
    de: "Entwirf ein eigenes Muster und gestalte daraus ein kleines Stoffdesign.",
    en: "Create your own pattern and turn it into a small fabric design."
  }
},
    
{
  id: "kreativ-009",
  category: "creative",
  title: {
    de: "Erfinde dein eigenes Geheimzeichen",
    en: "Invent Your Own Secret Symbol"
  },
  description: {
    de: "Entwickle ein persönliches Zeichensystem, mit dem du Nachrichten verschlüsseln kannst. Erfinde eigene Symbole, gestalte einen Schlüssel und schreibe eine geheime Botschaft, die andere erst entschlüsseln müssen.",
    en: "Create your own personal symbol system to encode messages. Invent symbols, design a key, and write a secret message that others must decipher."
  },
  duration: {
    preparation: { min: 5, max: 10 },
    active: { min: 30, max: 50 },
    waiting: { min: 0, max: 0 },
    total: { min: 35, max: 60 }
  },
  difficulty: "easy",
  materials: {
    de: [
      "Papier oder ein Notizbuch",
      "Bleistift und Radiergummi",
      "Buntstifte oder Fineliner",
      "Lineal",
      "Optional: kleine Karte für den Geheimschlüssel"
    ],
    en: [
      "Paper or a notebook",
      "Pencil and eraser",
      "Colored pencils or fine-liners",
      "Ruler",
      "Optional: a small card for your secret key"
    ]
  },
  steps: {
    de: [
      "Überlege dir, wofür dein Geheimzeichensystem gedacht ist: für kurze Nachrichten, ein Fantasieland, ein Abenteuer oder ein eigenes Spiel.",
      "Entscheide, ob du jeden Buchstaben durch ein Symbol ersetzt oder eigene Zeichen für ganze Wörter und Begriffe entwickelst.",
      "Entwirf mindestens zehn unterschiedliche Symbole. Achte darauf, dass sie gut unterscheidbar und einfach nachzuzeichnen sind.",
      "Erstelle eine übersichtliche Geheimzeichen-Tabelle. Schreibe neben jedes Symbol die Bedeutung.",
      "Erfinde drei zusätzliche Sonderzeichen, zum Beispiel für Satzende, Frage oder Leerzeichen.",
      "Verschlüssele eine kurze Nachricht mit deinem neuen Zeichensystem.",
      "Schreibe die ursprüngliche Nachricht auf ein separates Blatt, damit du später überprüfen kannst, ob die Entschlüsselung stimmt.",
      "Gestalte eine kleine Geheimschrift-Karte mit Namen, Symbolen und einer kurzen Erklärung deines Systems."
    ],
    en: [
      "Decide what your secret symbol system is for: short messages, a fantasy world, an adventure, or your own game.",
      "Choose whether each letter gets its own symbol or whether you want to create symbols for whole words and concepts.",
      "Design at least ten different symbols. Make sure they are easy to distinguish and redraw.",
      "Create a clear symbol key. Write the meaning next to each symbol.",
      "Invent three extra symbols, for example for the end of a sentence, a question, or a space.",
      "Encode a short message using your new system.",
      "Write the original message on a separate sheet so you can check the decoding later.",
      "Design a small secret-code card with a name, symbols, and a short explanation of your system."
    ]
  },
  images: [],
  shortVersion: {
    de: "Erfinde zehn Geheimzeichen, erstelle deinen Schlüssel und verschlüssele eine Nachricht.",
    en: "Invent ten secret symbols, create your key, and encode a message."
  }
},

{
  id: "kreativ-010",
  category: "creative",
  title: {
    de: "Ein Miniatur-Ort im Glas",
    en: "A Miniature World in a Jar"
  },
  description: {
    de: "Erschaffe eine winzige Landschaft in einem durchsichtigen Glas. Ob geheimnisvoller Wald, fremder Planet oder verwunschener Garten: Du gestaltest einen kleinen Ort mit eigener Atmosphäre und vielen liebevollen Details.",
    en: "Create a tiny landscape inside a clear glass container. Whether it is a mysterious forest, an alien planet, or an enchanted garden, build a miniature place with its own atmosphere and carefully crafted details."
  },
  duration: {
    preparation: { min: 10, max: 20 },
    active: { min: 45, max: 90 },
    waiting: { min: 0, max: 60 },
    total: { min: 55, max: 170 }
  },
  difficulty: "medium",
  materials: {
    de: [
      "Ein sauberes, durchsichtiges Glas oder ein breiter Kunststoffbehälter",
      "Kleine Steine oder Kies",
      "Etwas Sand oder Erde, passend zum Motiv",
      "Moos, kleine Zweige oder trockenes Naturmaterial",
      "Kleine selbst gebastelte Figuren oder Dekorationen",
      "Langer Bastelpinzettel oder Modellbaupinzette",
      "Holzstäbchen zum vorsichtigen Positionieren",
      "Präzisions-Klebeapplikator und geeigneter Bastelkleber",
      "Optional: kleine LED-Lichter, die außerhalb des Glases sicher betrieben werden"
    ],
    en: [
      "A clean, clear glass jar or wide plastic container",
      "Small stones or gravel",
      "A little sand or soil, depending on your theme",
      "Moss, small twigs, or dry natural materials",
      "Small handmade figures or decorations",
      "Long craft tweezers or model-making tweezers",
      "Wooden sticks for careful positioning",
      "Precision glue applicator and suitable craft glue",
      "Optional: small LED lights operated safely outside the jar"
    ]
  },
  steps: {
    de: [
      "Entscheide dich für einen Miniatur-Ort: zum Beispiel einen Zauberwald, eine verlassene Insel, einen fremden Planeten oder einen geheimen Garten.",
      "Skizziere deine Landschaft auf Papier. Überlege, wo der Hintergrund, der Boden und die wichtigsten Dekorationen liegen sollen.",
      "Reinige das Glas und lasse es vollständig trocknen.",
      "Lege alle Materialien vor dem Basteln bereit. Prüfe, welche Teile durch die Öffnung passen.",
      "Gestalte zuerst den Boden. Fülle vorsichtig eine dünne Schicht Kies, Sand oder geeignetes Füllmaterial ein.",
      "Setze größere Elemente wie Zweige, Steine oder selbst gebastelte Gebäude zuerst ein.",
      "Platziere kleinere Details mit einer langen Pinzette oder einem Holzstäbchen. Arbeite langsam und ohne Druck gegen das Glas.",
      "Befestige nur dort Teile mit Kleber, wo es nötig ist. Verwende den Kleber sparsam und beachte die Hinweise auf der Verpackung.",
      "Lass den Kleber entsprechend der Herstellerangaben trocknen. Bewege das Glas währenddessen möglichst nicht.",
      "Prüfe dein Miniaturwerk von allen Seiten und ergänze bei Bedarf kleine Details.",
      "Gib deinem Ort einen Namen und schreibe eine kurze Geschichte dazu."
    ],
    en: [
      "Choose a miniature place, such as an enchanted forest, a deserted island, an alien planet, or a secret garden.",
      "Sketch your landscape on paper. Decide where the background, ground, and main decorations should go.",
      "Clean the jar and let it dry completely.",
      "Lay out all your materials before crafting. Check which pieces will fit through the opening.",
      "Create the ground first. Carefully add a thin layer of gravel, sand, or suitable filler.",
      "Place larger elements such as twigs, stones, or handmade buildings first.",
      "Use long tweezers or a wooden stick to position smaller details. Work slowly and avoid pressing against the glass.",
      "Use glue only where necessary. Apply it sparingly and follow the instructions on the packaging.",
      "Allow the glue to dry according to the manufacturer's instructions. Avoid moving the jar during this time.",
      "Inspect your miniature from every side and add small details if needed.",
      "Give your place a name and write a short story about it."
    ]
  },
  images: [],
  shortVersion: {
    de: "Baue eine kleine Fantasielandschaft in einem Glas und gib ihr einen eigenen Namen.",
    en: "Build a tiny fantasy landscape in a jar and give it a name of its own."
  }
},

];

export default activities;
