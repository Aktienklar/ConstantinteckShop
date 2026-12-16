/**
 * KRIMI-DINNER – DATEN UND HILFSFUNKTIONEN FÜR DIE SKRIPTE
 *
 * Die Fälle selbst (Titel, Spieler, Preise, Murdernight-Adressen, Menüs,
 * UTM-Parameter) stehen NUR in data/cases.json. tools/cases.py schreibt sie
 * unten in den Block "Daten" – dort nie von Hand ändern, die nächste
 * Ausführung überschreibt ihn.
 *
 * Karten, Fallseiten und Rezept-Boxen stehen fertig im HTML (ebenfalls von
 * tools/cases.py). Diese Datei brauchen nur noch die Filter auf
 * krimi-dinner.html und die Krimi-Karte im Rezept-Raster
 * (recipes-overview.js).
 *
 * WICHTIG: Diese Seite verkauft die Krimi-Dinner NICHT. Kauf, Download und
 * alles Rechtliche laufen ausschließlich über Murdernight; hier wird nur
 * dorthin verlinkt. Deshalb steht nichts davon in shop-data.js oder in
 * worker/src/catalog.js – die Fälle dürfen nie im Warenkorb landen.
 */

/* Daten (geschrieben von tools/cases.py aus data/cases.json) – NICHT hier ändern. */
var KRIMI_SITE = {
  "name": "Murdernight",
  "lang": "en",
  "base": {
    "en": "https://murdernight.store",
    "de": "https://murdernight.de"
  },
  "paths": {
    "en": {
      "home": "/en",
      "shop": "/en/shop"
    },
    "de": {
      "home": "/",
      "shop": "/shop"
    }
  },
  "utm": {
    "utm_source": "constantinteck",
    "utm_medium": "website",
    "utm_campaign": "krimi-dinner"
  },
  "recipeCampaign": "krimi-dinner-rezept",
  "ref": "constantinteck"
};

