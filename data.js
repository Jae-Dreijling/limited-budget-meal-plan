// ---------- Ingredient master list ----------
// packSize/unit = how the item is actually sold at an NL supermarket.
// Quantities needed across the whole plan are summed in this unit, then
// rounded UP to whole packs — so needing 600g of pasta means buying two
// 500g bags, not 1.2 of one.
const ING = {
  pasta:       { name: "pasta",              unit: "g",      packSize: 500,  packLabel: "500 g",                    price: 0.89 },
  rice:        { name: "rice",                unit: "g",      packSize: 1000, packLabel: "1 kg",                     price: 1.99 },
  garlic:      { name: "garlic",              unit: "clove",  packSize: 30,   packLabel: "3-bulb net (~30 cloves)",  price: 1.39 },
  butter:      { name: "butter",              unit: "g",      packSize: 250,  packLabel: "250 g",                    price: 2.99 },
  spinach:     { name: "fresh spinach",       unit: "g",      packSize: 300,  packLabel: "300 g bag",                price: 1.99 },
  parmesan:    { name: "grated parmesan",     unit: "g",      packSize: 100,  packLabel: "100 g",                    price: 2.69 },
  chicken:     { name: "chicken thighs",      unit: "g",      packSize: 600,  packLabel: "~600 g pack",              price: 5.99 },
  soy:         { name: "soy sauce",           unit: "ml",     packSize: 250,  packLabel: "250 ml",                   price: 1.89 },
  broccoli:    { name: "broccoli",            unit: "g",      packSize: 350,  packLabel: "~350 g head",              price: 2.59 },
  tortillas:   { name: "tortilla wraps",      unit: "wrap",   packSize: 8,    packLabel: "8-pack, 320 g",            price: 0.99 },
  blackbeans:  { name: "black beans",         unit: "can",    packSize: 1,    packLabel: "400 g can",                price: 0.79 },
  cheese:      { name: "grated cheese",       unit: "g",      packSize: 200,  packLabel: "200 g",                    price: 2.19 },
  onion:       { name: "onions",              unit: "onion",  packSize: 6,    packLabel: "1 kg net (~6 onions)",     price: 1.29 },
  lime:        { name: "limes",               unit: "lime",   packSize: 2,    packLabel: "2-pack",                   price: 0.99 },
  salsa:       { name: "salsa",               unit: "g",      packSize: 300,  packLabel: "300 g jar",                price: 1.29 },
  eggs:        { name: "eggs",                unit: "egg",    packSize: 10,   packLabel: "10-pack",                  price: 4.29 },
  frozenveg:   { name: "frozen mixed vegetables", unit: "g",  packSize: 750,  packLabel: "750 g bag",                price: 1.89 },
  potatoes:    { name: "potatoes",            unit: "g",      packSize: 2000, packLabel: "2 kg bag",                 price: 2.59 },
  oliveoil:    { name: "olive oil",           unit: "tbsp",   packSize: 33,   packLabel: "500 ml (~33 tbsp)",        price: 4.99 },
  tomatoes:    { name: "canned tomatoes",     unit: "can",    packSize: 1,    packLabel: "400 g can",                price: 0.59 },
  chickpeas:   { name: "chickpeas",           unit: "can",    packSize: 1,    packLabel: "400 g can",                price: 0.85 },
  coconutmilk: { name: "coconut milk",        unit: "can",    packSize: 1,    packLabel: "400 ml can",               price: 1.89 },
  beef:        { name: "ground beef",         unit: "g",      packSize: 500,  packLabel: "500 g",                    price: 6.49 },
  bread:       { name: "bread loaf",          unit: "slice",  packSize: 18,   packLabel: "750 g loaf (~18 slices)",  price: 1.89 },
  pepper:      { name: "bell peppers",        unit: "pepper", packSize: 3,    packLabel: "3-pack",                   price: 1.49 },

  bamiveg:            { name: "bami vegetable mix",         unit: "g",        packSize: 400, packLabel: "400 g bag",              price: 1.79 },
  wokoil:             { name: "wok oil",                    unit: "tbsp",     packSize: 33,  packLabel: "500 ml (~33 tbsp)",      price: 2.15 },
  vegchicken:         { name: "vegetarian chicken pieces",  unit: "g",        packSize: 180, packLabel: "180 g pack",             price: 2.49 },
  bamikruiden:        { name: "bami spice mix",             unit: "g",        packSize: 35,  packLabel: "35 g sachet",            price: 0.85 },
  woknoodles:         { name: "wok noodles",                unit: "g",        packSize: 250, packLabel: "250 g",                  price: 1.49 },
  peanutsauce:        { name: "spicy peanut sauce",         unit: "g",        packSize: 500, packLabel: "500 g jar",              price: 2.49 },
  cassavecrackers:    { name: "cassava crackers",           unit: "g",        packSize: 75,  packLabel: "75 g bag",               price: 1.29 },

  soepgroente:        { name: "soup vegetable mix",         unit: "g",        packSize: 400, packLabel: "400 g bag",              price: 1.59 },
  tomatopuree:        { name: "tomato puree",                unit: "g",        packSize: 140, packLabel: "140 g tube",             price: 0.89 },
  chickenstock:       { name: "chicken stock cube",         unit: "cube",     packSize: 8,   packLabel: "8-cube box",             price: 1.19 },
  passata:            { name: "tomato passata with basil",  unit: "g",        packSize: 690, packLabel: "690 g bottle",           price: 1.69 },
  beefmeatballs:      { name: "beef soup meatballs",        unit: "g",        packSize: 250, packLabel: "250 g",                  price: 2.29 },
  vermicelli:         { name: "vermicelli",                 unit: "g",        packSize: 250, packLabel: "250 g",                  price: 0.99 },

  wholewheatflour:    { name: "wholewheat flour",           unit: "g",        packSize: 1000,packLabel: "1 kg",                   price: 1.49 },
  almondflour:        { name: "almond flour",                unit: "g",        packSize: 200, packLabel: "200 g",                  price: 3.49 },
  quark:              { name: "low-fat quark",               unit: "g",        packSize: 500, packLabel: "500 g tub",              price: 1.39 },
  leek:               { name: "leek",                        unit: "leek",     packSize: 1,   packLabel: "per piece",              price: 0.79 },
  courgette:          { name: "courgette",                   unit: "courgette",packSize: 1,   packLabel: "per piece",              price: 0.79 },
  italianherbs:       { name: "dried Italian herbs",         unit: "tbsp",     packSize: 20,  packLabel: "12 g jar (~20 tbsp)",    price: 1.69 },
  smokedpaprika:      { name: "smoked paprika powder",       unit: "tsp",      packSize: 25,  packLabel: "40 g jar (~25 tsp)",     price: 1.69 },
  goatcheese:         { name: "goat cheese",                  unit: "g",        packSize: 150, packLabel: "150 g roll",             price: 3.29 },
  cherrytomatoes:     { name: "cherry tomatoes",              unit: "g",        packSize: 250, packLabel: "250 g",                  price: 1.89 },

  sunfloweroil:       { name: "sunflower oil",                unit: "ml",       packSize: 750, packLabel: "750 ml",                 price: 2.29 },
  ginger:             { name: "fresh ginger",                 unit: "g",        packSize: 100, packLabel: "~100 g piece",           price: 0.99 },
  shallot:            { name: "shallots",                     unit: "shallot",  packSize: 5,   packLabel: "5-pack net",             price: 0.99 },
  lemongrass:         { name: "lemongrass",                   unit: "stalk",    packSize: 3,   packLabel: "3-stalk pack",           price: 1.49 },
  allspice:           { name: "allspice berries",             unit: "g",        packSize: 40,  packLabel: "40 g jar",               price: 1.79 },
  celery:             { name: "celery",                        unit: "g",        packSize: 300, packLabel: "300 g bunch",            price: 1.19 },
  mihoen:             { name: "rice vermicelli (mihoen)",     unit: "g",        packSize: 250, packLabel: "250 g",                  price: 1.99 },
  adjumapepper:       { name: "adjuma pepper",                 unit: "pepper",   packSize: 3,   packLabel: "3-pack",                 price: 1.49 },
  ketjapmanis:        { name: "sweet soy sauce (ketjap manis)",unit: "ml",       packSize: 600, packLabel: "600 ml bottle",          price: 2.49 },
  ketjapasin:         { name: "salty soy sauce (ketjap asin)", unit: "ml",       packSize: 600, packLabel: "600 ml bottle",          price: 2.49 },
  minifries:          { name: "mini fries",                    unit: "g",        packSize: 750, packLabel: "750 g bag (frozen)",     price: 2.29 },
  friedonions:        { name: "fried onions",                  unit: "g",        packSize: 100, packLabel: "100 g bag",              price: 1.19 },

  freshturmeric:      { name: "fresh turmeric",               unit: "g",        packSize: 100, packLabel: "~100 g piece",           price: 1.29 },
  groundcoriander:    { name: "ground coriander",              unit: "tbsp",     packSize: 3,   packLabel: "20 g jar (~3 tbsp)",     price: 1.69 },
  groundcumin:        { name: "ground cumin",                  unit: "tbsp",     packSize: 3,   packLabel: "20 g jar (~3 tbsp)",     price: 1.69 },
  groundcardamom:     { name: "ground cardamom",               unit: "tsp",      packSize: 8,   packLabel: "15 g jar (~8 tsp)",      price: 2.49 },
  chiliflakes:        { name: "chili flakes",                  unit: "tsp",      packSize: 15,  packLabel: "30 g jar (~15 tsp)",     price: 1.39 },
  eggnoodles:         { name: "egg noodles",                    unit: "g",        packSize: 250, packLabel: "250 g",                  price: 1.69 },
  boksoy:             { name: "bok choy",                       unit: "head",     packSize: 2,   packLabel: "2-pack",                 price: 1.79 },
  freshcilantro:      { name: "fresh cilantro",                unit: "g",        packSize: 15,  packLabel: "15 g bunch",             price: 0.99 },
  fishsauce:          { name: "fish sauce",                     unit: "tbsp",     packSize: 33,  packLabel: "500 ml (~33 tbsp)",      price: 2.99 },
  sugar:              { name: "sugar",                          unit: "tbsp",     packSize: 66,  packLabel: "1 kg (~66 tbsp)",        price: 1.09 },

  edamame:            { name: "frozen shelled edamame",        unit: "g",        packSize: 300, packLabel: "300 g bag",              price: 2.19 },
  pointedcabbage:     { name: "pointed cabbage",                unit: "g",        packSize: 1000,packLabel: "~1 kg head",             price: 1.49 },
  ricenoodles:        { name: "rice noodles",                   unit: "g",        packSize: 350, packLabel: "350 g",                  price: 2.29 },
  sesameoil:          { name: "sesame oil",                     unit: "tbsp",     packSize: 20,  packLabel: "300 ml (~20 tbsp)",      price: 2.79 },
  tofu:               { name: "tofu",                            unit: "g",        packSize: 400, packLabel: "400 g pack",             price: 2.19 },
  fivespice:          { name: "five spice seasoning",           unit: "tbsp",     packSize: 6,   packLabel: "30 g jar (~6 tbsp)",     price: 1.69 },

  veganmince:         { name: "plant-based mince",              unit: "g",        packSize: 175, packLabel: "175 g pack",             price: 2.79 },
  pastaveg:           { name: "diced mixed vegetables",        unit: "g",        packSize: 450, packLabel: "450 g bag",              price: 1.99 },
  freshbasil:         { name: "fresh basil",                    unit: "g",        packSize: 15,  packLabel: "15 g pot",               price: 1.49 },
  wholewheatmacaroni: { name: "wholewheat macaroni",            unit: "g",        packSize: 500, packLabel: "500 g",                  price: 1.39 },
  creamcheesespread:  { name: "plain cream cheese spread",     unit: "g",        packSize: 200, packLabel: "200 g tub",              price: 1.79 },
  mozzarella:         { name: "mozzarella",                     unit: "g",        packSize: 125, packLabel: "125 g ball",             price: 1.19 },

  parbakedbaguette:   { name: "par-baked baguette",             unit: "baguette", packSize: 1,   packLabel: "per piece",              price: 1.19 },
  wheatflour:         { name: "wheat flour",                    unit: "tbsp",     packSize: 66,  packLabel: "1 kg (~66 tbsp)",        price: 0.99 },
  beefstockcube:      { name: "beef stock cube",                unit: "cube",     packSize: 8,   packLabel: "8-cube box",             price: 1.19 },
  cognac:             { name: "cognac",                          unit: "tbsp",     packSize: 47,  packLabel: "700 ml bottle (~47 tbsp)",price: 17.99 },
  freshthyme:         { name: "fresh thyme",                    unit: "sprig",    packSize: 15,  packLabel: "15 g pot",               price: 1.49 },
  gruyere:            { name: "gruyère cheese",                 unit: "g",        packSize: 150, packLabel: "150 g",                  price: 3.99 },

  frenchfries:        { name: "fresh-cut fries",                unit: "g",        packSize: 750, packLabel: "750 g bag (fresh)",      price: 2.49 },
  shoarmastrips:      { name: "shoarma strips",                 unit: "g",        packSize: 400, packLabel: "400 g pack",             price: 4.49 },
  goudacheese:        { name: "grated aged gouda",             unit: "g",        packSize: 200, packLabel: "200 g",                  price: 2.29 },
  cucumber:           { name: "cucumber",                       unit: "cucumber", packSize: 1,   packLabel: "per piece",              price: 0.89 },
  freshtomato:        { name: "tomatoes",                        unit: "tomato",   packSize: 4,   packLabel: "4-pack",                 price: 1.79 },
  iceberglettuce:     { name: "shredded iceberg lettuce",       unit: "g",        packSize: 200, packLabel: "200 g bag",              price: 1.39 },
  garlicsauce:        { name: "garlic sauce",                   unit: "ml",       packSize: 200, packLabel: "200 ml bottle",           price: 1.99 },

  lemon:              { name: "lemon",                          unit: "lemon",    packSize: 1,   packLabel: "per piece",              price: 0.59 },
  tahini:             { name: "tahini",                          unit: "tbsp",     packSize: 30,  packLabel: "454 g jar (~30 tbsp)",   price: 4.49 },
  pistachiopaste:     { name: "pistachio paste",                 unit: "tbsp",     packSize: 15,  packLabel: "170 g jar (~15 tbsp)",   price: 5.99 },
  puffpastry:         { name: "frozen puff pastry sheets",      unit: "sheet",    packSize: 6,   packLabel: "6-sheet pack",           price: 2.29 },
  pistachios:         { name: "pistachios",                     unit: "g",        packSize: 100, packLabel: "100 g bag",              price: 2.99 },
  balsamicglaze:      { name: "balsamic glaze",                 unit: "tbsp",     packSize: 16,  packLabel: "250 ml bottle (~16 tbsp)",price: 2.49 },

  quinoa:             { name: "quinoa",                          unit: "g",        packSize: 300, packLabel: "300 g bag",              price: 3.29 },
  hazelnuts:          { name: "hazelnuts",                       unit: "g",        packSize: 100, packLabel: "100 g bag",              price: 2.49 },
  salmon:             { name: "fresh salmon fillet",            unit: "g",        packSize: 250, packLabel: "~250 g pack",            price: 6.99 },
  freshparsley:       { name: "fresh parsley",                   unit: "g",        packSize: 15,  packLabel: "15 g bunch",             price: 0.99 },
  rucola:             { name: "rucola",                          unit: "g",        packSize: 100, packLabel: "100 g bag",              price: 1.79 },

  wholewheatpenne:    { name: "wholewheat penne",                unit: "g",        packSize: 500, packLabel: "500 g",                  price: 1.39 },
  greenbeans:         { name: "frozen green beans",              unit: "g",        packSize: 750, packLabel: "750 g bag",              price: 1.79 },
  peas:               { name: "frozen peas",                     unit: "g",        packSize: 750, packLabel: "750 g bag",              price: 1.69 },
  whitebeans:         { name: "white beans",                     unit: "can",      packSize: 1,   packLabel: "400 g can",              price: 0.89 },

  beeftartare:        { name: "beef tartare (mince)",            unit: "g",        packSize: 300, packLabel: "300 g pack",             price: 4.99 },
  cottagecheese:      { name: "cottage cheese",                  unit: "g",        packSize: 250, packLabel: "250 g tub",              price: 1.99 },
  driedthyme:         { name: "dried thyme",                     unit: "g",        packSize: 15,  packLabel: "15 g jar",               price: 1.39 },

  penne:              { name: "penne",                           unit: "g",        packSize: 500, packLabel: "500 g",                  price: 1.09 },
  pesto:              { name: "green pesto",                     unit: "g",        packSize: 190, packLabel: "190 g jar",              price: 1.99 },

  spaghetti:          { name: "spaghetti",                       unit: "g",        packSize: 500, packLabel: "500 g",                  price: 1.09 },
  mushroommix:        { name: "mixed mushrooms for pasta/risotto",unit: "g",       packSize: 200, packLabel: "200 g pack",             price: 2.49 },
  chestnutmushrooms:  { name: "chestnut mushrooms",              unit: "g",        packSize: 400, packLabel: "400 g",                  price: 1.99 },
  plantcookingcream:  { name: "plant-based cooking cream (rice)",unit: "ml",       packSize: 250, packLabel: "250 ml",                 price: 1.69 },
  veganstockcube:     { name: "vegan stock cube",                unit: "cube",     packSize: 8,   packLabel: "8-cube box",             price: 1.19 },
  nutritionalyeast:   { name: "nutritional yeast flakes",       unit: "tbsp",     packSize: 20,  packLabel: "100 g bag (~20 tbsp)",   price: 3.49 },

  beefstockliquid:    { name: "liquid beef stock",               unit: "ml",       packSize: 500, packLabel: "500 ml carton",          price: 1.49 },
  chickenstockliquid: { name: "liquid chicken stock",            unit: "ml",       packSize: 500, packLabel: "500 ml jar",             price: 1.99 },

  // ---- Indian ----
  paneer:             { name: "paneer",                          unit: "g",        packSize: 225, packLabel: "225 g",                  price: 3.85 },
  garammasala:        { name: "garam masala",                    unit: "tsp",      packSize: 20,  packLabel: "35 g jar (~20 tsp)",     price: 2.79 },
  currypowder:        { name: "curry powder",                    unit: "tbsp",     packSize: 9,   packLabel: "49 g jar (~9 tbsp)",     price: 0.59 },
  naan:               { name: "naan bread",                      unit: "piece",    packSize: 2,   packLabel: "2-pack",                 price: 3.50 },
  redlentils:         { name: "red lentils",                     unit: "g",        packSize: 500, packLabel: "500 g bag",              price: 1.99 },
  plainyogurt:        { name: "plain yogurt",                    unit: "g",        packSize: 500, packLabel: "500 g tub",              price: 0.99 },
  cookingcream:       { name: "cooking cream",                   unit: "ml",       packSize: 250, packLabel: "250 ml",                 price: 0.99 },
  cauliflower:        { name: "cauliflower",                     unit: "g",        packSize: 800, packLabel: "~800 g head",            price: 1.99 },

  // ---- Thai / Vietnamese ----
  thairedcurrypaste:  { name: "Thai red curry paste",             unit: "tbsp",     packSize: 14,  packLabel: "225 g jar (~14 tbsp)",   price: 3.49 },
  thaigreencurrypaste:{ name: "Thai green curry paste",           unit: "tbsp",     packSize: 14,  packLabel: "225 g jar (~14 tbsp)",   price: 3.49 },
  peanuts:            { name: "roasted peanuts",                  unit: "g",        packSize: 200, packLabel: "200 g bag",              price: 1.69 },
  tamarindpaste:      { name: "tamarind paste",                   unit: "tbsp",     packSize: 13,  packLabel: "200 g jar (~13 tbsp)",   price: 2.00 },
  beansprouts:        { name: "bean sprouts",                     unit: "g",        packSize: 250, packLabel: "250 g bag",              price: 1.99 },
  staranise:          { name: "star anise",                       unit: "piece",    packSize: 15,  packLabel: "9 g jar (~15 pieces)",   price: 1.99 },
  cinnamonstick:      { name: "cinnamon stick",                   unit: "stick",    packSize: 10,  packLabel: "20 g bag (~10 sticks)",  price: 0.79 },
  freshmint:          { name: "fresh mint",                       unit: "g",        packSize: 40,  packLabel: "40 g bunch",             price: 1.49 },
  ricepaper:          { name: "rice paper sheets",                unit: "sheet",    packSize: 22,  packLabel: "200 g pack (~22 sheets)",price: 2.29 },
  pork:               { name: "pork shoulder/belly",              unit: "g",        packSize: 500, packLabel: "500 g",                  price: 6.49 },
  hoisinsauce:        { name: "hoisin sauce",                     unit: "tbsp",     packSize: 15,  packLabel: "220 ml bottle (~15 tbsp)",price: 2.39 },

  // ---- Chinese ----
  oystersauce:        { name: "oyster sauce",                     unit: "tbsp",     packSize: 17,  packLabel: "250 ml bottle (~17 tbsp)",price: 2.19 },
  cornstarch:         { name: "cornstarch",                       unit: "tbsp",     packSize: 25,  packLabel: "250 g box (~25 tbsp)",   price: 0.89 },
  cashews:            { name: "cashew nuts",                      unit: "g",        packSize: 200, packLabel: "200 g bag",              price: 2.00 },
  springonion:        { name: "spring onion",                     unit: "stalk",    packSize: 6,   packLabel: "bunch (~6 stalks)",      price: 0.99 },
  dumplingwrappers:   { name: "dumpling wrappers",                unit: "wrapper",  packSize: 30,  packLabel: "300 g pack (~30)",       price: 2.69 },

  // ---- Japanese ----
  misopaste:          { name: "miso paste",                       unit: "tbsp",     packSize: 13,  packLabel: "200 g tub (~13 tbsp)",   price: 3.99 },
  mirin:              { name: "mirin",                            unit: "tbsp",     packSize: 10,  packLabel: "150 ml bottle (~10 tbsp)",price: 3.69 },
  ricevinegar:        { name: "rice vinegar",                     unit: "tbsp",     packSize: 10,  packLabel: "150 ml bottle (~10 tbsp)",price: 2.49 },
  panko:              { name: "panko breadcrumbs",                unit: "g",        packSize: 200, packLabel: "200 g bag",              price: 2.99 },
  dashigranules:      { name: "dashi stock granules",             unit: "tsp",      packSize: 25,  packLabel: "50 g jar (~25 tsp)",     price: 2.49 },
  teriyakisauce:      { name: "teriyaki sauce",                   unit: "tbsp",     packSize: 15,  packLabel: "225 g bottle (~15 tbsp)",price: 2.49 },
  nori:               { name: "nori seaweed sheets",              unit: "sheet",    packSize: 10,  packLabel: "14 g pack (~10 sheets)", price: 2.29 },

  // ---- Korean ----
  gochujang:          { name: "gochujang paste",                  unit: "tbsp",     packSize: 17,  packLabel: "250 g tub (~17 tbsp)",   price: 2.69 },
  gochugaru:          { name: "gochugaru (Korean chili flakes)",  unit: "tbsp",     packSize: 20,  packLabel: "100 g bag (~20 tbsp)",   price: 2.99 },
  sesameseeds:        { name: "sesame seeds",                     unit: "tbsp",     packSize: 13,  packLabel: "100 g bag (~13 tbsp)",   price: 2.99 },
  kimchi:             { name: "kimchi",                           unit: "g",        packSize: 300, packLabel: "300 g jar",              price: 3.00 },

  // ---- Indonesian ----
  tempeh:             { name: "tempeh",                           unit: "g",        packSize: 250, packLabel: "250 g pack",             price: 1.49 },
  sambaloelek:        { name: "sambal oelek",                     unit: "tsp",      packSize: 40,  packLabel: "200 g jar (~40 tsp)",    price: 0.99 },

  // ---- Mexican ----
  tacoseasoning:      { name: "taco seasoning mix",               unit: "sachet",   packSize: 1,   packLabel: "per sachet",             price: 0.75 },
  enchiladasauce:     { name: "enchilada sauce",                  unit: "g",        packSize: 420, packLabel: "420 g bottle",           price: 3.29 },
  jalapenos:          { name: "jalapeños",                        unit: "g",        packSize: 290, packLabel: "290 g jar",              price: 2.29 },
  sourcream:          { name: "sour cream",                       unit: "g",        packSize: 125, packLabel: "125 g tub",              price: 0.85 },
  avocado:            { name: "avocado",                          unit: "avocado",  packSize: 2,   packLabel: "2-pack",                 price: 2.99 },
  refriedbeans:       { name: "refried beans",                    unit: "can",      packSize: 1,   packLabel: "450 g can",              price: 2.29 },

  // ---- American ----
  bbqsauce:           { name: "BBQ sauce",                        unit: "tbsp",     packSize: 20,  packLabel: "300 ml bottle (~20 tbsp)",price: 1.19 },
  breadcrumbs:        { name: "breadcrumbs",                      unit: "g",        packSize: 400, packLabel: "400 g bag",              price: 0.79 },
  bacon:              { name: "bacon strips",                     unit: "g",        packSize: 250, packLabel: "250 g pack",             price: 4.59 },
  burgerbuns:         { name: "burger buns",                      unit: "bun",      packSize: 4,   packLabel: "4-pack",                 price: 1.99 },

  // ---- Moroccan ----
  couscous:           { name: "couscous",                         unit: "g",        packSize: 400, packLabel: "400 g",                  price: 1.39 },
  raselhanout:        { name: "ras el hanout spice mix",          unit: "tsp",      packSize: 20,  packLabel: "30 g jar (~20 tsp)",     price: 1.99 },
  driedapricots:      { name: "dried apricots",                   unit: "g",        packSize: 250, packLabel: "250 g bag",              price: 2.49 },
  harissa:            { name: "harissa paste",                    unit: "tsp",      packSize: 29,  packLabel: "145 g jar (~29 tsp)",    price: 2.25 },

  // ---- German ----
  bratwurst:          { name: "bratwurst sausages",               unit: "sausage",  packSize: 4,   packLabel: "4-pack",                 price: 3.19 },
  sauerkraut:         { name: "sauerkraut",                       unit: "g",        packSize: 500, packLabel: "500 g jar",              price: 1.79 },

  // ---- British ----
  codfillet:          { name: "cod fillet",                       unit: "g",        packSize: 300, packLabel: "~300 g (2 fillets)",     price: 15.98 },
  lambmince:          { name: "lamb mince",                       unit: "g",        packSize: 400, packLabel: "400 g pack",             price: 6.39 },

  // ---- Greek ----
  feta:               { name: "feta cheese",                      unit: "g",        packSize: 200, packLabel: "200 g block",            price: 2.49 },
  olives:             { name: "kalamata olives",                  unit: "g",        packSize: 200, packLabel: "200 g jar",              price: 2.29 },
  pita:               { name: "pita bread",                       unit: "piece",    packSize: 4,   packLabel: "4-pack",                 price: 1.49 },
  oregano:            { name: "dried oregano",                    unit: "tsp",      packSize: 30,  packLabel: "20 g jar (~30 tsp)",     price: 1.49 },

  // ---- Spanish ----
  chorizo:            { name: "chorizo sausage",                  unit: "g",        packSize: 225, packLabel: "225 g",                  price: 2.99 },
  saffron:            { name: "saffron threads",                  unit: "pinch",    packSize: 20,  packLabel: "0.5 g tube (~20 pinches)",price: 4.49 },
  mussels:            { name: "mussels",                          unit: "g",        packSize: 1000,packLabel: "1 kg net (frozen)",      price: 4.49 },
  prawns:             { name: "peeled prawns",                    unit: "g",        packSize: 200, packLabel: "200 g bag (frozen)",     price: 4.29 },

  // ---- French ----
  redwine:            { name: "red wine (cooking)",                unit: "ml",       packSize: 750, packLabel: "750 ml bottle",          price: 4.99 },
  baconlardons:       { name: "bacon lardons",                     unit: "g",        packSize: 150, packLabel: "150 g pack",             price: 2.29 },
  ham:                { name: "cooked ham",                        unit: "g",        packSize: 150, packLabel: "150 g pack",             price: 2.29 },

  // ---- Pantry basics still missing ----
  milk:                { name: "milk",                             unit: "ml",       packSize: 1000,packLabel: "1 L",                     price: 1.09 },
};

