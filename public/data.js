/* Fem sinnen – data. Biologi åk 1–3. Bilderna ligger i public/bilder. */
window.SINNEN = {
  NAMN: "Fem sinnen",
  SINNEN: [
    { id: "oga", namn: "Ögat", verb: "se" },
    { id: "ora", namn: "Örat", verb: "höra" },
    { id: "nasa", namn: "Näsan", verb: "lukta" },
    { id: "tunga", namn: "Tungan", verb: "smaka" },
    { id: "hand", namn: "Handen", verb: "känna" }
  ],
  RATT: "Rätt!",
  FEL1: "Nästan. Tänk efter en gång till.",
  FEL2: "Titta på det som pulserar.",
  NIVA_KLAR: "Snyggt! Nu går vi vidare.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Nu kan du berätta vilket sinne du använder.",
  NIVAER: [
    { niva: 1, intro: "Nivå ett. Vilket sinne använder du?" },
    { niva: 2, intro: "Nivå två. Nu är det fyra kort." },
    { niva: 3, intro: "Nivå tre. Alla fem sinnena är med." }
  ],
  UPPGIFTER: [
    { niva: 1, scen: "regnbage", fraga: "En regnbåge på himlen. Hur märker du den?",
      ratt: "oga", val: ["oga", "ora", "nasa"],
      forklaring: "Du ser regnbågen med ögat. Ljuset från solen bryts i regndropparna och blir alla färger." },
    { niva: 1, scen: "klocka", fraga: "Klockan ringer. Hur märker du det?",
      ratt: "ora", val: ["ora", "tunga", "oga"],
      forklaring: "Du hör ringandet med örat. Ljud är svängningar i luften som trumhinnan fångar upp." },
    { niva: 1, scen: "citron", fraga: "Du biter i en citron. Hur märker du smaken?",
      ratt: "tunga", val: ["tunga", "oga", "hand"],
      forklaring: "Du smakar med tungan. Smaklökarna på tungan känner sött, salt, surt och beskt." },
    { niva: 1, scen: "blomma", fraga: "En blomma doftar. Hur märker du doften?",
      ratt: "nasa", val: ["nasa", "ora", "oga"],
      forklaring: "Du luktar med näsan. Doftämnen från blomman fastnar högt uppe i näsan." },

    { niva: 2, scen: "brod", fraga: "Bröd bakas i ugnen. Du är i ett annat rum. Hur märker du det?",
      ratt: "nasa", val: ["nasa", "oga", "ora", "hand"],
      forklaring: "Du känner doften med näsan fast du inte ser brödet. Doften sprids genom luften till alla rum." },
    { niva: 2, scen: "isbit", fraga: "Du håller en isbit i handen. Hur märker du att den är kall?",
      ratt: "hand", val: ["hand", "oga", "tunga", "nasa"],
      forklaring: "Du känner kylan med huden på handen. Huden känner värme, kyla, beröring och tryck." },
    { niva: 2, scen: "katt", fraga: "Katten jamar. Hur märker du det?",
      ratt: "ora", val: ["ora", "oga", "nasa", "hand"],
      forklaring: "Du hör jamandet med örat. Katten jamar mest för att prata med människor." },
    { niva: 2, scen: "morker", fraga: "Det är mörkt i rummet och du tänder lampan. Hur märker du ljuset?",
      ratt: "oga", val: ["oga", "ora", "tunga", "hand"],
      forklaring: "Du ser ljuset med ögat. Ögat behöver ljus för att kunna se något alls." },

    { niva: 3, scen: "strumpa", fraga: "Du tar upp en strumpa från golvet. Hur märker du att den är blöt?",
      ratt: "hand", val: ["hand", "oga", "ora", "nasa", "tunga"],
      forklaring: "Du känner det med huden på handen. Huden känner kyla och beröring, och en blöt strumpa känns kall och tung." },
    { niva: 3, scen: "rok", fraga: "Det kommer rök i trapphuset, men du tittar åt andra hållet. Hur märker du den?",
      ratt: "nasa", val: ["nasa", "oga", "ora", "tunga", "hand"],
      forklaring: "Du känner röklukten med näsan fast du inte ser röken. Därför är lukten ett viktigt larm." },
    { niva: 3, scen: "kaffe", fraga: "Någon har socker i kaffet. Hur märker du att det är sött?",
      ratt: "tunga", val: ["tunga", "nasa", "hand", "oga", "ora"],
      forklaring: "Du smakar det med tungan. Näsan hjälper till med doften, men sötman känner tungan." },
    { niva: 3, scen: "viskning", fraga: "Någon viskar bakom dig. Hur märker du det?",
      ratt: "ora", val: ["ora", "oga", "nasa", "hand", "tunga"],
      forklaring: "Du hör viskningen med örat, även när du inte ser den som viskar. Ljudet kommer från alla håll." }
  ]
};