var KRIMI_CASES = [
  {
    "id": "silent-night-at-palais-ebenhoch",
    "players": "5–7",
    "hours": 3,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/silent-night-at-palais-ebenhoch.jpg",
    "moods": [
      "glamorous"
    ],
    "occasions": [
      "christmas",
      "office-christmas",
      "new-years-eve",
      "birthday",
      "team-event"
    ],
    "menu": {
      "starter": "baba-ganoush",
      "main": "creamy-baked-salmon-spinach-pasta",
      "dessert": "fudgy-chocolate-raspberry-banana-bread"
    },
    "recipes": [
      "creamy-baked-salmon-spinach-pasta",
      "creamy-salmon-lemon-pasta"
    ],
    "en": {
      "title": "Silent Night at Palais Ebenhoch",
      "genre": "Historical",
      "setting": "A Viennese Christmas soirée, 1961",
      "path": "/en/mysteries/silent-night-at-palais-ebenhoch",
      "teaser": "Vienna, two days before Christmas 1961: the Ebenhoch jewelry house invites guests in tuxedos and evening gowns to its soirée. By candlelight a soprano sings \"Silent Night.\" Later that evening the old Councillor goes into his study and never comes out.",
      "roles": [
        {
          "name": "Viktoria Ebenhoch",
          "role": "Head of the Ebenhoch jewelry house, hostess",
          "text": "Since the death of her husband Max in 1956, Viktoria has run the Ebenhoch jewelry house and the household of her father-in-law, Albrecht. She keeps guests, staff and composure in order with the same calm hand. Tonight she accompanies the carols herself at the grand piano."
        },
        {
          "name": "Lotte Brandl",
          "role": "Society photographer",
          "text": "Lotte photographs balls, premieres and soirées; she is invited in the name of the Vienna Picture Weekly. She carries two cameras, wears flat shoes with her evening gown and never forgets a face."
        },
        {
          "name": "Ferdinand Ebenhoch",
          "role": "Goldsmith and designer, Viktoria's son",
          "text": "Ferdinand is Albrecht's only grandson and has worked in the house's workshop for five years. He set the Ebenhoch Star himself, finishing it on Thursday night. He would rather talk about stones than about himself."
        },
        {
          "name": "Dr. Leopold Kranz",
          "role": "Notary to the Ebenhoch family",
          "text": "Kranz has been the Ebenhochs' notary since 1931, and with Viktoria he is a trustee of the Ebenhoch Family Foundation. He drew up Albrecht's wills and knows every signature in the house."
        },
        {
          "name": "Helene Marschall",
          "role": "Soprano",
          "text": "Helene has sung for three seasons at a major Vienna opera house; since 1958 she has been a scholarship holder of the Ebenhoch Family Foundation. Tonight she sings three Christmas carols by candlelight, “Silent Night” last."
        },
        {
          "name": "Rudolf Pichler",
          "role": "Master of the goldsmiths' workshop",
          "text": "Pichler has been with the house since 1921 and runs the goldsmiths' workshop in the courtyard wing. He taught Ferdinand the trade. Tonight he is wearing his only tuxedo."
        },
        {
          "name": "Konrad Weyrich",
          "role": "Diamond dealer from Antwerp",
          "text": "Weyrich is Vienna-born and has dealt in diamonds in Antwerp since the war. The 24 stones of the Ebenhoch Star came from him. He travels with a carat scale in his luggage."
        }
      ]
    },
    "de": {
      "title": "Stille Nacht im Palais Ebenhoch",
      "genre": "Historisch",
      "setting": "Weihnachtssoirée in Wien, 1961",
      "path": "/krimis/stille-nacht-im-palais-ebenhoch"
    }
  },
  {
    "id": "the-last-sleigh-ride",
    "players": "6–10",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/the-last-sleigh-ride.jpg",
    "moods": [
      "cosy"
    ],
    "occasions": [
      "christmas",
      "office-christmas",
      "team-event"
    ],
    "seasonal": [
      11,
      12
    ],
    "menu": {
      "starter": "strawberry-smoothie",
      "main": "cheesy-roasted-chicken-wrap",
      "dessert": "fudgy-chocolate-raspberry-banana-bread"
    },
    "recipes": [
      "strawberry-smoothie",
      "cheesy-roasted-chicken-wrap",
      "fudgy-chocolate-raspberry-banana-bread"
    ],
    "en": {
      "title": "The Last Sleigh Ride",
      "genre": "Historical",
      "setting": "The Christmas village at the North Pole",
      "path": "/en/mysteries/the-last-sleigh-ride-2",
      "season": {
        "eyebrow": "Hosting Christmas?",
        "title": "Turn dinner into a murder mystery",
        "short": "Make it a murder mystery",
        "button": "See the Christmas case",
        "gift": "Instant download – perfect last-minute gift"
      },
      "teaser": "Christmas Eve at the North Pole: the old Santa was due to ride out one last time tonight. But on the trial run the sleigh sticks fast at the bend above the ravine, and the one in the driver's box was his young successor. How it came to this, you work out at the table.",
      "roles": [
        {
          "name": "Agnes",
          "role": "Speaker of the Village Council",
          "text": "Agnes heads the village council and pushed through, in the spring, that Santa steps down. She is Konrad's older sister. Tonight she has called everyone into the council hall: No sleigh goes out until it's clear who was at the latch."
        },
        {
          "name": "Gustav",
          "role": "Sleigh Smith",
          "text": "Gustav built the sleigh and in October set the rail with the five notches under the seat. Since this afternoon half the village has been saying his rail killed the boy. He took out the latch, and he was the first to say that it has been filed."
        },
        {
          "name": "Marthe",
          "role": "Tailor",
          "text": "Marthe keeps the village's measuring book and has sewn the old man's coats for twenty years. After the holiday she was to alter the coat of office for Linus."
        },
        {
          "name": "Konrad",
          "role": "Postmaster, formerly co-driver",
          "text": "Konrad sat beside Santa as co-driver for twenty winters. In the accident last winter the runner crushed his knee; since summer he has been driving the post again. Last night he drove the post to Harbor Station."
        },
        {
          "name": "Piet",
          "role": "Stable Boy",
          "text": "Piet oils and cleans the sleigh and sets the seat for the next day's driver every evening. Since summer he has ridden along with Konrad on the post run. He admired Linus."
        },
        {
          "name": "Thea",
          "role": "Santa's Wife",
          "text": "Thea has lived for her husband's office for forty years. Tomorrow she wants to move with him to the house at the harbor. This afternoon she laid out the dead man in the chapel."
        },
        {
          "name": "Wilma",
          "role": "Master of the Toy Workshop",
          "text": "Wilma runs the Toy Workshop behind the hall and keeps the fine bench with the fine vise and the fine tools."
        },
        {
          "name": "Santa",
          "role": "Has worn the coat for 41 winters",
          "text": "Strikingly tall and heavy, revered in the village. Tonight he was to drive out for the last time; tomorrow morning he was to hand the coat to Linus, whom he had proposed himself and trained for a year. He is said to have slept through the trial run at four."
        },
        {
          "name": "Emil",
          "role": "Scribe of the Wish Letters",
          "text": "Emil answers the children's letters in Santa's name and keeps the council book."
        },
        {
          "name": "Ylva",
          "role": "Stable Mistress",
          "text": "Ylva keeps the village's eight reindeer. Linus wanted to drive with four from now on. She was at the run for the trial today and the first one down at the bend."
        }
      ]
    },
    "de": {
      "title": "Die letzte Bescherung",
      "genre": "Historisch",
      "setting": "Im Weihnachtsdorf am Nordpol",
      "path": "/krimis/die-letzte-bescherung-2"
    }
  },
  {
    "id": "the-silent-nutcracker",
    "players": "6–8",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/the-silent-nutcracker.jpg",
    "moods": [
      "cosy"
    ],
    "occasions": [
      "christmas",
      "office-christmas"
    ],
    "menu": {
      "starter": "thick-raspberry-chia-pudding",
      "main": "creamy-hokkaido-pumpkin-pasta",
      "dessert": "fluffy-cinnamon-rolls"
    },
    "recipes": [
      "fluffy-cinnamon-rolls",
      "thick-raspberry-chia-pudding"
    ],
    "en": {
      "title": "The Silent Nutcracker",
      "genre": "Historical",
      "setting": "Christmas Eve in the Ore Mountains, 1872",
      "path": "/en/mysteries/the-silent-nutcracker",
      "teaser": "Tannenbrück in the Ore Mountains, Christmas Eve 1872: the Wendler family and their guests sit down to the Neunerlei while snow falls outside. After supper the master of the house walks over to his workshop and does not come back. Until morning, no one from outside reaches the house.",
      "roles": [
        {
          "name": "Henriette Wendler",
          "role": "Lady of the house, Ottokar's wife, hostess",
          "text": "Henriette has run the Wendler house for over thirty years and knows every family in the village by name. She holds to every custom, from the Neunerlei, the nine-dish Christmas Eve supper of the Ore Mountains, to the little bell at half past nine. She never lets her worries show."
        },
        {
          "name": "Ida Beyer",
          "role": "Housekeeper",
          "text": "Ida has served in the Wendler house since 1850 and knows every corner of it. She cooked the Neunerlei, carries the keys at her belt and locks up every evening. She says little and sees everything."
        },
        {
          "name": "Marie Fiedler",
          "role": "Figure painter at the manufactory",
          "text": "Marie paints faces, uniforms and crowns on the nutcrackers in the manufactory's painting room. She spends Christmas Eve with the Wendlers because her mother is ill and the road to her is buried in snow. She is skilled, shy and helps wherever she can."
        },
        {
          "name": "Emil Haubold",
          "role": "Head carver and master carver of the manufactory",
          "text": "Emil has carved for the manufactory for over forty years, and the home workers all over the village turn and carve to his patterns. He lives in the small master carver's cottage behind the workshop. He thinks nothing of machines, and he tells everyone so."
        },
        {
          "name": "Julius Lindner",
          "role": "Chief clerk of the toy factory Brandt Brothers in Nuremberg",
          "text": "Julius has been a guest in the Wendler house since yesterday. He says he has come to buy nutcrackers for Brandt Brothers, a toy factory in Nuremberg. He is polite, well dressed and always a step ahead; the mountains feel strange to him, but he does not let it show."
        },
        {
          "name": "Gotthold Uhlig",
          "role": "Pastor of Tannenbrück, old friend of the house",
          "text": "Pastor Uhlig baptized Paul and married Paul and Lene; for years he has eaten at the Wendlers' on Christmas Eve after Vespers. He is kindly, a little vain about his sermons, and quick to doze after a good meal."
        },
        {
          "name": "Lene Wendler",
          "role": "Daughter-in-law, Paul's wife",
          "text": "Lene is the daughter of a turner from Tannenbrück and has been married to Paul for three years. She plays the piano beautifully, is lively and warm, and is sometimes too loud for the quiet house."
        },
        {
          "name": "Paul Wendler",
          "role": "Son, workshop manager",
          "text": "Paul runs the workshop under his father and reads every magazine on steam engines, factories and railways. He is ambitious, impatient, and often quicker with his mouth than with his thinking. He is more attached to his mother than he admits."
        }
      ]
    },
    "de": {
      "title": "Der Nussknacker schweigt",
      "genre": "Historisch",
      "setting": "Heiligabend im Erzgebirge, 1872",
      "path": "/krimis/der-nussknacker-schweigt"
    }
  },
  {
    "id": "deadly-winter-smoke",
    "players": "11–13",
    "hours": 3,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/deadly-winter-smoke.jpg",
    "moods": [
      "cosy"
    ],
    "occasions": [
      "office-christmas",
      "new-years-eve",
      "birthday",
      "team-event"
    ],
    "menu": {
      "starter": "baba-ganoush",
      "main": "steak-loaded-sweet-potato",
      "dessert": "chocolate-banana-ice-cream"
    },
    "recipes": [
      "steak-loaded-sweet-potato"
    ],
    "en": {
      "title": "Deadly Winter Smoke",
      "genre": "Country-house classic",
      "setting": "A goose dinner in snowbound Upper Austria",
      "path": "/en/mysteries/thick-air-in-upper-austria",
      "teaser": "Florian Hinterleitner invites \"all of Kienreith\" to a goose dinner. Afterward his father lies dead in the main house, the road is drifted shut, and everyone says: accident. Who in this village really believes that?",
      "roles": [
        {
          "name": "Florian Hinterleitner",
          "role": "The host, the dead man's son",
          "text": "Florian has run his father's sawmill for twenty-five years and lives in the old cottage, fifteen meters from the main house. In 2027 he wants to run for mayor on his own slate; tonight's goose dinner is the kickoff, and he has invited \"all of Kienreith.\""
        },
        {
          "name": "Leo Brandstätter",
          "role": "Foreman at the sawmill",
          "text": "Leo has been at the mill for thirty years, the last fifteen as foreman. He knows every saw, every winch and every man at the mill. With the sale to Timber Union, everyone says, he's out of a job."
        },
        {
          "name": "Hans Eder",
          "role": "Hunter and farmer",
          "text": "Hans is a hunter, a farmer, and the man the village calls when a tree is down across the road. He has a tractor with a plow blade and, once it's dark, a headlamp on his forehead. He doesn't say much, but what he's seen, he tells exactly."
        },
        {
          "name": "Moni Gruber",
          "role": "Manager of the Kienreith bank branch",
          "text": "Moni runs the small bank branch in Kienreith, and almost everyone in town has sat at her desk at one time or another. She is friendly and correct, knows who owes how much, and never says it."
        },
        {
          "name": "Sepp Haider",
          "role": "Farmer, the dead man's neighbor",
          "text": "Sepp has the farm right next to the Hinterleitners and has been in a lawsuit with Alois over a boundary stone for three years. He's loud, warmhearted and can't keep himself from saying what he thinks. Today a cow is calving at home."
        },
        {
          "name": "Rosi Hinterleitner",
          "role": "The dead man's daughter, from Linz",
          "text": "Rosi is Florian's older sister and has lived in Linz for thirty years. Her father Alois disinherited her back then and never looked at her again. Today she is back in Kienreith for the first time, because Florian invited her."
        },
        {
          "name": "Gerti Hofer",
          "role": "Mayor of Kienreith",
          "text": "Gerti has been mayor for twelve years and knows every manhole cover in the village. Florian plans to run against her in 2027; that she comes to his campaign kickoff anyway strikes some people as brave and others as suspicious."
        },
        {
          "name": "Resi Kapplmüller",
          "role": "The dead man's former housekeeper",
          "text": "Resi cleaned and cooked for Alois for twenty years, for pocket money. A week ago he threw her out over a spoon that was supposedly missing. Today she's helping Florian because she doesn't know what to do with herself."
        },
        {
          "name": "Waltraud Leitner",
          "role": "Mail carrier",
          "text": "Waltraud has delivered the mail in Kienreith for thirty years. She knows who gets bills and who gets love letters, and she passes it on with great pleasure, no names, of course, as she says."
        },
        {
          "name": "Nora Lindner",
          "role": "Florian's girlfriend, a teacher",
          "text": "Nora is a teacher from Linz and has been with Florian for a year; since the summer she has taught at the elementary school in the village. In town she's still \"the new one,\" and Alois called her \"Miss College.\""
        },
        {
          "name": "Hubsi Mayrhofer",
          "role": "Innkeeper, cooking the goose tonight",
          "text": "Hubsi runs the Mayrhofer Inn on the church square, in a building that belongs to Alois. Tonight he cooks the goose for everyone at Florian's and spends more time in the kitchen than at the table."
        },
        {
          "name": "Kurti Pichler",
          "role": "Florian's campaign helper",
          "text": "Kurti used to work at the mill until a cable winch took two fingers of his right hand in 2019. Since then he gets by and helps Florian with the campaign, with posters, beer crates and a big mouth."
        },
        {
          "name": "Dr. Elisabeth Wallner",
          "role": "The village doctor",
          "text": "Dr. Wallner has been the doctor of Kienreith for eleven years, and her practice is in a house that belongs to Alois. She comes to every party and leaves first, because tomorrow someone will be sick again."
        }
      ]
    },
    "de": {
      "title": "Tödlicher Winterrauch",
      "genre": "Landhaus-Klassik",
      "setting": "Gansessen im verschneiten Mühlviertel",
      "path": "/krimis/dicke-luft-im-muehlviertel"
    }
  },
  {
    "id": "a-rose-for-the-spree",
    "players": "8–12",
    "hours": 3,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/a-rose-for-the-spree.jpg",
    "moods": [
      "glamorous"
    ],
    "occasions": [
      "new-years-eve"
    ],
    "menu": {
      "starter": "strawberry-passion-fruit-smoothie",
      "main": "creamy-onion-pasta",
      "dessert": "mango-raspberry-sorbet"
    },
    "recipes": [
      "creamy-onion-pasta",
      "mango-raspberry-sorbet"
    ],
    "en": {
      "title": "A Rose for the Spree",
      "genre": "Historical",
      "setting": "A Berlin ballroom on New Year's Eve, 1925",
      "path": "/en/mysteries/a-rose-for-the-spree",
      "teaser": "New Year's Eve 1925 in Berlin: at midnight Viola Brandt sings the first song of the year, then walks down to the Spree with a white rose. She doesn't come back. Nearly everyone at the table had a fight with her tonight.",
      "roles": [
        {
          "name": "Konrad Liebig",
          "role": "Proprietor of the Eisvogel Ballroom",
          "text": "Konrad opened the Eisvogel in 1919 and wears the captain's cap that supposedly dates from his days at sea. Viola Brandt is the reason his hall is full every night. Tonight he has asked everyone to his table."
        },
        {
          "name": "Alma Fiedler",
          "role": "Viola's agent",
          "text": "Alma pulled Viola out of a cellar joint six years ago and made her big; every line that ever ran about Viola in the papers crossed her desk. Tonight Viola told her she's moving to a major agency."
        },
        {
          "name": "Paul Gerlach",
          "role": "Viola's chauffeur",
          "text": "Paul drives Viola's green limousine, has for three years, and knows the car better than he knows himself. At half past ten tonight Viola fired him. By tomorrow morning he's supposed to be out of her service."
        },
        {
          "name": "Ede Grabowski",
          "role": "Cab driver at the cab stand in front of the Eisvogel",
          "text": "Every New Year's Eve Ede stands with his horse cab in front of the Eisvogel, waiting for the guests who want to go home. He found Viola. He has worshipped her since the first time he heard her sing."
        },
        {
          "name": "Jo Hartwig",
          "role": "Racing driver",
          "text": "Jo races at the Avus and loves to talk about it. At half past eleven he proposed to Viola at the table, and she laughed in front of everyone. He is a regular at Konrad's table."
        },
        {
          "name": "Bruno Kessel",
          "role": "Bandleader of the Eisvogel",
          "text": "Bruno leads the jazz band of the Eisvogel and wrote most of the songs that made Viola famous. He has loved her for years. Tonight at eleven she turned him away in her dressing room."
        },
        {
          "name": "Minna Kowalski",
          "role": "Cloakroom attendant of the Eisvogel",
          "text": "Minna runs the cloakroom in the foyer and knows every coat in the house. She handed Viola her coat at ten past twelve, as she does every year."
        },
        {
          "name": "Ella Liebig",
          "role": "The proprietor's daughter, at the switchboard for the table phones",
          "text": "Ella has worked the switchboard for the table phones since the fall, connecting table to table. She is Konrad's only child. Tonight Viola said to her: \"Tomorrow your father finds out.\""
        },
        {
          "name": "Lotte Marquardt",
          "role": "Second singer of the Eisvogel",
          "text": "Lotte has sung at the Eisvogel since the first winter and always wears green. Two years ago Viola took the midnight song away from her. Today Viola made fun of her dress in front of everyone."
        },
        {
          "name": "August Mertens",
          "role": "Doorman of the Eisvogel",
          "text": "August has stood at the door of the Eisvogel since it opened. Every year at ten past twelve he opens the door for Viola, and every year she is back at five before half past twelve. Not tonight."
        },
        {
          "name": "Lieschen Rott",
          "role": "Flower Seller",
          "text": "Lieschen has sold roses at the tables of the Eisvogel since the house opened. Tonight, for the third time, she brings Viola the white rose on stage at midnight."
        },
        {
          "name": "Hede Sommer",
          "role": "Bookkeeper of the Eisvogel",
          "text": "Hede has kept the Eisvogel's books for three years and knows what everyone in the house earns. For a year now she has been Viola's closest friend. At the table she always sits next to her."
        }
      ]
    },
    "de": {
      "title": "Eine Rose für die Spree",
      "genre": "Historisch",
      "setting": "Silvester 1925 in einem Berliner Ballhaus",
      "path": "/krimis/eine-rose-fuer-die-spree"
    }
  },
  {
    "id": "death-at-studio-7",
    "players": "6–8",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/death-at-studio-7.jpg",
    "moods": [
      "glamorous"
    ],
    "occasions": [
      "new-years-eve",
      "birthday",
      "team-event"
    ],
    "menu": {
      "starter": "strawberry-passion-fruit-smoothie",
      "main": "creamy-one-pan-salmon-pasta",
      "dessert": "strawberry-sorbet"
    },
    "recipes": [
      "strawberry-passion-fruit-smoothie",
      "strawberry-sorbet",
      "coconut-mango-sorbet",
      "pineapple-sorbet"
    ],
    "en": {
      "title": "Death at Studio 7",
      "genre": "Historical",
      "setting": "Hollywood, 1934",
      "path": "/en/mysteries/death-at-studio-7",
      "teaser": "Hollywood, November 1934: during a night shoot at Studio 7 the star is missing, and soon after the producer lies dead in his office above the stage. Until midnight you sit in the commissary with everyone who could have done it.",
      "roles": [
        {
          "name": "Frankie Dolan",
          "role": "Unit Production Manager",
          "text": "For twelve years Frankie has held every shooting schedule at Bellcrest Pictures together: extras, coffee, and nerves. Tonight Frankie runs the shoot on Studio 7 and now this gathering in the commissary as well."
        },
        {
          "name": "Vivian Ashby",
          "role": "Leading lady",
          "text": "Vivian is the new star of Bellcrest: three pictures, three hits. In “Fog over Macau” she plays the singer Lily Shaw. Tomorrow her engagement to the producer Harold J. Sterling is due to appear in the papers."
        },
        {
          "name": "Danny Cole",
          "role": "Double and stand-in for Grant Maddox",
          "text": "Danny has Grant Maddox’s height, his walk and the back of his head – just not his face. For two years Danny has stood in the light for Grant while the lamps are set, and taken the jumps when things get dangerous."
        },
        {
          "name": "Rosa Delgado",
          "role": "Wardrobe mistress",
          "text": "Rosa has sewn, mended and pressed in the wardrobe department at Bellcrest since the talkies came in. She knows every dress Vivian Ashby wears down to the last snap, and she hears more than anyone thinks."
        },
        {
          "name": "Leopold Kastner",
          "role": "Director",
          "text": "Leopold Kastner made celebrated films in Berlin and has worked in Hollywood since 1933; “Fog over Macau” is his second picture for Bellcrest. He speaks softly, sees everything, and shoots every scene until it is right."
        },
        {
          "name": "Eddie Malone",
          "role": "Cameraman",
          "text": "Eddie cranked silent pictures when Hollywood was still orange groves. No cameraman at the studio lights a face as beautifully as he does; the stars ask for him by name."
        },
        {
          "name": "Lorraine Pike",
          "role": "Gossip columnist",
          "text": "Lorraine writes the column “Behind the Curtain” for a big Los Angeles newspaper. Whoever she praises gets cast; whoever she pans soon sells insurance. Tonight she is writing about Vivian Ashby."
        },
        {
          "name": "Sam Whitaker",
          "role": "Screenwriter",
          "text": "Sam wrote “Fog over Macau” – every line, every shot, every last sentence in the rain. For weeks Sam has been working nights at the studio, because every scene Sterling doesn’t like has to be rewritten overnight."
        }
      ]
    },
    "de": {
      "title": "Tod im Studio 7",
      "genre": "Historisch",
      "setting": "Hollywood im Jahr 1934",
      "path": "/krimis/tod-im-studio-7"
    }
  },
  {
    "id": "the-comet-vintage",
    "players": "8–12",
    "hours": 4,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/the-comet-vintage.jpg",
    "moods": [
      "glamorous"
    ],
    "occasions": [
      "office-christmas",
      "new-years-eve",
      "birthday",
      "team-event"
    ],
    "menu": {
      "starter": "baba-ganoush",
      "main": "creamy-roasted-red-pepper-tomato-pasta",
      "dessert": "grape-sorbet"
    },
    "recipes": [
      "grape-sorbet",
      "baba-ganoush",
      "creamy-roasted-red-pepper-tomato-pasta"
    ],
    "en": {
      "title": "The Comet Vintage",
      "genre": "Country-house classic",
      "setting": "An old wine estate on the Moselle",
      "path": "/en/mysteries/the-comet-vintage",
      "teaser": "At half past ten, the last bottle of Comet Wine from 1811 is to be opened. Shortly before, the lord of the estate is found dead in his fermentation cellar. An accident, the kind that happens every autumn, or did someone at the table lend a hand?",
      "roles": [
        {
          "name": "Henrike von Altenbrunn",
          "role": "Lady of Altenbrunn Estate, hostess of the evening",
          "text": "Henrike has run the house, the books and the guests of Altenbrunn for thirty years, while her husband Konrad lives in the cellar. Tonight she has counted the candles, seated the guests and read every speech beforehand. She is the hostess of the opening of the Comet."
        },
        {
          "name": "Viktor Ahrendt",
          "role": "Construction entrepreneur and wine collector from Cologne",
          "text": "Viktor made a fortune with parking garages and hotels and spends it again on old bottles. He came from Cologne this afternoon and has already mentioned several times what his cellar is worth."
        },
        {
          "name": "Jakob von Altenbrunn",
          "role": "Son of the house, young vintner",
          "text": "Jakob is supposed to take over Altenbrunn one day and only came back from a season in New Zealand on Tuesday. Jakob wants stainless steel instead of oak barrels, labels without a crest, and a father who lets a sentence finish."
        },
        {
          "name": "Kai Brenninger",
          "role": "Insurance appraiser (art and wine)",
          "text": "Kai appraises paintings, watches and wine cellars for an insurer and has insured the Comet bottle for tonight. Kai holds a clipboard as if it were something to hold on to."
        },
        {
          "name": "Sascha Dorn",
          "role": "Sommelier for the evening (certified)",
          "text": "Sascha pours tonight, decants, and is to open the Comet bottle at half past ten, with a hand that must not shake. Sascha can tell a vintage by its scent and a guest by the glass."
        },
        {
          "name": "Dr. Ilka Feldhaus",
          "role": "Wine chemist, head of a testing laboratory",
          "text": "Ilka tests wines for everything that doesn't belong in them and writes the minute next to every measurement. Konrad invited Ilka to take a sample of the Comet Wine after the opening; the meter case is waiting in the vault."
        },
        {
          "name": "Jo Kessler",
          "role": "Wine critic and wine author",
          "text": "Jo is the best-known voice on old Moselle wines, with a column, television appearances and the book “The Night of the Comet.” Jo has known Altenbrunn for years and pulls out the notebook all evening long."
        },
        {
          "name": "Toni Lehnert",
          "role": "Cellar master at Altenbrunn for 35 years",
          "text": "Toni knows every barrel at Altenbrunn by its sound and Konrad since the first day of apprenticeship. The machines of the old wine press have left Toni hard of hearing; anyone who wants something from Toni has to say it twice."
        },
        {
          "name": "Elsbeth Rauen",
          "role": "Vintner from the neighboring estate",
          "text": "Elsbeth works the vineyard sites right next to Altenbrunn, has done so for sixty years, and has knees that can't manage a cellar stairway anymore. She and Konrad have been quarreling since both of them could walk."
        },
        {
          "name": "Luca Reinhold",
          "role": "Viticulture apprentice, second year at Altenbrunn",
          "text": "Luca learns the trade from Toni and helps with serving and clearing tonight. Luca is everywhere and noticed by no one."
        },
        {
          "name": "Mika Sandor",
          "role": "Cook for the evening",
          "text": "Mika has cooked for the big evenings at Altenbrunn for three years and dreams of a restaurant of Mika's own in the old press hall. Tonight's menu is saddle of venison, quince and Riesling sabayon."
        },
        {
          "name": "Leopold Wendland",
          "role": "Auctioneer, owner of the Wendland Auction House in Cologne",
          "text": "In forty years Leopold has brought more famous bottles under the hammer than anyone else in the country and has a story for every one of them. His auction house in Cologne carries his name. He arrived as early as Friday to look over the cellar at Altenbrunn for a catalog."
        }
      ]
    },
    "de": {
      "title": "Der Kometenjahrgang",
      "genre": "Landhaus-Klassik",
      "setting": "Ein altes Weingut an der Mosel",
      "path": "/krimis/der-kometenjahrgang"
    }
  },
  {
    "id": "the-last-night-at-fjell",
    "players": "5–6",
    "hours": 3,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/the-last-night-at-fjell.jpg",
    "moods": [
      "cosy"
    ],
    "occasions": [
      "new-years-eve",
      "birthday"
    ],
    "menu": {
      "starter": "",
      "main": "creamy-one-pan-salmon-pasta",
      "dessert": "blueberry-sorbet"
    },
    "recipes": [
      "creamy-one-pan-salmon-pasta",
      "blueberry-sorbet",
      "thick-blueberry-chia-pudding"
    ],
    "en": {
      "title": "The Last Night at Fjell",
      "genre": "Historical",
      "setting": "A Norwegian mountain hotel, 1928",
      "path": "/en/mysteries/the-last-night-at-fjell",
      "teaser": "February 1928: a snowstorm has cut the Fjell mountain hotel off from the world. On the last evening before the hotel closes, its owner lies dead in his tower room. Until the snowplow train arrives, you sit by the fireplace with everyone who could have done it.",
      "roles": [
        {
          "name": "Margit Haugen",
          "role": "Director of the Fjell Mountain Hotel",
          "text": "Margit has run the hotel since 1912 and knows every creaking floorboard in it. Tonight she is giving the farewell dinner for the last guests; as of tomorrow she no longer has a position."
        },
        {
          "name": "Eirik Brekke",
          "role": "The hotel's mountain guide and ski instructor",
          "text": "For eight winters Eirik has led the guests through the high mountains and kept charge of the ski room. He says little, and in any weather he can tell when it is about to turn."
        },
        {
          "name": "Liv Mørk",
          "role": "The Consul's daughter",
          "text": "Liv grew up in the hotel and has kept house for her father since her mother died. She learned of the hotel's sale from the newspaper."
        },
        {
          "name": "Doctor S. Aas",
          "role": "A doctor from Bergen, regular guest",
          "text": "Doctor Aas has a practice in Bergen and has come to Fjell for two weeks every winter for many years, always staying in Room 7. In the house Aas is thought of as quiet, helpful and a good listener."
        },
        {
          "name": "Jo Vik",
          "role": "Takes photographs for an illustrated magazine from Oslo",
          "text": "Jo Vik is here to photograph the hotel's last evening for an illustrated magazine and has set up a darkroom in the old linen room. It is Jo's first time at Fjell, and Jo looks at everything very closely."
        },
        {
          "name": "Nils Ødegaard",
          "role": "Stationmaster of the Fjell railway stop",
          "text": "For twenty years Nils has kept the little stop below the hotel, with its telegraph and its signal lamps. He likes to tell how things used to be on the line. Tonight the storm has left him stranded at the hotel."
        }
      ]
    },
    "de": {
      "title": "Die letzte Nacht in Fjell",
      "genre": "Historisch",
      "setting": "Ein norwegisches Berghotel, 1928",
      "path": "/krimis/die-letzte-nacht-in-fjell"
    }
  },
  {
    "id": "murder-before-hibernation",
    "players": "6–8",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/murder-before-hibernation.jpg",
    "moods": [
      "cosy"
    ],
    "occasions": [
      "birthday"
    ],
    "menu": {
      "starter": "granola-berry-smoothie-bowl",
      "main": "creamy-roasted-red-pepper-tomato-pasta",
      "dessert": "chocolate-banana-ice-cream"
    },
    "recipes": [
      "granola-berry-smoothie-bowl",
      "chocolate-banana-ice-cream",
      "thick-mango-chia-pudding",
      "crunchy-chocolate-nut-granola",
      "blueberry-chocolate-banana-ice-cream"
    ],
    "en": {
      "title": "Murder Before Hibernation",
      "genre": "Fairytale",
      "setting": "An autumn forest of talking animals",
      "path": "/en/mysteries/murder-before-hibernation",
      "teaser": "Bruno Bear invites the forest to a farewell supper in his den before he lies down for hibernation. By dessert one guest is missing, and hoarfrost lies along the brook. You work out together which animal at the table knows more than it says.",
      "roles": [
        {
          "name": "Bruno Bear",
          "role": "The host, Elder of the Forest",
          "text": "Bruno is the Elder of the Forest and gives the farewell supper in his den, “The Honey Paw,” before he lies down for hibernation. He has been yawning since the afternoon and still refuses to give up keeping an eye on things. At the end of the evening he means to decide whether Kuno may spend the winter with him."
        },
        {
          "name": "Frieda Fox",
          "role": "The forest police officer",
          "text": "Frieda is the forest police officer: cap, duty book, sharp nose. She settles disputes over hiding places and writes up every predator kill. Since summer she has seemed tired and buttoned-up."
        },
        {
          "name": "Dieter Badger",
          "role": "The digger of the forest",
          "text": "Dieter digs the tunnels, cellars and pits for the whole forest and smells more underground than others do above it. He says little and looks forward to his long winter rest. His burrow lies down on the Brook Path."
        },
        {
          "name": "Hanna Magpie",
          "role": "The messenger, collector of shiny things",
          "text": "Hanna flies messages all through the forest, which is why she always knows first what's going on. Whatever glints draws her in; she can't help it and has stopped apologizing for it."
        },
        {
          "name": "Egon Squirrel",
          "role": "Widower, father of two young ones, Jutta's neighbor",
          "text": "Egon lives in the drafty upper hollow of the Old Oak, right above Jutta, with whom he has been feuding for ten years. In spring the hawk took his wife; since then he has been raising two young ones alone. He is forgetful, and the forest laughs about it."
        },
        {
          "name": "Kuno Cuckoo",
          "role": "The migratory bird who stayed behind",
          "text": "Kuno missed the flight south in August and has been round, charming and the best storyteller in the forest ever since. He turns every little thing into an adventure and pecks from every plate within reach. Today he urgently needs winter quarters."
        },
        {
          "name": "Mika Deer",
          "role": "The runner of the forest",
          "text": "Mika is the fastest in the forest and the jumpiest: she barks at every crack, and afterward she apologizes for it. She carries the messages other animals are too slow for, and she has a soft heart for everyone who can't cope."
        },
        {
          "name": "Maria Mouse",
          "role": "The herbalist and baker",
          "text": "Maria knows every herb in the forest, binds wounds, and bakes for Bruno's feasts, tonight the honey cake. She is small and quick and never forgets who owes her something."
        }
      ]
    },
    "de": {
      "title": "Mord vor dem Winterschlaf",
      "genre": "Märchenhaft",
      "setting": "Der herbstliche Tierwald",
      "path": "/krimis/mord-vor-dem-winterschlaf"
    }
  },
  {
    "id": "radio-silence-on-ares",
    "players": "6–8",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/radio-silence-on-ares.jpg",
    "moods": [
      "scifi"
    ],
    "occasions": [
      "new-years-eve",
      "birthday"
    ],
    "menu": {
      "starter": "dragon-fruit-smoothie",
      "main": "peanut-spicy-udon",
      "dessert": "dragonfruit-mango-sorbet"
    },
    "recipes": [
      "dragon-fruit-smoothie",
      "peanut-spicy-udon",
      "dragonfruit-mango-sorbet",
      "korean-popcorn-chicken",
      "crispy-korean-tofu"
    ],
    "en": {
      "title": "Radio Silence on Ares",
      "genre": "Sci-fi",
      "setting": "A Mars station in 2152",
      "path": "/en/mysteries/radio-silence-on-ares",
      "teaser": "For three days a dust storm has been raging over Ares Station on Mars, and the antenna is down. After dinner the commander lies dead in the observation dome. Until the radio window opens in the morning, the crew has to solve the case on its own.",
      "roles": [
        {
          "name": "Kim Varga",
          "role": "Head of Supply and Galley",
          "text": "Kim keeps the supplies in order and turns freeze-dried rations into meals the crew talks about for days afterward. Tonight Kim has invited everyone to dinner in the mess."
        },
        {
          "name": "Dario Ferrante",
          "role": "Shuttle Pilot",
          "text": "Dario flies the shuttle between the station and orbit and considers himself the best pilot on Mars. In the storm he is stuck like everyone else, and bored out of his mind."
        },
        {
          "name": "Dr. Yuki Hartmann",
          "role": "Head of Geology and Drilling Program",
          "text": "Yuki led the deepest drilling operation on Mars; the first drill core from 400 meters down is her pride and joy. Without her drilling program, the station would not exist."
        },
        {
          "name": "Sanna Kowalczyk",
          "role": "Communications and Navigation Officer",
          "text": "Sanna is the voice of the station: every message from Earth crosses her desk. Since the antenna failed in the storm, she has been trying to get it working again."
        },
        {
          "name": "Ezra Moll",
          "role": "Botany and Hydroponics",
          "text": "Ezra tends the greenhouse that grows every fresh tomato on the station and talks to the plants when no one is listening. Ezra is the youngest crew member."
        },
        {
          "name": "Dr. Lena Okafor",
          "role": "Station Physician",
          "text": "Lena patches up cuts, measures radiation doses and knows every crew member's medical file. She's the first one people call and the last to leave."
        },
        {
          "name": "Tomás Reyes",
          "role": "Chief Engineer, Life Support and Power",
          "text": "Tomás keeps the air, water and power running and knows every pipe on the station by its first name. Since the storm he barely sleeps."
        },
        {
          "name": "Viktor Sandström",
          "role": "Envoy of the Operating Company (Nereid Consortium)",
          "text": "Viktor has been on Ares for two weeks, sent by the consortium to assess whether the station is still worth it. He is polite, well dressed and asks a lot of questions."
        }
      ]
    },
    "de": {
      "title": "Funkstille auf Ares",
      "genre": "Sci-Fi",
      "setting": "Eine Marsstation im Jahr 2152",
      "path": "/krimis/funkstille-auf-ares"
    }
  },
  {
    "id": "closing-bell-on-the-24th-floor",
    "players": "6–7",
    "hours": 3,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/closing-bell-on-the-24th-floor.jpg",
    "moods": [
      "glamorous"
    ],
    "occasions": [
      "birthday",
      "team-event"
    ],
    "menu": {
      "starter": "mango-passionfruit-smoothie",
      "main": "peanut-spicy-udon",
      "dessert": "lemon-sorbet"
    },
    "recipes": [
      "mango-passionfruit-smoothie",
      "lemon-sorbet",
      "kiwi-sorbet",
      "granola-mango-berry-smoothie-bowl",
      "crunchy-chicken-burger"
    ],
    "en": {
      "title": "Closing Bell on the 24th Floor",
      "genre": "Modern / Business",
      "setting": "The executive floor of a corporation",
      "path": "/en/mysteries/closing-bell-on-the-24th-floor",
      "teaser": "On the eve of the annual results press conference, the CEO of the Vandrell Group sits dead at his desk on the 24th floor. For hours, no one has reached the floor without an access card. You'll work out who did it at the table.",
      "roles": [
        {
          "name": "Robin Castell",
          "role": "Head of Investor Relations & Communications",
          "text": "Robin sells the market every number as good news and knows every business journalist by first name. Nobody in the building knows better what a headline costs."
        },
        {
          "name": "Felix Brenner",
          "role": "Executive Assistant to the CEO",
          "text": "Felix is the youngest on the floor and has been Rehberg's assistant for a year. He is ambitious and quick, and you can still see his nerves."
        },
        {
          "name": "Samir Haddad",
          "role": "Head of IT Security",
          "text": "Samir sees what happens on the Vandrell Group network and keeps quiet about it, as his job requires. He is thorough and trusts only what can be logged."
        },
        {
          "name": "Adrian Keller",
          "role": "General Counsel, Legal & Compliance",
          "text": "Adrian is the lawyer on the executive board and writes the rules everyone in the group is supposed to follow. His manner is courteous; on the substance he does not give way."
        },
        {
          "name": "Nora Lindqvist",
          "role": "Head of the Executive Office",
          "text": "Nobody gets to Konrad Rehberg without passing Nora's desk. She knows who was with him and when, and she doesn't talk about it."
        },
        {
          "name": "Dr. Isabel Thalberg",
          "role": "Head of Group Accounting",
          "text": "Isabel has run Group Accounting at Vandrell Group for eleven years. She works quietly and precisely, and without her no annual closing gets finished."
        },
        {
          "name": "Helena Voss",
          "role": "Chief Financial Officer",
          "text": "For six years Helena has been responsible for the Vandrell Group's numbers. She is precise and impatient, and she thinks she would make the better CEO."
        }
      ]
    },
    "de": {
      "title": "Schlusskurs im 24. Stock",
      "genre": "Modern / Business",
      "setting": "Die Vorstandsetage eines Konzerns",
      "path": "/krimis/schlusskurs-im-24-stock"
    }
  },
  {
    "id": "witching-hour-at-ravenmoor",
    "players": "6–7",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/witching-hour-at-ravenmoor.jpg",
    "moods": [
      "spooky"
    ],
    "occasions": [
      "halloween"
    ],
    "menu": {
      "starter": "",
      "main": "creamy-sucuk-carbonara",
      "dessert": "healthy-raspberry-chocolate-nice-cream"
    },
    "recipes": [
      "creamy-sucuk-carbonara",
      "healthy-raspberry-chocolate-nice-cream",
      "creamy-hokkaido-pumpkin-pasta",
      "mango-choc-sorbet"
    ],
    "en": {
      "title": "Witching Hour at Ravenmoor",
      "genre": "Historical",
      "setting": "A haunted castle, Halloween 1986",
      "path": "/en/mysteries/witching-hour-at-ravenmoor",
      "teaser": "On Halloween night 1986, the horror show Witching Hour is broadcasting live from Ravenmoor Castle when its host is found dead in the middle of the broadcast. The storm has flooded the only bridge to the mainland — no one can leave the castle anymore. Which of you seven did it?",
      "roles": [
        {
          "name": "Morgan Ravenmoor",
          "role": "Lord/Lady of Ravenmoor Castle, host of the ball",
          "text": "Morgan Ravenmoor is the last member of a family that has lived at Ravenmoor Castle for seven centuries. Tonight Morgan hosts the great ball, exactly two hundred years to the day after the fall of the Grey Lady, and all of Great Britain is meant to watch on television."
        },
        {
          "name": "Jamie Blackwood",
          "role": "Camera Operator for the show",
          "text": "Jamie Blackwood is the camera for \"Witching Hour\" — twenty years old, on the team since 1985, and quicker with a cable than most are with a match. Jamie prefers to see the world through the viewfinder."
        },
        {
          "name": "Father Callum Doyle",
          "role": "The village's Catholic priest",
          "text": "Father Callum Doyle has been the priest in the village below Ravenmoor for two years. Desmond Crane invited him to bless the Tower Room before the broadcast, and Father Doyle came because he felt someone here ought to watch over the souls."
        },
        {
          "name": "Robin Hale",
          "role": "Producer, \"Witching Hour with Desmond Crane\"",
          "text": "Robin Hale has produced \"Witching Hour\" since 1984 — the show that brings half of Britain to the television on Friday nights. Without Robin, there is no broadcast schedule, no budget, and no coffee in the Broadcast Van."
        },
        {
          "name": "Sam Kincaid",
          "role": "Bestselling Horror Author, Guest of Honor",
          "text": "Sam Kincaid has conquered the bestseller lists with three horror novels and has been called, for years now, the darkest voice in British literature by the press. Morgan invited Sam to Ravenmoor as the guest of honor — for the press, and for the atmosphere of the evening."
        },
        {
          "name": "Dr. Evelyn Shaw",
          "role": "Parapsychologist, scientific advisor to the show",
          "text": "Dr. Evelyn Shaw measures what others only feel: cold spots, humidity, electromagnetic fields. For the past year she has been the scientific advisor to \"Witching Hour,\" and tonight she has set up her equipment at the most famous haunted site in Scotland. She doesn't trust feelings. She trusts logs."
        },
        {
          "name": "Madame Lucinda Vane",
          "role": "Medium and Spiritist",
          "text": "Madame Lucinda Vane has spoken to the dead for thirty years, or so her calling card says. She has been a guest at Ravenmoor for three weeks now, brought in to calm the Grey Lady, and tonight she means to show everyone what she can do."
        }
      ]
    },
    "de": {
      "title": "Geisterstunde auf Ravenmoor",
      "genre": "Historisch",
      "setting": "Ein Spukschloss, Halloween 1986",
      "path": "/krimis/geisterstunde-auf-ravenmoor"
    }
  },
  {
    "id": "the-night-of-the-waxworks",
    "players": "8–10",
    "hours": 3,
    "difficulty": "tricky",
    "price": 8.99,
    "image": "assets/img/krimi/the-night-of-the-waxworks.jpg",
    "moods": [
      "spooky"
    ],
    "occasions": [
      "birthday",
      "halloween"
    ],
    "menu": {
      "starter": "baba-ganoush",
      "main": "creamy-sucuk-carbonara",
      "dessert": "avocado-ice-cream"
    },
    "recipes": [
      "avocado-ice-cream",
      "strawberry-pineapple-sorbet",
      "yellow-watermelon-sorbet"
    ],
    "en": {
      "title": "The Night of the Waxworks",
      "genre": "Historical",
      "setting": "A Halloween case in a hotel full of wax figures",
      "path": "/en/mysteries/the-night-of-the-waxworks",
      "teaser": "Halloween at Hotel Marrow, an old waxworks museum on the harbor of Nebelstein: at midnight the master of the house will announce who gets the place. Then he is found on his throne chair among his own figures, dead. A storm surge has closed the coastal road – and one of you knows more.",
      "roles": [
        {
          "name": "Marlene Vogt",
          "role": "Hotel manager",
          "text": "Marlene has run Hotel Marrow for eleven years and knows every key, every invoice and every rumor in the house. Punctual to the point of pain, Marlene looks at the clock more often than at the guests tonight."
        },
        {
          "name": "Tilda Ahlers",
          "role": "Actor in the Chamber of Horrors",
          "text": "Tilda plays the ghost of the Poisoner in the basement of Hotel Marrow and leads the guests through the Chamber of Horrors. In the séance, Tilda gives the spirit voice behind the fireplace curtain, and nobody except Marlene and Mirabel knows about it."
        },
        {
          "name": "Mirabel Dorn",
          "role": "Medium hired for the séance",
          "text": "Mirabel Dorn has led spirit invocations for thirty years and tonight sits with her tarot table in the corner of the salon. She likes to talk about the “house that listens,” whispers, and reads meaning into every sign."
        },
        {
          "name": "Dr. Benedikt Falk",
          "role": "Family doctor and regular guest",
          "text": "Dr. Falk is Cornelius Marrow’s oldest friend, practices in Nebelstein, and smokes the same pipe mixture as his friend on every occasion. He considers séances hocus-pocus and would rather drink his cognac."
        },
        {
          "name": "Viktor Halden",
          "role": "Investor",
          "text": "Viktor Halden buys hotels with a history and sells them as an experience. He has bid €14 million for Hotel Marrow and negotiates at every opportunity, even over the canapés."
        },
        {
          "name": "Ines Hartung",
          "role": "Appraiser for the auction house Kessler & Rohde",
          "text": "Ines authenticates historic wax figures for the auction house Kessler & Rohde, and at Hotel Marrow she is to assess the collection ahead of its sale. She likes to explain how to tell real wax, and lets no wrong word about it stand."
        },
        {
          "name": "Leopold Marrow",
          "role": "Head bartender",
          "text": "Leopold has run the salon bar for fifteen years and knows every guest’s favorite drink. As the owner’s only son, he knows his father is deciding the future of the house tonight."
        },
        {
          "name": "Greta Nolte",
          "role": "Blogger, “Nebelstein After Midnight”",
          "text": "Greta writes about haunted places and ghost houses, and she invited herself to the gala as a press guest. Her phone is always raised, and no shiver goes unphotographed."
        },
        {
          "name": "Fenna Ostermann",
          "role": "Conservator of the wax figures",
          "text": "Fenna has restored the figures of Hotel Marrow for nine years and lives under the roof. She talks about the wax figures as if they were people, wears the studio key on her belt, and steers clear of every argument."
        },
        {
          "name": "Oskar Pfeiffer",
          "role": "Night porter",
          "text": "Oskar has sat in the porter’s lodge of Hotel Marrow for forty years and logs every call, every guest and every key. He knows the house better than the master of the house does, and he rarely says more than he is asked."
        }
      ]
    },
    "de": {
      "title": "Das Wachsfigurenhotel",
      "genre": "Historisch",
      "setting": "Halloween in einem Hotel voller Wachsfiguren",
      "path": "/krimis/das-wachsfigurenhotel"
    }
  },
  {
    "id": "the-last-waltz",
    "players": "6–7",
    "hours": 3,
    "difficulty": "medium",
    "price": 8.99,
    "image": "assets/img/krimi/the-last-waltz.jpg",
    "moods": [
      "glamorous"
    ],
    "occasions": [
      "birthday",
      "halloween"
    ],
    "menu": {
      "starter": "strawberry-smoothie",
      "main": "creamy-broccoli-salmon-pasta",
      "dessert": "peach-sorbet"
    },
    "recipes": [
      "creamy-broccoli-salmon-pasta",
      "peach-sorbet"
    ],
    "en": {
      "title": "The Last Waltz",
      "genre": "Modern / Business",
      "setting": "A Franconian wedding night",
      "path": "/en/mysteries/the-last-waltz",
      "teaser": "Marco was only supposed to play the corpse on his wedding night. At midnight he doesn't get up, and a storm keeps everyone stuck in the country inn. You work out at the table who did it.",
      "roles": [
        {
          "name": "Ingrid Haberland",
          "role": "The bride, widow of a car dealer",
          "text": "After thirty years at the dealership and three years as a widow, Ingrid has decided to be happy once more, and loudly. Today she married her dance teacher, and she won't let anyone spoil her mood, least of all her children."
        },
        {
          "name": "Katrin Haberland",
          "role": "Ingrid's daughter, manages a bank branch",
          "text": "Katrin checks loans, people and wedding speeches with the same raised eyebrow. She considers her new stepfather, five years younger than she is, the worst deal her mother has ever made."
        },
        {
          "name": "Tobias Haberland",
          "role": "Ingrid's son, runs the family car dealership",
          "text": "Tobias is Ingrid's son and has run Haberland Motors since his father died. He has been selling cars for twenty years, prices everything in euros and likes to say the total out loud, even at his mother's wedding to her dance teacher."
        },
        {
          "name": "Svenja Kraus",
          "role": "Marco's former partner, co-owner of Bellini Dance School",
          "text": "Svenja danced with Marco for twelve years and taught Ingrid and him the wedding waltz. Since her knee stopped letting her compete, she teaches, and on stairs she is slow."
        },
        {
          "name": "Ronny Pfeiffer",
          "role": "The DJ, Marco’s helper in the game",
          "text": "Ronny has been spinning records at Franconian weddings for thirty years and knows the request list before the family has written it. Tonight he also announces Marco’s surprise. He wears a sparkly sport coat, a headset around his neck, and the right song title for every occasion."
        },
        {
          "name": "Harald “Harry” Pohl",
          "role": "Neighbor, best friend of the late Heinz, Ingrid's wedding witness",
          "text": "Harry has lived next door to the Haberlands for forty years, carried Heinz to his grave and drove Ingrid to city hall today. He likes to tell stories about the old days and remembers everything, including how many beers someone has had."
        },
        {
          "name": "Rosi Wiesner",
          "role": "Marco's mother",
          "text": "Rosi is six years younger than the bride and makes sure everyone knows it. She raised Marco alone and thinks nobody is good enough for him, Ingrid included."
        }
      ]
    },
    "de": {
      "title": "Der letzte Walzer",
      "genre": "Modern / Business",
      "setting": "Hochzeitsnacht in Franken",
      "path": "/krimis/der-letzte-walzer"
    }
  }
];