// ---------- Recipes (3 servings), amounts in the ingredient's base unit ----------
// calories on the first 17 recipes are estimates (no source page — same
// basis as the calculations below, not measured), backfilled to match the
// recipes added afterward.
const RECIPES = [
  { id: "pasta-spinach", name: "Garlic Butter Pasta with Spinach", effort: "quick", time: "15 min",
    calories: 480, tags: ["italian", "vegetarian", "cheap"],
    use: [["pasta",300],["garlic",3],["butter",30],["spinach",150],["parmesan",30]] },
  { id: "chicken-rice", name: "Chicken & Rice Bowl", effort: "moderate", time: "35 min",
    calories: 650, tags: ["asian", "healthy"],
    use: [["chicken",450],["rice",250],["garlic",2],["soy",30],["broccoli",200]] },
  { id: "bean-tacos", name: "Black Bean Tacos", effort: "quick", time: "15 min",
    calories: 460, tags: ["mexican", "vegetarian", "cheap"],
    use: [["tortillas",6],["blackbeans",1],["cheese",80],["onion",1],["lime",1],["salsa",100]] },
  { id: "veg-fried-rice", name: "Veggie Fried Rice", effort: "quick", time: "20 min",
    calories: 500, tags: ["asian", "vegetarian", "cheap"],
    use: [["rice",300],["eggs",3],["frozenveg",300],["soy",30],["garlic",2]] },
  { id: "baked-chicken-potato", name: "Baked Chicken Thighs with Potatoes", effort: "moderate", time: "40 min",
    calories: 700, tags: ["dutch", "cheap"],
    use: [["chicken",600],["potatoes",700],["onion",1],["garlic",3],["oliveoil",2]] },
  { id: "spaghetti-marinara", name: "Spaghetti Marinara", effort: "quick", time: "20 min",
    calories: 435, tags: ["italian", "vegetarian", "cheap"],
    use: [["pasta",300],["tomatoes",1],["garlic",2],["onion",1],["parmesan",30]] },
  { id: "chickpea-curry", name: "Chickpea Curry", effort: "moderate", time: "35 min",
    calories: 690, tags: ["healthy", "vegetarian", "cheap"],
    use: [["chickpeas",1],["tomatoes",1],["onion",1],["garlic",2],["coconutmilk",1],["rice",250]] },
  { id: "beef-tacos", name: "Beef Tacos", effort: "quick", time: "20 min",
    calories: 685, tags: ["mexican", "unhealthy"],
    use: [["beef",400],["tortillas",6],["onion",1],["cheese",80],["salsa",100]] },
  { id: "potato-egg-skillet", name: "Potato & Egg Skillet", effort: "quick", time: "20 min",
    calories: 365, tags: ["vegetarian", "cheap", "lunchbox"],
    use: [["potatoes",500],["eggs",4],["onion",1],["cheese",80]] },
  { id: "chicken-stir-fry", name: "Chicken Stir Fry", effort: "moderate", time: "30 min",
    calories: 670, tags: ["asian", "healthy"],
    use: [["chicken",450],["broccoli",250],["pepper",1],["soy",30],["garlic",2],["rice",250]] },
  { id: "bean-quesadillas", name: "Bean & Cheese Quesadillas", effort: "quick", time: "15 min",
    calories: 475, tags: ["mexican", "vegetarian", "cheap"],
    use: [["tortillas",6],["blackbeans",1],["cheese",100],["onion",1]] },
  { id: "tomato-soup-grilled-cheese", name: "Tomato Basil Soup with Grilled Cheese", effort: "moderate", time: "30 min",
    calories: 465, tags: ["dutch", "vegetarian", "cheap"],
    use: [["tomatoes",2],["onion",1],["garlic",2],["bread",6],["cheese",100],["butter",20]] },
  { id: "beef-potato-hash", name: "Ground Beef & Potato Hash", effort: "moderate", time: "35 min",
    calories: 525, tags: ["cheap"],
    use: [["beef",400],["potatoes",600],["onion",1],["pepper",1],["garlic",2]] },
  { id: "chickpea-salad", name: "Chickpea Salad Bowls", effort: "quick", time: "15 min",
    calories: 320, tags: ["healthy", "vegetarian", "cheap", "lunchbox", "high-volume-low-cal"],
    use: [["chickpeas",1],["spinach",150],["pepper",1],["lime",1],["oliveoil",2]] },
  { id: "broccoli-cheddar-rice", name: "Broccoli Cheddar Rice Bowl", effort: "quick", time: "20 min",
    calories: 510, tags: ["vegetarian", "cheap"],
    use: [["rice",250],["broccoli",250],["cheese",100],["garlic",2],["butter",20]] },
  { id: "chicken-quesadillas", name: "Chicken Quesadillas", effort: "quick", time: "20 min",
    calories: 690, tags: ["mexican", "cheap"],
    use: [["chicken",450],["tortillas",6],["cheese",100],["onion",1]] },
  { id: "coconut-chickpea-spinach", name: "Coconut Curry Chickpea & Spinach", effort: "moderate", time: "30 min",
    calories: 700, tags: ["healthy", "vegetarian", "asian"],
    use: [["chickpeas",1],["coconutmilk",1],["spinach",150],["garlic",2],["onion",1],["rice",250]] },

  { id: "bami-pindasaus-noedels", name: "Noodles with Peanut Sauce & Vegetarian Chicken",
    effort: "quick", time: "15 min", calories: 785, tags: ["asian", "unhealthy"],
    use: [["bamiveg",675],["wokoil",1],["vegchicken",120],["bamikruiden",17],["woknoodles",190],["peanutsauce",300],["cassavecrackers",56]] },

  { id: "tomatensoep", name: "Tomato Soup with Meatballs & Vermicelli",
    effort: "moderate", time: "35 min", calories: 680, tags: ["dutch", "unhealthy"],
    use: [["oliveoil",3],["soepgroente",300],["tomatopuree",105],["chickenstock",1],["passata",518],["beefmeatballs",188],["vermicelli",225]] },

  { id: "gezonde-quiche", name: "Healthy Mediterranean Quiche",
    effort: "moderate", time: "80 min", calories: 690, tags: ["healthy", "mediterranean", "lunchbox"],
    use: [["wholewheatflour",94],["almondflour",56],["oliveoil",3],["quark",165],["onion",1],["leek",1],["pepper",1],["garlic",2],["courgette",1],["italianherbs",1],["smokedpaprika",1],["eggs",5],["goatcheese",225],["cherrytomatoes",188]] },

  { id: "saotosoep", name: "Saoto Soup (Surinamese Chicken Soup)",
    effort: "moderate", time: "100 min", calories: 550, tags: ["surinamese"], // kcal not published by source, estimated
    use: [["sunfloweroil",375],["chicken",300],["chickenstockliquid",600],["ginger",38],["shallot",2],["lemongrass",2],["allspice",2],["celery",30],["rice",113],["eggs",3],["mihoen",38],["adjumapepper",0.5],["ketjapmanis",3],["ketjapasin",2],["minifries",113],["friedonions",38]] },

  { id: "makkelijke-groentesoep", name: "Easy Vegetable Soup",
    effort: "quick", time: "35 min", calories: 360, tags: ["dutch", "high-volume-low-cal"],
    use: [["oliveoil",2],["soepgroente",600],["beefstockliquid",255],["beefmeatballs",188]] },

  { id: "thaise-noedelsoep", name: "Thai-style Noodle Soup",
    effort: "quick", time: "15 min", calories: 470, tags: ["asian"],
    use: [["ginger",30],["freshturmeric",23],["shallot",4],["groundcoriander",1],["groundcumin",1],["groundcardamom",1],["chiliflakes",2],["chicken",225],["sunfloweroil",34],["coconutmilk",1],["eggnoodles",188],["boksoy",2],["lime",1],["freshcilantro",11],["soy",1.5],["fishsauce",1.5],["sugar",1]] },

  { id: "mealprep-tofu-noedels", name: "Mealprep Noodles with 5-Spice Tofu & Edamame",
    effort: "moderate", time: "50 min", calories: 630, tags: ["asian", "healthy", "lunchbox"],
    use: [["edamame",150],["pointedcabbage",500],["onion",2],["sunfloweroil",30],["ricenoodles",175],["sesameoil",1],["tofu",400],["fivespice",0.5]] },

  { id: "macaronischotel-mozzarella", name: "Macaroni Bake with Mozzarella & Vegetables",
    effort: "moderate", time: "55 min", calories: 670, tags: ["healthy", "cheap"],
    use: [["onion",2],["oliveoil",3],["veganmince",131],["pastaveg",338],["tomatoes",2],["freshbasil",8],["wholewheatmacaroni",225],["creamcheesespread",75],["mozzarella",150]] },

  { id: "franse-uiensoep", name: "French Onion Soup",
    effort: "moderate", time: "60 min", calories: 380, tags: ["french", "fancy"],
    use: [["parbakedbaguette",1],["onion",6],["butter",38],["wheatflour",2],["beefstockcube",2],["cognac",3],["freshthyme",3],["gruyere",113]] },

  { id: "patatje-kapsalon", name: "Kapsalon (Fries, Shoarma & Cheese)",
    effort: "moderate", time: "45 min", calories: 675, tags: ["dutch", "unhealthy"],
    use: [["frenchfries",525],["shoarmastrips",375],["goudacheese",75],["cucumber",0.5],["freshtomato",2],["iceberglettuce",75],["garlicsauce",75]] },

  { id: "upside-down-preitaart", name: "Upside-Down Leek Tart",
    effort: "moderate", time: "80 min", calories: 470, tags: ["cheap", "lunchbox"],
    use: [["leek",3],["goudacheese",60],["lemon",0.5],["tahini",2],["pistachiopaste",2],["garlic",0.5],["puffpastry",3],["pistachios",15],["balsamicglaze",2]] },

  { id: "quinoabowl-zalm", name: "Quinoa Bowl with Grilled Courgette & Salmon",
    effort: "moderate", time: "30 min", calories: 660, tags: ["healthy", "fancy"],
    use: [["quinoa",225],["hazelnuts",30],["courgette",2],["oliveoil",2],["salmon",230],["garlic",1],["freshparsley",4],["lemon",1],["rucola",75]] },

  { id: "green-goddess-pasta", name: "Green Goddess Pasta",
    effort: "quick", time: "25 min", calories: 520, tags: ["healthy", "cheap", "high-volume-low-cal"],
    use: [["wholewheatpenne",225],["greenbeans",263],["peas",263],["onion",1],["garlic",2],["oliveoil",2],["spinach",150],["lemon",0.5],["whitebeans",1],["freshbasil",17],["creamcheesespread",75],["chiliflakes",1]] },

  { id: "penne-gehaktballetjes-broccoli", name: "Penne with Meatballs & Broccoli Sauce",
    effort: "quick", time: "25 min", calories: 615, tags: ["healthy", "cheap"],
    use: [["lemon",1],["beeftartare",225],["cottagecheese",150],["driedthyme",2],["oliveoil",2],["wholewheatpenne",225],["broccoli",450],["courgette",1]] },

  { id: "pasta-pesto-kip", name: "Pasta Pesto with Chicken",
    effort: "quick", time: "15 min", calories: 435, tags: ["dutch", "cheap", "lunchbox"],
    use: [["penne",225],["cherrytomatoes",375],["pesto",71],["rucola",65],["chicken",150],["oliveoil",2]] },

  { id: "vegan-pasta-al-funghi", name: "Vegan Pasta al Funghi",
    effort: "quick", time: "20 min", calories: 450, tags: ["italian", "healthy"],
    use: [["spaghetti",225],["mushroommix",150],["chestnutmushrooms",300],["garlic",1],["shallot",1],["oliveoil",1],["freshparsley",11],["plantcookingcream",188],["veganstockcube",0.5],["nutritionalyeast",2]] },

  // ---- Indian ----
  { id: "butter-chicken", name: "Butter Chicken with Rice",
    effort: "moderate", time: "45 min", calories: 830, tags: ["indian", "unhealthy"],
    use: [["chicken",450],["butter",40],["onion",2],["garlic",3],["ginger",20],["garammasala",2],["currypowder",1],["tomatopuree",70],["cookingcream",150],["rice",250]] },

  { id: "chana-masala", name: "Chana Masala",
    effort: "quick", time: "30 min", calories: 590, tags: ["indian", "vegetarian", "healthy"],
    use: [["chickpeas",2],["onion",2],["garlic",3],["ginger",15],["tomatoes",1],["garammasala",2],["currypowder",1],["oliveoil",2],["naan",3]] },

  { id: "palak-paneer", name: "Palak Paneer",
    effort: "moderate", time: "35 min", calories: 750, tags: ["indian", "vegetarian", "healthy"],
    use: [["paneer",300],["spinach",450],["onion",1],["garlic",3],["ginger",15],["garammasala",1],["cookingcream",100],["oliveoil",2],["rice",250]] },

  { id: "dal-tadka", name: "Dal Tadka",
    effort: "quick", time: "30 min", calories: 650, tags: ["indian", "vegetarian", "healthy", "cheap"],
    use: [["redlentils",300],["onion",1],["garlic",3],["ginger",15],["groundcumin",1],["freshturmeric",15],["tomatoes",1],["oliveoil",2],["rice",200]] },

  { id: "chicken-tikka-masala", name: "Chicken Tikka Masala",
    effort: "moderate", time: "45 min", calories: 750, tags: ["indian", "unhealthy"],
    use: [["chicken",450],["plainyogurt",150],["garammasala",2],["currypowder",1],["tomatopuree",70],["onion",2],["garlic",3],["ginger",20],["cookingcream",100],["rice",250]] },

  { id: "aloo-gobi", name: "Aloo Gobi",
    effort: "quick", time: "30 min", calories: 480, tags: ["indian", "vegetarian", "healthy", "cheap"],
    use: [["potatoes",450],["cauliflower",450],["onion",1],["garlic",2],["ginger",15],["currypowder",1],["freshturmeric",10],["oliveoil",2],["naan",3]] },

  { id: "lamb-biryani", name: "Lamb Biryani",
    effort: "involved", time: "90 min", calories: 800, tags: ["indian", "fancy"],
    use: [["lambmince",450],["rice",300],["onion",2],["garlic",3],["ginger",20],["garammasala",2],["currypowder",1],["freshcilantro",11],["plainyogurt",100]] },

  // ---- Thai / Vietnamese ----
  { id: "green-curry-chicken", name: "Thai Green Curry with Chicken",
    effort: "moderate", time: "30 min", calories: 850, tags: ["thai", "unhealthy"],
    use: [["chicken",400],["thaigreencurrypaste",3],["coconutmilk",1],["onion",1],["pepper",1],["freshbasil",10],["fishsauce",1],["sugar",1],["rice",250]] },

  { id: "massaman-curry", name: "Massaman Beef Curry",
    effort: "involved", time: "100 min", calories: 900, tags: ["thai", "unhealthy", "fancy"],
    use: [["beef",350],["coconutmilk",1],["thairedcurrypaste",3],["potatoes",300],["peanuts",30],["tamarindpaste",1],["sugar",1],["rice",200]] },

  { id: "pad-thai", name: "Pad Thai with Chicken",
    effort: "quick", time: "25 min", calories: 650, tags: ["thai", "cheap"],
    use: [["ricenoodles",250],["chicken",300],["eggs",3],["beansprouts",150],["peanuts",30],["tamarindpaste",1],["fishsauce",1.5],["sugar",1],["lime",1],["springonion",3]] },

  { id: "tom-yum-soup", name: "Tom Yum Soup with Prawns",
    effort: "quick", time: "25 min", calories: 340, tags: ["thai", "healthy", "high-volume-low-cal"],
    use: [["prawns",200],["chickenstockliquid",600],["lemongrass",2],["lime",1],["freshcilantro",11],["thairedcurrypaste",2],["mushroommix",150],["fishsauce",1],["ricenoodles",150]] },

  { id: "thai-basil-beef", name: "Thai Basil Beef",
    effort: "quick", time: "20 min", calories: 700, tags: ["thai", "unhealthy"],
    use: [["beef",400],["garlic",3],["freshbasil",15],["soy",2],["fishsauce",1],["sugar",1],["chiliflakes",1],["rice",250],["eggs",3]] },

  { id: "pho-bo", name: "Pho Bo (Vietnamese Beef Noodle Soup)",
    effort: "involved", time: "90 min", calories: 650, tags: ["vietnamese", "healthy"],
    use: [["beef",400],["beefstockliquid",900],["staranise",4],["cinnamonstick",2],["ginger",30],["onion",2],["ricenoodles",250],["beansprouts",150],["freshmint",10],["freshcilantro",15],["lime",1]] },

  { id: "banh-mi", name: "Banh Mi Sandwich with Pork",
    effort: "quick", time: "20 min", calories: 640, tags: ["vietnamese", "cheap"],
    use: [["pork",350],["parbakedbaguette",3],["cucumber",1],["freshcilantro",11],["hoisinsauce",2],["sambaloelek",1],["lime",0.5]] },

  { id: "bun-cha", name: "Bun Cha (Vietnamese Pork with Noodles)",
    effort: "moderate", time: "40 min", calories: 690, tags: ["vietnamese", "healthy"],
    use: [["pork",400],["ricenoodles",250],["freshmint",10],["freshcilantro",11],["garlic",2],["fishsauce",2],["sugar",1],["lime",1],["peanuts",20]] },

  // ---- Chinese ----
  { id: "kung-pao-chicken", name: "Kung Pao Chicken",
    effort: "quick", time: "25 min", calories: 720, tags: ["chinese", "unhealthy"],
    use: [["chicken",450],["cashews",60],["pepper",1],["springonion",3],["soy",2],["oystersauce",1],["cornstarch",1],["garlic",3],["ginger",15],["chiliflakes",1],["rice",250]] },

  { id: "sweet-sour-pork", name: "Sweet & Sour Pork",
    effort: "moderate", time: "35 min", calories: 720, tags: ["chinese", "unhealthy"],
    use: [["pork",450],["pepper",1],["onion",1],["cornstarch",2],["ketjapasin",2],["sugar",2],["tomatopuree",40],["oliveoil",2],["rice",250]] },

  { id: "mapo-tofu", name: "Mapo Tofu",
    effort: "quick", time: "25 min", calories: 680, tags: ["chinese", "cheap"],
    use: [["tofu",400],["beef",200],["garlic",3],["ginger",15],["springonion",3],["soy",2],["oystersauce",1],["sambaloelek",1],["cornstarch",1],["rice",250]] },

  { id: "chow-mein", name: "Chicken Chow Mein",
    effort: "quick", time: "20 min", calories: 540, tags: ["chinese", "cheap"],
    use: [["eggnoodles",250],["chicken",300],["pointedcabbage",300],["pepper",1],["springonion",3],["soy",2],["oystersauce",1],["garlic",2],["sesameoil",1]] },

  { id: "dumpling-soup", name: "Chinese Dumpling Soup",
    effort: "moderate", time: "40 min", calories: 480, tags: ["chinese", "healthy"],
    use: [["dumplingwrappers",21],["pork",300],["springonion",3],["ginger",15],["soy",1],["chickenstockliquid",700],["pointedcabbage",200],["sesameoil",1]] },

  // ---- Japanese ----
  { id: "teriyaki-salmon", name: "Teriyaki Salmon with Rice",
    effort: "quick", time: "25 min", calories: 570, tags: ["japanese", "healthy"],
    use: [["salmon",350],["teriyakisauce",3],["rice",250],["sesameseeds",1],["springonion",2],["broccoli",200]] },

  { id: "chicken-katsu-curry", name: "Chicken Katsu Curry",
    effort: "moderate", time: "40 min", calories: 800, tags: ["japanese", "unhealthy"],
    use: [["chicken",450],["panko",100],["eggs",2],["wheatflour",2],["sunfloweroil",30],["currypowder",1.5],["onion",1],["garlic",2],["rice",250]] },

  { id: "yakisoba", name: "Yakisoba (Japanese Fried Noodles)",
    effort: "quick", time: "20 min", calories: 480, tags: ["japanese", "cheap"],
    use: [["woknoodles",250],["pork",300],["pointedcabbage",300],["springonion",3],["garlic",2],["oystersauce",2],["ketjapmanis",2],["sugar",1]] },

  { id: "miso-ramen", name: "Miso Ramen with Egg",
    effort: "moderate", time: "35 min", calories: 540, tags: ["japanese", "healthy"],
    use: [["eggnoodles",250],["misopaste",3],["chickenstockliquid",700],["eggs",3],["springonion",3],["boksoy",2],["chicken",200],["sesameoil",1]] },

  // ---- Korean ----
  { id: "bibimbap", name: "Bibimbap (Korean Rice Bowl)",
    effort: "moderate", time: "40 min", calories: 660, tags: ["korean", "healthy"],
    use: [["rice",250],["beef",300],["spinach",150],["beansprouts",150],["eggs",3],["gochujang",2],["sesameoil",1],["sesameseeds",1],["garlic",2]] },

  { id: "korean-fried-chicken-bowl", name: "Korean Fried Chicken Rice Bowl",
    effort: "moderate", time: "40 min", calories: 800, tags: ["korean", "unhealthy"],
    use: [["chicken",450],["cornstarch",3],["sunfloweroil",60],["gochujang",2],["soy",1],["sugar",1],["garlic",2],["sesameseeds",1],["rice",250]] },

  { id: "kimchi-jjigae", name: "Kimchi Jjigae (Kimchi Stew)",
    effort: "quick", time: "30 min", calories: 700, tags: ["korean", "healthy"],
    use: [["kimchi",400],["pork",300],["tofu",300],["gochugaru",1],["springonion",3],["garlic",2],["chickenstockliquid",500],["rice",250]] },

  // ---- Indonesian ----
  { id: "nasi-goreng", name: "Nasi Goreng with Chicken",
    effort: "quick", time: "25 min", calories: 670, tags: ["indonesian", "cheap"],
    use: [["rice",300],["chicken",300],["eggs",3],["ketjapmanis",3],["sambaloelek",1],["onion",1],["garlic",2],["friedonions",20]] },

  { id: "rendang", name: "Beef Rendang",
    effort: "involved", time: "120 min", calories: 880, tags: ["indonesian", "fancy", "unhealthy"],
    use: [["beef",400],["coconutmilk",1],["onion",2],["garlic",3],["ginger",20],["lemongrass",2],["freshturmeric",15],["sugar",1],["rice",250]] },

  { id: "gado-gado", name: "Gado-Gado (Indonesian Vegetable Salad with Peanut Sauce)",
    effort: "quick", time: "25 min", calories: 480, tags: ["indonesian", "vegetarian", "healthy"],
    use: [["pointedcabbage",300],["beansprouts",150],["greenbeans",200],["eggs",3],["tofu",200],["peanutsauce",200],["cassavecrackers",40],["potatoes",200]] },

  // ---- Mexican ----
  { id: "chicken-enchiladas", name: "Chicken Enchiladas",
    effort: "moderate", time: "45 min", calories: 720, tags: ["mexican", "unhealthy"],
    use: [["chicken",400],["tortillas",6],["enchiladasauce",300],["cheese",150],["onion",1],["jalapenos",30],["sourcream",60]] },

  { id: "beef-chili-con-carne", name: "Chili Con Carne",
    effort: "moderate", time: "50 min", calories: 760, tags: ["mexican", "healthy", "cheap"],
    use: [["beef",450],["blackbeans",2],["tomatoes",2],["onion",1],["garlic",2],["pepper",1],["tacoseasoning",1],["chiliflakes",1],["rice",200]] },

  { id: "burrito-bowl", name: "Chicken Burrito Bowl",
    effort: "quick", time: "25 min", calories: 800, tags: ["mexican", "healthy"],
    use: [["rice",250],["chicken",350],["blackbeans",1],["avocado",1],["salsa",100],["cheese",80],["jalapenos",20],["lime",1]] },

  { id: "beef-fajitas", name: "Beef Fajitas",
    effort: "quick", time: "25 min", calories: 650, tags: ["mexican", "cheap"],
    use: [["beef",400],["pepper",2],["onion",2],["tortillas",6],["tacoseasoning",1],["sourcream",60],["cheese",60],["lime",1]] },

  // ---- American ----
  { id: "bbq-pulled-pork-sandwich", name: "BBQ Pulled Pork Sandwich",
    effort: "involved", time: "150 min", calories: 700, tags: ["american", "unhealthy"],
    use: [["pork",500],["bbqsauce",4],["burgerbuns",3],["onion",1],["iceberglettuce",75]] },

  { id: "mac-and-cheese", name: "Classic Mac and Cheese",
    effort: "quick", time: "25 min", calories: 800, tags: ["american", "vegetarian", "unhealthy"],
    use: [["wholewheatmacaroni",300],["cheese",200],["butter",40],["wheatflour",2],["milk",400],["breadcrumbs",30]] },

  { id: "meatloaf-mash", name: "Meatloaf with Mashed Potatoes",
    effort: "moderate", time: "60 min", calories: 760, tags: ["american", "cheap"],
    use: [["beef",500],["breadcrumbs",50],["eggs",2],["onion",1],["bbqsauce",2],["potatoes",700],["butter",30],["milk",100]] },

  { id: "classic-burger", name: "Classic Cheeseburger with Fries",
    effort: "quick", time: "25 min", calories: 1050, tags: ["american", "unhealthy"],
    use: [["beef",450],["burgerbuns",3],["cheese",90],["iceberglettuce",60],["freshtomato",2],["onion",1],["frenchfries",450]] },

  // ---- German ----
  { id: "bratwurst-sauerkraut", name: "Bratwurst with Sauerkraut & Mash",
    effort: "moderate", time: "40 min", calories: 520, tags: ["german", "cheap"],
    use: [["bratwurst",3],["sauerkraut",300],["potatoes",600],["butter",30],["onion",1],["milk",100]] },

  { id: "currywurst", name: "Currywurst with Fries",
    effort: "quick", time: "25 min", calories: 640, tags: ["german", "unhealthy"],
    use: [["bratwurst",3],["tomatopuree",100],["currypowder",2],["sugar",1],["frenchfries",450]] },

  // ---- Moroccan ----
  { id: "chicken-tagine", name: "Chicken Tagine with Apricots",
    effort: "involved", time: "90 min", calories: 780, tags: ["moroccan", "fancy"],
    use: [["chicken",500],["driedapricots",80],["onion",2],["garlic",2],["raselhanout",2],["harissa",1],["couscous",250],["oliveoil",2]] },

  { id: "veggie-couscous", name: "Moroccan Vegetable Couscous",
    effort: "quick", time: "30 min", calories: 580, tags: ["moroccan", "vegetarian", "healthy", "cheap"],
    use: [["couscous",300],["chickpeas",1],["courgette",2],["pepper",1],["onion",1],["raselhanout",2],["oliveoil",2],["driedapricots",40]] },

  // ---- British ----
  { id: "fish-and-chips", name: "Fish and Chips",
    effort: "moderate", time: "40 min", calories: 790, tags: ["british", "unhealthy"],
    use: [["codfillet",450],["wheatflour",60],["sunfloweroil",60],["frenchfries",500],["peas",200],["lemon",1]] },

  { id: "shepherds-pie", name: "Shepherd's Pie",
    effort: "moderate", time: "60 min", calories: 700, tags: ["british", "cheap"],
    use: [["lambmince",450],["potatoes",700],["onion",1],["garlic",2],["peas",150],["beefstockliquid",200],["butter",30],["milk",80]] },

  // ---- Greek ----
  { id: "greek-moussaka", name: "Moussaka",
    effort: "involved", time: "100 min", calories: 600, tags: ["greek", "fancy"],
    use: [["beef",400],["courgette",2],["onion",1],["garlic",2],["tomatoes",1],["cookingcream",150],["eggs",2],["parmesan",40],["oliveoil",3]] },

  { id: "greek-souvlaki", name: "Chicken Souvlaki with Pita",
    effort: "quick", time: "30 min", calories: 520, tags: ["greek", "healthy"],
    use: [["chicken",450],["lemon",1],["oregano",1],["garlic",2],["oliveoil",2],["pita",3],["plainyogurt",100],["cucumber",1],["freshtomato",2]] },

  { id: "greek-salad-chicken", name: "Greek Salad with Grilled Chicken",
    effort: "quick", time: "20 min", calories: 645, tags: ["greek", "healthy"],
    use: [["chicken",350],["feta",150],["olives",60],["cucumber",1],["freshtomato",3],["oliveoil",2],["oregano",1],["pita",3]] },

  { id: "spanakopita", name: "Spanakopita (Spinach & Feta Pie)",
    effort: "involved", time: "75 min", calories: 460, tags: ["greek", "vegetarian"],
    use: [["spinach",450],["feta",200],["puffpastry",5],["eggs",3],["onion",1],["oliveoil",2],["driedthyme",1]] },

  // ---- Spanish ----
  { id: "seafood-paella", name: "Seafood Paella",
    effort: "involved", time: "80 min", calories: 790, tags: ["spanish", "fancy"],
    use: [["rice",300],["mussels",400],["prawns",200],["chorizo",150],["saffron",4],["pepper",1],["onion",1],["garlic",2],["tomatoes",1],["chickenstockliquid",500]] },

  { id: "spanish-tortilla", name: "Spanish Tortilla (Potato Omelette)",
    effort: "moderate", time: "40 min", calories: 540, tags: ["spanish", "vegetarian", "cheap", "lunchbox"],
    use: [["potatoes",600],["eggs",8],["onion",1],["oliveoil",4]] },

  { id: "chorizo-bean-stew", name: "Chorizo & White Bean Stew",
    effort: "moderate", time: "40 min", calories: 610, tags: ["spanish", "cheap"],
    use: [["chorizo",250],["whitebeans",2],["onion",1],["garlic",2],["tomatoes",1],["smokedpaprika",1],["parbakedbaguette",2]] },

  { id: "gazpacho-with-bread", name: "Gazpacho with Crusty Bread",
    effort: "quick", time: "20 min", calories: 560, tags: ["spanish", "healthy", "high-volume-low-cal"],
    use: [["tomatoes",3],["cucumber",1],["pepper",1],["onion",1],["garlic",2],["oliveoil",3],["parbakedbaguette",3],["feta",100]] },

  // ---- French ----
  { id: "coq-au-vin", name: "Coq au Vin",
    effort: "involved", time: "90 min", calories: 720, tags: ["french", "fancy"],
    use: [["chicken",600],["redwine",300],["baconlardons",100],["mushroommix",200],["onion",2],["garlic",2],["wheatflour",2],["freshthyme",3]] },

  { id: "ratatouille", name: "Ratatouille with Crusty Bread",
    effort: "moderate", time: "50 min", calories: 510, tags: ["french", "vegetarian", "healthy"],
    use: [["courgette",2],["pepper",2],["onion",1],["garlic",2],["tomatoes",2],["oliveoil",3],["parbakedbaguette",3],["italianherbs",1]] },

  { id: "quiche-lorraine", name: "Quiche Lorraine",
    effort: "moderate", time: "70 min", calories: 800, tags: ["french", "fancy"],
    use: [["puffpastry",5],["eggs",5],["baconlardons",150],["cookingcream",200],["gruyere",100],["onion",1]] },

  { id: "croque-monsieur", name: "Croque Monsieur",
    effort: "quick", time: "20 min", calories: 710, tags: ["french", "unhealthy"],
    use: [["bread",9],["ham",200],["gruyere",150],["butter",40],["wheatflour",2],["milk",200]] },

  // ---- Mediterranean / Middle Eastern ----
  { id: "shakshuka", name: "Shakshuka (Eggs in Tomato Sauce)",
    effort: "quick", time: "25 min", calories: 610, tags: ["mediterranean", "vegetarian", "healthy"],
    use: [["eggs",6],["tomatoes",2],["onion",1],["pepper",1],["garlic",2],["smokedpaprika",1],["groundcumin",1],["feta",80],["parbakedbaguette",3]] },

  { id: "falafel-wrap", name: "Falafel Wrap with Tahini",
    effort: "moderate", time: "40 min", calories: 680, tags: ["mediterranean", "vegetarian", "healthy"],
    use: [["chickpeas",2],["garlic",3],["freshcilantro",15],["groundcumin",1],["wheatflour",2],["sunfloweroil",60],["tortillas",6],["tahini",3],["cucumber",1],["iceberglettuce",60]] },

  { id: "lamb-koftas", name: "Lamb Koftas with Tahini Sauce",
    effort: "moderate", time: "35 min", calories: 630, tags: ["mediterranean", "fancy"],
    use: [["lambmince",450],["garlic",3],["groundcumin",1],["smokedpaprika",1],["freshparsley",15],["tahini",2],["lemon",1],["pita",3]] },

  { id: "hummus-bowl-chicken", name: "Hummus Bowl with Grilled Chicken",
    effort: "quick", time: "25 min", calories: 760, tags: ["mediterranean", "healthy"],
    use: [["chickpeas",2],["tahini",2],["lemon",1],["garlic",2],["oliveoil",3],["chicken",350],["cherrytomatoes",150],["pita",3]] },

  { id: "lamb-kebabs-rice", name: "Lamb Kebabs with Spiced Rice",
    effort: "moderate", time: "40 min", calories: 740, tags: ["mediterranean", "fancy"],
    use: [["lambmince",450],["groundcumin",1],["groundcoriander",1],["garlic",2],["onion",1],["rice",250],["plainyogurt",100],["freshmint",10]] },

  // ---- Vegetarian / vegan ----
  { id: "lentil-soup", name: "Hearty Red Lentil Soup",
    effort: "quick", time: "35 min", calories: 600, tags: ["vegetarian", "healthy", "cheap", "high-volume-low-cal"],
    use: [["redlentils",300],["onion",1],["garlic",2],["groundcumin",1],["tomatoes",1],["veganstockcube",1],["parbakedbaguette",2]] },

  { id: "veggie-chili", name: "Vegetarian Chili",
    effort: "moderate", time: "40 min", calories: 720, tags: ["vegetarian", "healthy", "cheap"],
    use: [["blackbeans",2],["whitebeans",1],["tomatoes",2],["onion",1],["pepper",1],["garlic",2],["tacoseasoning",1],["veganmince",175],["rice",250]] },

  { id: "buddha-bowl", name: "Quinoa Buddha Bowl",
    effort: "quick", time: "25 min", calories: 560, tags: ["vegetarian", "healthy", "high-volume-low-cal"],
    use: [["quinoa",225],["chickpeas",1],["avocado",1],["cherrytomatoes",150],["cucumber",1],["spinach",100],["tahini",2],["lemon",1]] },

  { id: "veggie-jalfrezi", name: "Vegetable Jalfrezi",
    effort: "quick", time: "30 min", calories: 480, tags: ["indian", "vegetarian", "healthy", "cheap"],
    use: [["cauliflower",300],["pepper",2],["onion",1],["garlic",2],["chickpeas",1],["currypowder",1],["freshturmeric",10],["tomatoes",1],["rice",250]] },

  // ---- Caribbean / African / Surinamese ----
  { id: "jerk-chicken-rice-peas", name: "Jerk Chicken with Rice & Peas",
    effort: "moderate", time: "50 min", calories: 900, tags: ["caribbean", "fancy"],
    use: [["chicken",400],["allspice",2],["chiliflakes",1],["garlic",3],["lime",1],["coconutmilk",1],["whitebeans",1],["rice",250]] },

  { id: "jollof-rice", name: "Jollof Rice with Chicken",
    effort: "moderate", time: "50 min", calories: 750, tags: ["african", "cheap"],
    use: [["rice",300],["chicken",400],["tomatoes",2],["onion",2],["pepper",1],["garlic",2],["tomatopuree",60],["sunfloweroil",30]] },

  { id: "roti-kip", name: "Surinamese Chicken Roti",
    effort: "involved", time: "90 min", calories: 860, tags: ["surinamese", "fancy"],
    use: [["chicken",500],["wheatflour",200],["potatoes",300],["groundcumin",1],["freshturmeric",15],["garlic",3],["onion",1],["allspice",2],["sunfloweroil",60]] },
];
