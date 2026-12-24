// MERK: menyen er forhåndsrendret inn i HTML-en (for Google og KI-søk). Etter endring her: kjør
//   python C:/Users/adria/website-mirrors/_verktoy/forhandsrender-meny.py <meny-side.html>
// på både norsk og engelsk menyside, ellers viser HTML-kilden gammel meny (nettleseren viser alltid riktig).
const MENU_DATA = [
  {
    "category": "Small Dishes",
    "items": [
      {
        "name": "Spicy Edamame",
        "price": "99,-",
        "desc": "Krydrede edamamebønner med kimchi og limejuice",
        "lines": [
          "Krydrede edamamebønner med kimchi og limejuice"
        ],
        "allergens": "Allergener: Soya, hvete"
      },
      {
        "name": "Edamame with Salt",
        "price": "95,-",
        "desc": "Edamamebønner med havsalt",
        "lines": [
          "Edamamebønner med havsalt"
        ],
        "allergens": "Allergener: Soya"
      },
      {
        "name": "NEW Salmon Tataki",
        "price": "209,-",
        "desc": "Lett flambert laks, salatmix, yuzu ponzu, sterk kizami wasabi, røkt sildekaviar og gressløk.",
        "lines": [
          "Lett flambert laks, salatmix, yuzu ponzu, sterk kizami wasabi, røkt sildekaviar og gressløk."
        ],
        "allergens": "Allergener: Fisk, soya, sennep"
      },
      {
        "name": "NEW Tuna Tataki",
        "price": "235,-",
        "desc": "Sesamstekt tunfisk, yuzu ponzu, sriracha, syltet japansk takuan og gressløk.",
        "lines": [
          "Sesamstekt tunfisk, yuzu ponzu, sriracha, syltet japansk takuan og gressløk."
        ],
        "allergens": "Allergener: Fisk, soya, sesam"
      },
      {
        "name": "Seaweed Salad",
        "price": "79,-",
        "desc": "Sjøgressalat",
        "lines": [
          "Sjøgressalat"
        ],
        "allergens": "Allergener: Soya, sesam, hvete (gluten)"
      },
      {
        "name": "Tempura Starter",
        "price": "149,-",
        "desc": "Fritert scampi servert med salatmix, agurk, avokado, sjøgressalat, yuzu-majones og teriyakisaus",
        "lines": [
          "Fritert scampi servert med salatmix, agurk, avokado, sjøgressalat, yuzu-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Gluten (hvete), skalldyr, egg, soya, sesam"
      },
      {
        "name": "Scallop Starter",
        "price": "159,-",
        "desc": "Fritert kamskjell servert med salatmix, agurk, avokado, sjøgressalat, yuzu-majones, teriyakisaus, ørretrogn og gressløk",
        "lines": [
          "Fritert kamskjell servert med salatmix, agurk, avokado, sjøgressalat, yuzu-majones, teriyakisaus, ørretrogn og gressløk"
        ],
        "allergens": "Allergener: Gluten (hvete), bløtdyr, egg, soya, sesam"
      },
      {
        "name": "Chicken Gyoza (3 stk)",
        "price": "125,-",
        "desc": "Kyllingdumplings servert med yuzu-emulsjon og sprøstekt løk",
        "lines": [
          "Kyllingdumplings servert med yuzu-emulsjon og sprøstekt løk"
        ],
        "allergens": "Allergener: Gluten (hvete), soya"
      },
      {
        "name": "Yakitori Sticks (3 stk)",
        "price": "129,-",
        "desc": "Kyllingspyd med salatmix, sjøgressalat, teriyakisaus, japansk pepper og sesam",
        "lines": [
          "Kyllingspyd med salatmix, sjøgressalat, teriyakisaus, japansk pepper og sesam"
        ],
        "allergens": "Allergener: Gluten (hvete), soya, sesam"
      },
      {
        "name": "Vegetarian Spring Rolls (2 stk)",
        "price": "99,-",
        "desc": "Vegetariske vårruller",
        "lines": [
          "Vegetariske vårruller"
        ],
        "allergens": "Allergener: Gluten (hvete), egg"
      },
      {
        "name": "Chicken Spring Rolls (2 stk)",
        "price": "119,-",
        "desc": "Vårruller med kylling",
        "lines": [
          "Vårruller med kylling"
        ],
        "allergens": "Allergener: Gluten (hvete), egg"
      }
    ]
  },
  {
    "category": "Poke Bowl",
    "items": [
      {
        "name": "Vegetarian",
        "price": "235,-",
        "desc": "Sushiris, salatmix, sjøgressalat, syltet daikonreddik, edamame, jordbær, avokado, agurk, wasabi-majones og teriyakisaus",
        "lines": [
          "Sushiris, salatmix, sjøgressalat, syltet daikonreddik, edamame, jordbær, avokado, agurk, wasabi-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Gluten (hvete), egg, soya, sesam, sennep"
      },
      {
        "name": "Salmon",
        "price": "255,-",
        "desc": "Sushiris, salatmix, agurk, avokado, sjøgressalat, edamame, ponzusaus, chilimajones og teriyakisaus",
        "lines": [
          "Sushiris, salatmix, agurk, avokado, sjøgressalat, edamame, ponzusaus, chilimajones og teriyakisaus"
        ],
        "allergens": "Allergener: Fisk, egg, soya, sesam, gluten (hvete)"
      },
      {
        "name": "Tempura",
        "price": "249,-",
        "desc": "Sushiris, salatmix, agurk, avokado, sjøgressalat, edamame, tempura scampi, chilimajones og teriyakisaus",
        "lines": [
          "Sushiris, salatmix, agurk, avokado, sjøgressalat, edamame, tempura scampi, chilimajones og teriyakisaus"
        ],
        "allergens": "Allergener: Gluten (hvete), skalldyr, egg, soya, sesam"
      },
      {
        "name": "Mix",
        "price": "269,-",
        "desc": "Sushiris, salatmix, agurk, avokado, sjøgressalat, edamame, laks, tunfisk og hamachi, ponzusaus, chilimajones og teriyakisaus",
        "lines": [
          "Sushiris, salatmix, agurk, avokado, sjøgressalat, edamame, laks, tunfisk og hamachi, ponzusaus, chilimajones og teriyakisaus"
        ],
        "allergens": "Allergener: Fisk, egg, soya, sesam, gluten (hvete)"
      }
    ]
  },
  {
    "category": "Signature Sashimi / 6 skiver",
    "items": [
      {
        "name": "Salmon",
        "price": "199,-",
        "desc": "Laks med jalapeñosaus og ørretrogn",
        "lines": [
          "Laks med jalapeñosaus og ørretrogn"
        ],
        "allergens": "Allergener: Fisk"
      },
      {
        "name": "Hamachi",
        "price": "239,-",
        "desc": "Hamachi med ponzu, kizami wasabi, togarashi og gressløk",
        "lines": [
          "Hamachi med ponzu, kizami wasabi, togarashi og gressløk"
        ],
        "allergens": "Allergener: Fisk, soya, sennep"
      },
      {
        "name": "Tuna",
        "price": "219,-",
        "desc": "Tunfisk med sjøgressalat, trøffel-ponzu, sprøstekt løk og vårløk",
        "lines": [
          "Tunfisk med sjøgressalat, trøffel-ponzu, sprøstekt løk og vårløk"
        ],
        "allergens": "Allergener: Fisk, soya, gluten (hvete), sesam"
      },
      {
        "name": "Scallop",
        "price": "229,-",
        "desc": "Kamskjell med sjøgressalat, yuzu-ponzu, furikake, gressløk og røkt silderogn",
        "lines": [
          "Kamskjell med sjøgressalat, yuzu-ponzu, furikake, gressløk og røkt silderogn"
        ],
        "allergens": "Allergener: Bløtdyr, soya, gluten (hvete), sesam"
      }
    ]
  },
  {
    "category": "Nigiri / 2 stk",
    "items": [
      {
        "name": "Laks",
        "price": "79,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Fisk, soya, gluten"
      },
      {
        "name": "Tunfisk",
        "price": "89,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Fisk, soya, gluten"
      },
      {
        "name": "Hamachi",
        "price": "95,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Fisk, soya, gluten"
      },
      {
        "name": "Ebi",
        "price": "79,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Skalldyr, soya, gluten"
      },
      {
        "name": "Kamskjell",
        "price": "89,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Bløtdyr, soya, gluten"
      }
    ]
  },
  {
    "category": "Flambert Nigiri / 2 stk",
    "items": [
      {
        "name": "Laks",
        "price": "85,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Fisk, soya"
      },
      {
        "name": "Kamskjell",
        "price": "95,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Bløtdyr, soya, egg"
      },
      {
        "name": "Hamachi",
        "price": "115,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergener: Fisk, soya"
      }
    ]
  },
  {
    "category": "Futo Maki (6 biter)",
    "items": [
      {
        "name": "Softshell Maki",
        "price": "185,-",
        "desc": "Fritert softshell krabbe, agurk, avokado, tobiko og chilimajones",
        "lines": [
          "Fritert softshell krabbe, agurk, avokado, tobiko og chilimajones"
        ],
        "allergens": "Allergener: Skalldyr, gluten (hvete), soya, sesam"
      },
      {
        "name": "Hot Roll",
        "price": "185,-",
        "desc": "Laks med agurk, vårløk, sriracha, spicy mayo og gressløk",
        "lines": [
          "Laks med agurk, vårløk, sriracha, spicy mayo og gressløk"
        ],
        "allergens": "Allergener: Fisk, gluten (hvete), egg, soya, sesam"
      },
      {
        "name": "Vulcano Salmon",
        "price": "219,-",
        "desc": "Laksetartar med sjøgressalat, spicy mayo, togarashi, ørretrogn og gressløk",
        "lines": [
          "Laksetartar med sjøgressalat, spicy mayo, togarashi, ørretrogn og gressløk"
        ],
        "allergens": "Allergener: Fisk, gluten (hvete), egg, soya, sesam"
      },
      {
        "name": "Vulcano Shrimp",
        "price": "219,-",
        "desc": "Scampitartar med tobiko, spicy mayo, togarashi, teriyakisaus og gressløk",
        "lines": [
          "Scampitartar med tobiko, spicy mayo, togarashi, teriyakisaus og gressløk"
        ],
        "allergens": "Allergener: Fisk, skalldyr, gluten (hvete), egg, soya, sesam"
      }
    ]
  },
  {
    "category": "Classic Rolls (8 biter)",
    "items": [
      {
        "name": "Vegan",
        "price": "129,-",
        "desc": "Avokado, agurk, paprika og yuzu-emulsjon",
        "lines": [
          "Avokado, agurk, paprika og yuzu-emulsjon"
        ],
        "allergens": "Allergener: Sesam"
      },
      {
        "name": "Tempura Roll",
        "price": "179,-",
        "desc": "Tempura scampi og avokado",
        "lines": [
          "Tempura scampi og avokado"
        ],
        "allergens": "Allergener: Gluten (hvete), skalldyr, egg, sesam"
      },
      {
        "name": "Spicy Hamachi",
        "price": "195,-",
        "desc": "Hamachi, vårløk, sriracha og cherrytomater",
        "lines": [
          "Hamachi, vårløk, sriracha og cherrytomater"
        ],
        "allergens": "Allergener: Fisk"
      },
      {
        "name": "Spicy Tuna",
        "price": "195,-",
        "desc": "Tunfisk, vårløk og chilimajones",
        "lines": [
          "Tunfisk, vårløk og chilimajones"
        ],
        "allergens": "Allergener: Fisk, egg, sesam"
      },
      {
        "name": "Spicy Salmon",
        "price": "185,-",
        "desc": "Laks, vårløk og chilimajones",
        "lines": [
          "Laks, vårløk og chilimajones"
        ],
        "allergens": "Allergener: Fisk, egg, sesam"
      },
      {
        "name": "Spicy Scallop",
        "price": "195,-",
        "desc": "Kamskjell, vårløk og chilimajones",
        "lines": [
          "Kamskjell, vårløk og chilimajones"
        ],
        "allergens": "Allergener: Bløtdyr, egg, sesam"
      },
      {
        "name": "California Roll",
        "price": "175,-",
        "desc": "Ebi scampi, agurk, avokado, wasabi-majones og tobiko",
        "lines": [
          "Ebi scampi, agurk, avokado, wasabi-majones og tobiko"
        ],
        "allergens": "Allergener: Skalldyr, egg, sesam, sennep, soya, gluten (hvete)"
      },
      {
        "name": "Rainbow Roll",
        "price": "199,-",
        "desc": "Ebi scampi, agurk og avokado, toppet med laks, tunfisk og hamachi, wasabi-majones og gressløk",
        "lines": [
          "Ebi scampi, agurk og avokado, toppet med laks, tunfisk og hamachi, wasabi-majones og gressløk"
        ],
        "allergens": "Allergener: Skalldyr, fisk, egg, sesam, sennep"
      },
      {
        "name": "Fried Salmon",
        "price": "169,-",
        "desc": "Fritert laks, vårløk, chilimajones og teriyakisaus",
        "lines": [
          "Fritert laks, vårløk, chilimajones og teriyakisaus"
        ],
        "allergens": "Allergener: Fisk, gluten (hvete), egg, soya, sesam"
      }
    ]
  },
  {
    "category": "Special Rolls (8 biter)",
    "items": [
      {
        "name": "Vegetarian Special",
        "price": "185,-",
        "desc": "Agurk, avokado, paprika, kremost og jordbær, wasabi-majones og teriyakisaus",
        "lines": [
          "Agurk, avokado, paprika, kremost og jordbær, wasabi-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Melk, egg, soya, sesam, sennep"
      },
      {
        "name": "Tempura Special",
        "price": "219,-",
        "desc": "Tempura scampi, avokado og toppet med flambert laks, yuzu-majones og teriyakisaus",
        "lines": [
          "Tempura scampi, avokado og toppet med flambert laks, yuzu-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Skalldyr, fisk, gluten, egg, soya, sesam"
      },
      {
        "name": "Tempura Strawberry",
        "price": "209,-",
        "desc": "Tempura scampi, avokado, kremost og jordbær, wasabi-majones og teriyakisaus",
        "lines": [
          "Tempura scampi, avokado, kremost og jordbær, wasabi-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Skalldyr, gluten, melk, egg, soya, sesam, sennep"
      },
      {
        "name": "Salmon Strawberry",
        "price": "209,-",
        "desc": "Laks, avokado, kremost og jordbær, wasabi-majones og teriyakisaus",
        "lines": [
          "Laks, avokado, kremost og jordbær, wasabi-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Fisk, melk, egg, soya, sesam, sennep"
      },
      {
        "name": "Crunchy Roll",
        "price": "215,-",
        "desc": "Fritert kamskjell og flambert laks, yuzu-majones og teriyakisaus",
        "lines": [
          "Fritert kamskjell og flambert laks, yuzu-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Bløtdyr, gluten, egg, soya, sesam, fisk"
      },
      {
        "name": "Crunchy Tuna",
        "price": "195,-",
        "desc": "Tunfisk, syltet reddik (daikon), sriracha og masago arare",
        "lines": [
          "Tunfisk, syltet reddik (daikon), sriracha og masago arare"
        ],
        "allergens": "Allergener: Fisk, sesam"
      },
      {
        "name": "Special Tuna",
        "price": "219,-",
        "desc": "Tempura scampi, sjøgressalat, tunfisk, wasabi-majones og sriracha",
        "lines": [
          "Tempura scampi, sjøgressalat, tunfisk, wasabi-majones og sriracha"
        ],
        "allergens": "Allergener: Skalldyr, fisk, gluten (hvete), egg, sesam, sennep"
      },
      {
        "name": "Philadelphia Roll",
        "price": "195,-",
        "desc": "Laks, vårløk og kremost",
        "lines": [
          "Laks, vårløk og kremost"
        ],
        "allergens": "Allergener: Fisk, melk, sesam"
      },
      {
        "name": "Duck Maki",
        "price": "209,-",
        "desc": "Frityrstekt andebryst, agurk, kremost, jordbær, wasabi-majones og teriyakisaus",
        "lines": [
          "Frityrstekt andebryst, agurk, kremost, jordbær, wasabi-majones og teriyakisaus"
        ],
        "allergens": "Allergener: Gluten (hvete), melk, egg, soya, sesam, sennep"
      },
      {
        "name": "Dragon Maki",
        "price": "209,-",
        "desc": "Tempura scampi, kremost, agurk og avokado, toppet med teriyakisaus.",
        "lines": [
          "Tempura scampi, kremost, agurk og avokado, toppet med teriyakisaus."
        ],
        "allergens": "Allergener: Skalldyr, gluten (hvete), melk, egg, soya, sesam"
      }
    ]
  },
  {
    "category": "Set menu",
    "items": [
      {
        "name": "Salmon Deluxe",
        "price": "429,-",
        "desc": "4 sashimi laks, 4 nigiri laks (2 flamberte, 2 normal), 1 maki laks",
        "lines": [
          "4 sashimi laks",
          "4 nigiri laks (2 flamberte, 2 normal)",
          "1 maki laks"
        ],
        "allergens": ""
      },
      {
        "name": "Sushi Roll Mix",
        "price": "549,-",
        "desc": "6 sashimi (kokkens valg), 4 nigiri (kokkens valg), 1 maki (kokkens valg)",
        "lines": [
          "6 sashimi (kokkens valg)",
          "4 nigiri (kokkens valg)",
          "1 maki (kokkens valg)"
        ],
        "allergens": ""
      },
      {
        "name": "Maki Set 32 biter",
        "price": "759,-",
        "desc": "Spicy tuna, Fried salmon, Tempura special, Tempura strawberry",
        "lines": [
          "Spicy tuna",
          "Fried salmon",
          "Tempura special",
          "Tempura strawberry"
        ],
        "allergens": ""
      },
      {
        "name": "Maki Set 46 biter",
        "price": "1099,-",
        "desc": "Hot roll, Spicy salmon, Spicy tuna, Fried salmon, Tempura special, Tempura strawberry",
        "lines": [
          "Hot roll",
          "Spicy salmon",
          "Spicy tuna",
          "Fried salmon",
          "Tempura special",
          "Tempura strawberry"
        ],
        "allergens": ""
      },
      {
        "name": "Maki Set 54 biter",
        "price": "1299,-",
        "desc": "Hot roll, Spicy salmon, Spicy tuna, Fried salmon, Crunchy roll, Tempura special, Tempura strawberry",
        "lines": [
          "Hot roll",
          "Spicy salmon",
          "Spicy tuna",
          "Fried salmon",
          "Crunchy roll",
          "Tempura special",
          "Tempura strawberry"
        ],
        "allergens": ""
      },
      {
        "name": "Special Set for 2",
        "price": "1225,-",
        "desc": "Tempurasalat, 6 sashimi, 6 nigiri, 24 biter maki (kokkens valg)",
        "lines": [
          "Tempurasalat",
          "6 sashimi",
          "6 nigiri",
          "24 biter maki (kokkens valg)"
        ],
        "allergens": ""
      },
      {
        "name": "Special Set for 3",
        "price": "1449,-",
        "desc": "Tempurasalat, 9 sashimi, 6 nigiri, 30 biter maki (kokkens valg)",
        "lines": [
          "Tempurasalat",
          "9 sashimi",
          "6 nigiri",
          "30 biter maki (kokkens valg)"
        ],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Dessert",
    "items": [
      {
        "name": "Sakura Bliss Roll",
        "price": "159,-",
        "desc": "Dessert roll with soy paper, sweet cream cheese, banana, kiwi, strawberries, chocolate sauce and crispy masago arare.",
        "lines": [
          "Dessert roll with soy paper, sweet cream cheese, banana, kiwi, strawberries, chocolate sauce and crispy masago arare."
        ],
        "allergens": "Allergens: Soya, dairy"
      },
      {
        "name": "Dagens is",
        "price": "105,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Yuzu Ice Cream and Fruit",
        "price": "105,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Sauces",
    "items": [
      {
        "name": "Teriyaki Sauce",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Soya"
      },
      {
        "name": "Chili Mayo",
        "price": "35,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: egg, sesam"
      },
      {
        "name": "Spicy Mayo",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Egg, soya, fish, gluten"
      },
      {
        "name": "Jalapeño Sauce",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Ingen kjente allergener"
      },
      {
        "name": "Ponzu Sauce",
        "price": "35,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Soya"
      },
      {
        "name": "Yuzu Ponzu",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Soya"
      },
      {
        "name": "Sweet Truffle Ponzu",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Soya"
      },
      {
        "name": "Yuzu Mayo",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Egg, soya"
      },
      {
        "name": "Wasabi Mayo",
        "price": "35,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: egg, sennep"
      },
      {
        "name": "Onion Yuzu Dressing",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Ingen kjente allergener"
      },
      {
        "name": "Yuzu Emulsion (Vegan)",
        "price": "40,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Ingen kjente allergener"
      },
      {
        "name": "Sweet Chili Sauce",
        "price": "35,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: : Ingen kjente allergener"
      },
      {
        "name": "Soya Sauce",
        "price": "30,-",
        "desc": "",
        "lines": [],
        "allergens": "Allergies: Soya, hvete"
      }
    ]
  },
  {
    "category": "Bubbles & Champagne / glass og flaske",
    "unit": " valg",
    "items": [
      {
        "name": "Gaston Revolte",
        "price": "200,- / 1500,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Calle Fetch Sekt Riesling Brut",
        "price": "135,- / 700,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Prosecco DOC Teresa Rizzi",
        "price": "110,- / 599,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "White Wine / glass og flaske",
    "unit": " valg",
    "items": [
      {
        "name": "White House",
        "price": "140,- / 700,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Chardonnay",
        "price": "140,- / 700,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Sauvignon",
        "price": "170,- / 850,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Riesling",
        "price": "120,- / 599,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Rosé Wine / glass og flaske",
    "unit": " valg",
    "items": [
      {
        "name": "Martín Códax Marieta",
        "price": "120,- / 650,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Red Wine / glass og flaske",
    "unit": " valg",
    "items": [
      {
        "name": "Pinot Noir",
        "price": "130,- / 650,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Our Selection Wines / flaske",
    "unit": " valg",
    "items": [
      {
        "name": "Chassagne-Montrachet Premier Cru",
        "price": "1490,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Barbaresco Riserva 2019",
        "price": "2500,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Barbaresco Salvano",
        "price": "1230,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Barolo Bricco Salvano",
        "price": "2049,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Amarone Benini",
        "price": "1649,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Sake / glass og flaske",
    "unit": " valg",
    "items": [
      {
        "name": "Yuzu Sake",
        "price": "220,- / 750,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Peach Sake",
        "price": "220,- / 750,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Daiginjo 45/39",
        "price": "170,- / 850,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Junmai Taru Sake",
        "price": "170,- / 850,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Born Junmai",
        "price": "200,- / 900,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Beer & Cider",
    "unit": " valg",
    "items": [
      {
        "name": "Asahi Super Dry (fat)",
        "price": "135,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Kirin Ichiban (flaske)",
        "price": "135,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "7fjell Pilsner (fat)",
        "price": "125,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "7fjell Bergen Blanc (boks)",
        "price": "135,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "7fjell Småtøs (flaske)",
        "price": "135,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "7fjell Ginger Beer (flaske)",
        "price": "135,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Sider",
        "price": "120,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  },
  {
    "category": "Alcohol Free",
    "unit": " valg",
    "items": [
      {
        "name": "Fanta",
        "price": "50,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Sprite",
        "price": "50,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Coca-Cola",
        "price": "50,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Coca-Cola Zero",
        "price": "50,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Eplejuice",
        "price": "80,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Ginger Ninja 0,0 Fjell",
        "price": "115,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      },
      {
        "name": "Øl 0.0",
        "price": "115,-",
        "desc": "",
        "lines": [],
        "allergens": ""
      }
    ]
  }
];