var KRIMI_PREVIEWS = [];
/* /Daten */
/** Sichtbare Beschriftungen je Sprache – passend zu KRIMI_SITE.lang. */
var KRIMI_LABELS = {
  en: {
    players: "players",
    duration: function (hours) { return "approx. " + hours + " hrs"; },
    toCase: "View case",
    getCase: function (price) { return "Get the case – " + price; },
    seasonal: "Seasonal pick",
    perfectFor: "Perfect for:",
    difficultyLevel: "Difficulty",
    /* TODO: Erklärungen mit Murdernight abgleichen – wie definieren sie
       "Medium" und "Tricky"? */
    difficultyHelp: {
      easy: "Easy: the clues lead fairly directly to the culprit – good for a first murder mystery night.",
      medium: "Medium: some clues only make sense together – fine for mixed groups.",
      tricky: "Tricky: the decisive clues are well hidden – for groups who like a real puzzle."
    },
    moods: { cosy: "Cosy", spooky: "Spooky", glamorous: "Glamorous", scifi: "Sci-fi" },
    filters: {
      players: "Players",
      mood: "Mood",
      occasion: "Occasion",
      count: function (shown, all) {
        return shown === all ? "All " + all + " cases" : shown + " of " + all + " cases";
      },
      reset: "Reset"
    },
    playerBuckets: [[5, 6], [7, 9], [10, 13]],
    seasonalBanner: function (title, occasion) {
      return { short: title + " · seasonal pick", long: title + " – the murder mystery for your " + occasion };
    },
    menuFor: "Cook for",
    occasions: {
      christmas: "Christmas party",
      "office-christmas": "Office Christmas party",
      halloween: "Halloween party",
      "new-years-eve": "New Year's Eve",
      birthday: "Birthday",
      "game-night": "Game night",
      "team-event": "Office party"
    },
    toGame: "To the game",
    toCases: "See the cases",
    allCases: function (count) { return "See all " + count + " cases"; },
    newTab: "opens Murdernight in a new tab",
    hintEyebrow: "Murder mystery dinner",
    hintText: "This dish is part of a murder mystery dinner menu.",
    hintTextGeneric: "Cooking for friends? Make it a murder mystery night.",
    hintDetailGeneric: function (count, price) {
      return count + " cases to print at home · " + price + " each";
    },
    difficulty: { easy: "Easy", medium: "Medium", tricky: "Tricky" },
    coverAlt: function (title, setting) {
      return "Cover of the murder mystery dinner " + title + (setting ? " – " + setting : "");
    },
    locale: "en-IE"
  },
  de: {
    players: "Personen",
    duration: function (hours) {
      return "ca. " + String(hours).replace(".", ",") + " Std.";
    },
    toCase: "Zum Fall",
    getCase: function (price) { return "Fall holen – " + price; },
    seasonal: "Passt zur Saison",
    perfectFor: "Ideal für:",
    difficultyLevel: "Schwierigkeit",
    difficultyHelp: {
      easy: "Leicht: Die Hinweise führen recht direkt zum Täter – gut für den ersten Krimiabend.",
      medium: "Mittel: Manche Hinweise ergeben erst zusammen Sinn – passt für gemischte Gruppen.",
      tricky: "Knifflig: Die entscheidenden Hinweise sind gut versteckt – für Gruppen, die gern rätseln."
    },
    moods: { cosy: "Gemütlich", spooky: "Gruselig", glamorous: "Glamourös", scifi: "Sci-Fi" },
    filters: {
      players: "Personen",
      mood: "Stimmung",
      occasion: "Anlass",
      count: function (shown, all) {
        return shown === all ? "Alle " + all + " Fälle" : shown + " von " + all + " Fällen";
      },
      reset: "Zurücksetzen"
    },
    playerBuckets: [[5, 6], [7, 9], [10, 13]],
    seasonalBanner: function (title, occasion) {
      return { short: title + " · passt zur Saison", long: title + " – der Krimi für deine " + occasion };
    },
    menuFor: "Menü für",
    occasions: {
      christmas: "Weihnachtsfeier",
      "office-christmas": "Firmen-Weihnachtsfeier",
      halloween: "Halloween",
      "new-years-eve": "Silvester",
      birthday: "Geburtstag",
      "game-night": "Spieleabend",
      "team-event": "Teamevent"
    },
    toGame: "Zum Spiel",
    toCases: "Zu den Fällen",
    allCases: function (count) { return "Alle " + count + " Fälle ansehen"; },
    newTab: "öffnet Murdernight in neuem Tab",
    hintEyebrow: "Krimi-Dinner",
    hintText: "Dieses Gericht ist Teil eines Krimi-Dinner-Menüs.",
    hintTextGeneric: "Kochst du für Freunde? Mach einen Krimiabend daraus.",
    hintDetailGeneric: function (count, price) {
      return count + " Fälle zum Ausdrucken · je " + price;
    },
    difficulty: { easy: "Leicht", medium: "Mittel", tricky: "Knifflig" },
    coverAlt: function (title, setting) {
      return "Cover des Krimi-Dinners " + title + (setting ? " – " + setting : "");
    },
    locale: "de-DE"
  }
};

/**
 * Der eine Weg zu einem Link nach Murdernight.
 *
 *   krimiUrl("/en/shop")                          -> … ?utm_campaign=krimi-dinner
 *   krimiUrl("/en/shop", KRIMI_SITE.recipeCampaign) -> … ?utm_campaign=krimi-dinner-rezept
 *   krimiUrl(path, null, "the-comet-vintage")     -> … &utm_content=the-comet-vintage
 *
 * utm_content sagt, welcher Link geklickt wurde: bei Fallkarten die id des
 * Falls, bei allgemeinen Knöpfen deren Stelle (z. B. "closing-cta").
 *
 * Kein Link zu Murdernight wird irgendwo von Hand geschrieben – nur so
 * lässt sich ein UTM-Parameter später an einer Stelle ändern.
 */
function krimiUrl(path, campaign, content) {
  var params = [];

  Object.keys(KRIMI_SITE.utm).forEach(function (key) {
    var value =
      key === "utm_campaign" && campaign ? campaign : KRIMI_SITE.utm[key];
    params.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
  });
  if (content) params.push("utm_content=" + encodeURIComponent(content));
  // Wie mn_url() in tools/cases.py: zusätzlich ref= (seit 2.11.2026).
  if (KRIMI_SITE.ref) params.push("ref=" + encodeURIComponent(KRIMI_SITE.ref));

  return (
    KRIMI_SITE.base[KRIMI_SITE.lang] +
    path +
    (path.indexOf("?") === -1 ? "?" : "&") +
    params.join("&")
  );
}

/** Die Fälle, die es in der eingestellten Sprache gibt. */
function krimiCases() {
  return KRIMI_CASES.filter(function (item) {
    return Boolean(item[KRIMI_SITE.lang]);
  });
}

/** Hat der Fall heute Saison (Feld "seasonal")? */
function krimiInSeason(item, date) {
  var month = (date || new Date()).getMonth() + 1;
  return Boolean(item.seasonal && item.seasonal.indexOf(month) !== -1);
}

/** Wie krimiCases(), aber Fälle mit Saison stehen vorn. */
function krimiCasesBySeason() {
  var cases = krimiCases();
  return cases
    .filter(function (item) { return krimiInSeason(item); })
    .concat(cases.filter(function (item) { return !krimiInSeason(item); }));
}

/** "5–7" -> [5, 7], "6" -> [6, 6] */
function krimiPlayerRange(item) {
  var numbers = String(item.players).match(/\d+/g) || [];
  var low = Number(numbers[0]);
  return [low, Number(numbers[1] || low)];
}

/** 16.9 -> "€16.90" (en) bzw. "16,90 €" (de) */
function krimiPrice(value) {
  return new Intl.NumberFormat(KRIMI_LABELS[KRIMI_SITE.lang].locale, {
    style: "currency",
    currency: "EUR"
  }).format(value);
}
