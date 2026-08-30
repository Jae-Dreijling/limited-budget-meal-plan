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
  codfillet:          { name: "cod fillet",                       unit: "g",        packSize: 300, packLabel: "~300 g (2 fillets)",     price: 10.99 },
  lambmince:          { name: "lamb mince",                       unit: "g",        packSize: 400, packLabel: "400 g pack",             price: 6.39 },

  // ---- Greek ----
  feta:               { name: "feta cheese",                      unit: "g",        packSize: 200, packLabel: "200 g block",            price: 2.09 },
  olives:             { name: "kalamata olives",                  unit: "g",        packSize: 195, packLabel: "195 g jar",              price: 3.00 },
  pita:               { name: "pita bread",                       unit: "piece",    packSize: 4,   packLabel: "4-pack",                 price: 1.99 },
  oregano:            { name: "dried oregano",                    unit: "tsp",      packSize: 5,   packLabel: "8 g jar (~5 tsp)",       price: 1.49 },

  // ---- Spanish ----
  chorizo:            { name: "chorizo sausage",                  unit: "g",        packSize: 250, packLabel: "250 g",                  price: 2.99 },
  saffron:            { name: "saffron threads",                  unit: "pinch",    packSize: 20,  packLabel: "0.5 g tube (~20 pinches)",price: 5.49 },
  mussels:            { name: "mussels",                          unit: "g",        packSize: 1000,packLabel: "1 kg net (fresh)",       price: 4.99 },
  prawns:             { name: "peeled prawns",                    unit: "g",        packSize: 200, packLabel: "200 g bag (frozen)",     price: 5.19 },

  // ---- French ----
  redwine:            { name: "red wine (cooking)",                unit: "ml",       packSize: 750, packLabel: "750 ml bottle",          price: 4.29 },
  baconlardons:       { name: "bacon lardons",                     unit: "g",        packSize: 250, packLabel: "250 g pack",             price: 4.59 },
  ham:                { name: "cooked ham",                        unit: "g",        packSize: 150, packLabel: "150 g pack",             price: 2.39 },

  // ---- Pantry basics still missing ----
  milk:                { name: "milk",                             unit: "ml",       packSize: 1000,packLabel: "1 L",                     price: 1.19 },
};

// ---------- Recipes (3 servings), amounts in the ingredient's base unit ----------
// calories on the first 17 recipes are estimates (no source page — same
// basis as the calculations below, not measured), backfilled to match the
// recipes added afterward.
//
// steps/mealPrep provenance: recipes whose ids match the batch converted
// from real AH.nl (Allerhande) recipe pages carry steps adapted from those
// published recipes. Every other recipe's steps are authored to match its
// fixed `use` list, not sourced from a specific page.
const RECIPES = [
  { id: "pasta-spinach", name: "Garlic Butter Pasta with Spinach", effort: "quick", time: "15 min",
    calories: 480, tags: ["italian", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Cook the pasta in salted boiling water until al dente; drain, reserving a splash of the cooking water.",
      "Melt the butter in the same pot over medium heat and add the garlic; cook for 1 minute until fragrant, don't let it brown.",
      "Add the spinach and stir until just wilted, about 2 minutes.",
      "Return the pasta to the pot with a splash of the cooking water and toss to coat.",
      "Stir in the parmesan, season with pepper, and serve immediately."
    ],
    use: [["pasta",300],["garlic",3],["butter",30],["spinach",150],["parmesan",30]] },
  { id: "chicken-rice", name: "Chicken & Rice Bowl", effort: "moderate", time: "35 min",
    calories: 650, tags: ["asian", "healthy"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Season the chicken thighs with pepper and pan-fry in a splash of oil over medium-high heat, about 6-7 minutes per side, until cooked through.",
      "Slice the chicken and set aside.",
      "In the same pan, add the garlic and broccoli florets with a splash of water; cover and steam-fry for 4-5 minutes until tender-crisp.",
      "Stir in the soy sauce, then serve over the rice topped with the sliced chicken."
    ],
    use: [["chicken",450],["rice",250],["garlic",2],["soy",30],["broccoli",200]] },
  { id: "bean-tacos", name: "Black Bean Tacos", effort: "quick", time: "15 min",
    calories: 460, tags: ["mexican", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Warm the tortillas in a dry pan or microwave.",
      "Heat the black beans in a small pan with a splash of water until warmed through, lightly mashing some for texture.",
      "Dice the onion and season the beans with pepper.",
      "Fill each tortilla with beans, cheese, and salsa.",
      "Squeeze over lime juice just before serving."
    ],
    use: [["tortillas",6],["blackbeans",1],["cheese",80],["onion",1],["lime",1],["salsa",100]] },
  { id: "veg-fried-rice", name: "Veggie Fried Rice", effort: "quick", time: "20 min",
    calories: 500, tags: ["asian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the rice ahead of time and let it cool (day-old rice fries best).",
      "Heat a splash of oil in a wok or large pan over high heat and scramble the eggs; remove and set aside.",
      "Add the garlic and frozen mixed vegetables to the pan and stir-fry for 2-3 minutes.",
      "Add the rice, breaking up any clumps, and stir-fry for 3-4 minutes.",
      "Return the egg to the pan, stir in the soy sauce, and toss everything together."
    ],
    use: [["rice",300],["eggs",3],["frozenveg",300],["soy",30],["garlic",2]] },
  { id: "baked-chicken-potato", name: "Baked Chicken Thighs with Potatoes", effort: "moderate", time: "40 min",
    calories: 700, tags: ["dutch", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 200°C.",
      "Cut the potatoes into chunks and toss with the onion, garlic, olive oil, and pepper on a baking tray.",
      "Nestle the chicken thighs among the potatoes, skin side up.",
      "Roast for 35-40 minutes, until the chicken is cooked through and the potatoes are golden.",
      "Let rest for a few minutes before serving."
    ],
    use: [["chicken",600],["potatoes",700],["onion",1],["garlic",3],["oliveoil",2]] },
  { id: "spaghetti-marinara", name: "Spaghetti Marinara", effort: "quick", time: "20 min",
    calories: 435, tags: ["italian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the pasta in salted boiling water until al dente; drain.",
      "Meanwhile, heat a little oil in a pan and soften the onion and garlic for 3-4 minutes.",
      "Add the canned tomatoes, breaking them up, and simmer for 10-12 minutes until thickened.",
      "Season with pepper, toss through the drained pasta.",
      "Top with grated parmesan to serve."
    ],
    use: [["pasta",300],["tomatoes",1],["garlic",2],["onion",1],["parmesan",30]] },
  { id: "chickpea-curry", name: "Chickpea Curry", effort: "moderate", time: "35 min",
    calories: 690, tags: ["healthy", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil in a pan and soften the onion and garlic for 3-4 minutes.",
      "Add the canned tomatoes and simmer for 5 minutes.",
      "Stir in the chickpeas and coconut milk, and simmer for 10-15 minutes until thickened.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Season the curry with pepper and serve over the rice."
    ],
    use: [["chickpeas",1],["tomatoes",1],["onion",1],["garlic",2],["coconutmilk",1],["rice",250]] },
  { id: "beef-tacos", name: "Beef Tacos", effort: "quick", time: "20 min",
    calories: 685, tags: ["mexican", "unhealthy"], mealPrep: false,
    steps: [
      "Warm the tortillas in a dry pan or microwave.",
      "Brown the ground beef in a hot pan, breaking it up as it cooks, about 6-8 minutes.",
      "Dice the onion and stir half through the beef; season with pepper.",
      "Fill the tortillas with the beef, cheese, and salsa.",
      "Top with the remaining raw onion."
    ],
    use: [["beef",400],["tortillas",6],["onion",1],["cheese",80],["salsa",100]] },
  { id: "potato-egg-skillet", name: "Potato & Egg Skillet", effort: "quick", time: "20 min",
    calories: 365, tags: ["vegetarian", "cheap", "lunchbox"], mealPrep: false,
    steps: [
      "Dice the potatoes small and parboil for 5 minutes; drain well.",
      "Heat a little oil in a pan and fry the potatoes with the onion until golden, about 10 minutes.",
      "Whisk the eggs and pour over the potatoes; cook over low heat until nearly set.",
      "Sprinkle over the cheese and cover until melted.",
      "Season with pepper and serve straight from the pan."
    ],
    use: [["potatoes",500],["eggs",4],["onion",1],["cheese",80]] },
  { id: "chicken-stir-fry", name: "Chicken Stir Fry", effort: "moderate", time: "30 min",
    calories: 670, tags: ["asian", "healthy"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Cut the chicken into strips and stir-fry in a hot, oiled pan for 5-6 minutes until cooked through; set aside.",
      "Add the broccoli and pepper to the pan with a splash of water; stir-fry for 3-4 minutes until tender-crisp.",
      "Add the garlic and return the chicken to the pan.",
      "Stir in the soy sauce and serve over the rice."
    ],
    use: [["chicken",450],["broccoli",250],["pepper",1],["soy",30],["garlic",2],["rice",250]] },
  { id: "bean-quesadillas", name: "Bean & Cheese Quesadillas", effort: "quick", time: "15 min",
    calories: 475, tags: ["mexican", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Mash the black beans lightly with a fork and season with pepper.",
      "Dice the onion finely.",
      "Spread beans, cheese, and onion over half of each tortilla; fold over.",
      "Dry-fry each quesadilla in a hot pan for 2-3 minutes per side until golden and the cheese has melted.",
      "Cut into wedges and serve."
    ],
    use: [["tortillas",6],["blackbeans",1],["cheese",100],["onion",1]] },
  { id: "tomato-soup-grilled-cheese", name: "Tomato Basil Soup with Grilled Cheese", effort: "moderate", time: "30 min",
    calories: 465, tags: ["dutch", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil in a pot and soften the onion and garlic for 3-4 minutes.",
      "Add the canned tomatoes and a splash of water; simmer for 15 minutes.",
      "Blend the soup smooth with a stick blender and season with pepper.",
      "Meanwhile, butter the bread and make grilled cheese sandwiches in a hot pan, pressing until golden on both sides and the cheese has melted.",
      "Serve the soup with the grilled cheese cut into triangles for dipping."
    ],
    use: [["tomatoes",2],["onion",1],["garlic",2],["bread",6],["cheese",100],["butter",20]] },
  { id: "beef-potato-hash", name: "Ground Beef & Potato Hash", effort: "moderate", time: "35 min",
    calories: 525, tags: ["cheap"], mealPrep: true,
    steps: [
      "Dice the potatoes small and parboil for 5 minutes; drain.",
      "Brown the ground beef in a hot pan, breaking it up, about 5 minutes.",
      "Add the onion, pepper, and garlic; cook for 3-4 minutes.",
      "Stir in the potatoes and fry, stirring occasionally, until everything is golden and cooked through, about 10 minutes.",
      "Season with pepper and serve."
    ],
    use: [["beef",400],["potatoes",600],["onion",1],["pepper",1],["garlic",2]] },
  { id: "chickpea-salad", name: "Chickpea Salad Bowls", effort: "quick", time: "15 min",
    calories: 320, tags: ["healthy", "vegetarian", "cheap", "lunchbox", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Drain and rinse the chickpeas.",
      "Dice the pepper and roughly chop the spinach.",
      "Toss the chickpeas, pepper, and spinach together with the olive oil.",
      "Squeeze over the lime juice and season with pepper.",
      "Divide between bowls."
    ],
    use: [["chickpeas",1],["spinach",150],["pepper",1],["lime",1],["oliveoil",2]] },
  { id: "broccoli-cheddar-rice", name: "Broccoli Cheddar Rice Bowl", effort: "quick", time: "20 min",
    calories: 510, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Steam or boil the broccoli florets for 4-5 minutes until tender.",
      "Melt the butter in a pan and soften the garlic for 1 minute.",
      "Stir in the rice, broccoli, and cheese until the cheese melts through.",
      "Season with pepper and serve."
    ],
    use: [["rice",250],["broccoli",250],["cheese",100],["garlic",2],["butter",20]] },
  { id: "chicken-quesadillas", name: "Chicken Quesadillas", effort: "quick", time: "20 min",
    calories: 690, tags: ["mexican", "cheap"], mealPrep: false,
    steps: [
      "Cut the chicken into small pieces and pan-fry until cooked through, about 6-7 minutes.",
      "Dice the onion finely.",
      "Spread chicken, cheese, and onion over half of each tortilla; fold over.",
      "Dry-fry each quesadilla for 2-3 minutes per side until golden and the cheese has melted.",
      "Cut into wedges and serve."
    ],
    use: [["chicken",450],["tortillas",6],["cheese",100],["onion",1]] },
  { id: "coconut-chickpea-spinach", name: "Coconut Curry Chickpea & Spinach", effort: "moderate", time: "30 min",
    calories: 700, tags: ["healthy", "vegetarian", "asian"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion and garlic for 3-4 minutes.",
      "Stir in the chickpeas and coconut milk; simmer for 10 minutes.",
      "Add the spinach and stir until wilted.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Season the curry with pepper and serve over the rice."
    ],
    use: [["chickpeas",1],["coconutmilk",1],["spinach",150],["garlic",2],["onion",1],["rice",250]] },

  { id: "bami-pindasaus-noedels", name: "Noodles with Peanut Sauce & Vegetarian Chicken",
    effort: "quick", time: "15 min", calories: 785, tags: ["asian", "unhealthy"], mealPrep: false,
    steps: [
      "Prepare the wok noodles according to the package instructions and drain.",
      "Heat the wok oil in a wok over high heat and stir-fry the vegetarian chicken pieces with the bami vegetable mix for 4-5 minutes.",
      "Stir in the bami spice mix and cook for another minute.",
      "Add the drained noodles and toss everything together.",
      "Serve with the peanut sauce spooned over and the cassava crackers alongside."
    ],
    use: [["bamiveg",675],["wokoil",1],["vegchicken",120],["bamikruiden",17],["woknoodles",190],["peanutsauce",300],["cassavecrackers",56]] },

  { id: "tomatensoep", name: "Tomato Soup with Meatballs & Vermicelli",
    effort: "moderate", time: "35 min", calories: 680, tags: ["dutch", "unhealthy"], mealPrep: true,
    steps: [
      "Heat the olive oil in a soup pot and fry the soup vegetable mix on high heat for 3 minutes; add the tomato puree and fry another 3 minutes.",
      "Crumble in the stock cube and add the passata and boiling water; bring to the boil and simmer for 15 minutes, covered, stirring occasionally.",
      "Blend the soup smooth with a stick blender.",
      "Add the meatballs and vermicelli and cook for another 10 minutes.",
      "Season with pepper and serve."
    ],
    use: [["oliveoil",3],["soepgroente",300],["tomatopuree",105],["chickenstock",1],["passata",518],["beefmeatballs",188],["vermicelli",225]] },

  { id: "gezonde-quiche", name: "Healthy Mediterranean Quiche",
    effort: "moderate", time: "80 min", calories: 690, tags: ["healthy", "mediterranean", "lunchbox"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C and line a springform tin with baking paper.",
      "Mix the wholewheat flour, almond flour, half the olive oil, and 120g of the quark into a smooth dough; press into the tin and up the sides, prick the base with a fork, and pre-bake for 15 minutes.",
      "Meanwhile, dice the onion, leek, pepper, and courgette; soften in the remaining oil with the garlic, Italian herbs, and smoked paprika for 5-6 minutes.",
      "Whisk the eggs with the remaining quark and season with pepper; stir through the cooked vegetables and crumble in the goat cheese.",
      "Pour into the pre-baked crust, top with the cherry tomatoes, and bake for 30-35 minutes until set and golden."
    ],
    use: [["wholewheatflour",94],["almondflour",56],["oliveoil",3],["quark",165],["onion",1],["leek",1],["pepper",1],["garlic",2],["courgette",1],["italianherbs",1],["smokedpaprika",1],["eggs",5],["goatcheese",225],["cherrytomatoes",188]] },

  { id: "saotosoep", name: "Saoto Soup (Surinamese Chicken Soup)",
    effort: "moderate", time: "100 min", calories: 550, tags: ["surinamese"], mealPrep: true, // kcal not published by source, estimated
    steps: [
      "Heat oil in a pan and fry the chicken thighs on medium-high heat for about 6 minutes until golden.",
      "Transfer the chicken to a soup pot and add the chicken stock.",
      "Thinly slice the ginger, roughly chop the shallots, and bruise the lemongrass with the back of a knife; add these with the allspice and half the celery to the pot and bring to the boil.",
      "Simmer gently, half-covered, for 1½ hours, until the chicken is very tender; shred the chicken and return it to the pot.",
      "Meanwhile, cook the rice and boil the eggs; soak the mihoen in hot water until soft.",
      "Serve the soup ladled over rice and mihoen, topped with egg, mini fries, fried onions, and a splash each of ketjap manis and ketjap asin, with adjuma pepper on the side."
    ],
    use: [["sunfloweroil",375],["chicken",300],["chickenstockliquid",600],["ginger",38],["shallot",2],["lemongrass",2],["allspice",2],["celery",30],["rice",113],["eggs",3],["mihoen",38],["adjumapepper",0.5],["ketjapmanis",3],["ketjapasin",2],["minifries",113],["friedonions",38]] },

  { id: "makkelijke-groentesoep", name: "Easy Vegetable Soup",
    effort: "quick", time: "35 min", calories: 360, tags: ["dutch", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Heat the olive oil in a soup pot on high heat and fry the soup vegetable mix for 5 minutes.",
      "Pour in the beef stock and bring to the boil.",
      "Simmer gently, covered, for 30 minutes.",
      "Add the meatballs for the final 10 minutes of cooking.",
      "Season with pepper and serve."
    ],
    use: [["oliveoil",2],["soepgroente",600],["beefstockliquid",255],["beefmeatballs",188]] },

  { id: "thaise-noedelsoep", name: "Thai-style Noodle Soup",
    effort: "quick", time: "15 min", calories: 470, tags: ["asian"], mealPrep: false,
    steps: [
      "Cut the chicken into strips. Heat the sunflower oil in a soup pot and stir-fry the chicken for 2 minutes.",
      "Peel and finely chop the ginger and turmeric, and add with the shallots, coriander, cumin, cardamom, and chili flakes; stir-fry for 1 minute more.",
      "Add the coconut milk and enough water to make a soup; bring to the boil and simmer for 5 minutes.",
      "Break the egg noodles into the pot and cook according to the package time; add the bok choy for the final 2 minutes.",
      "Squeeze in the lime juice and stir through the fish sauce, sugar, and cilantro; season with pepper."
    ],
    use: [["ginger",30],["freshturmeric",23],["shallot",4],["groundcoriander",1],["groundcumin",1],["groundcardamom",1],["chiliflakes",2],["chicken",225],["sunfloweroil",34],["coconutmilk",1],["eggnoodles",188],["boksoy",2],["lime",1],["freshcilantro",11],["soy",1.5],["fishsauce",1.5],["sugar",1]] },

  { id: "mealprep-tofu-noedels", name: "Mealprep Noodles with 5-Spice Tofu & Edamame",
    effort: "moderate", time: "50 min", calories: 630, tags: ["asian", "healthy", "lunchbox"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C. Cut the pointed cabbage into quarters, remove the core, and slice into strips; slice the onion into half rings. Toss both with a quarter of the sunflower oil and pepper, spread on a lined baking tray, and roast for 35 minutes, stirring halfway.",
      "Meanwhile, prepare the rice noodles according to the package instructions, rinse under cold water, and toss with the sesame oil.",
      "Crumble the tofu and pat dry. Heat the remaining oil in a wok and fry the tofu over medium-high heat for about 20 minutes until crisp, stirring in the five-spice seasoning after 10 minutes.",
      "Let the tofu and roasted vegetables cool.",
      "Divide the noodles, tofu, roasted vegetables, and edamame between airtight containers; keeps in the fridge for up to 3 days and can be eaten cold or reheated."
    ],
    use: [["edamame",150],["pointedcabbage",500],["onion",2],["sunfloweroil",30],["ricenoodles",175],["sesameoil",1],["tofu",400],["fivespice",0.5]] },

  { id: "macaronischotel-mozzarella", name: "Macaroni Bake with Mozzarella & Vegetables",
    effort: "moderate", time: "55 min", calories: 670, tags: ["healthy", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C. Slice the onion into thin half rings; heat the olive oil in a pan and fry the onion for 5-7 minutes.",
      "Add the plant-based mince and diced mixed vegetables and fry for 5 minutes.",
      "Add the canned tomatoes and a splash of water; bring to the boil and simmer for 10 minutes.",
      "Stir in the uncooked macaroni, cream cheese spread, and basil; season with pepper and transfer to a baking dish.",
      "Tear the mozzarella over the top, cover with foil, and bake for 25 minutes; remove the foil and bake for a further 5 minutes until golden."
    ],
    use: [["onion",2],["oliveoil",3],["veganmince",131],["pastaveg",338],["tomatoes",2],["freshbasil",8],["wholewheatmacaroni",225],["creamcheesespread",75],["mozzarella",150]] },

  { id: "franse-uiensoep", name: "French Onion Soup",
    effort: "moderate", time: "60 min", calories: 380, tags: ["french", "fancy"], mealPrep: true,
    steps: [
      "Slice the onions into thin half rings. Melt the butter in a large, heavy-bottomed pot and caramelize the onions over medium-high heat for 30 minutes, stirring regularly.",
      "Sprinkle over the flour, season with pepper, and cook for 3 minutes, stirring.",
      "Dissolve the stock cubes in boiling water and add to the pot with the cognac and thyme leaves; bring to the boil.",
      "Simmer gently for 20 minutes.",
      "Slice the baguette diagonally, grill until golden, and float a slice in each bowl topped with the gruyère; grill briefly until the cheese melts."
    ],
    use: [["parbakedbaguette",1],["onion",6],["butter",38],["wheatflour",2],["beefstockcube",2],["cognac",3],["freshthyme",3],["gruyere",113]] },

  { id: "patatje-kapsalon", name: "Kapsalon (Fries, Shoarma & Cheese)",
    effort: "moderate", time: "45 min", calories: 675, tags: ["dutch", "unhealthy"], mealPrep: false,
    steps: [
      "Bake the fries according to the package instructions until golden and crisp.",
      "Meanwhile, fry the shoarma strips in a hot, dry pan for 6-8 minutes until crisp at the edges.",
      "Layer the fries in an oven dish, top with the shoarma, and scatter over the gouda.",
      "Grill under a hot oven grill for a few minutes until the cheese melts.",
      "Top with the sliced cucumber, tomato, and iceberg lettuce, and finish with the garlic sauce."
    ],
    use: [["frenchfries",525],["shoarmastrips",375],["goudacheese",75],["cucumber",0.5],["freshtomato",2],["iceberglettuce",75],["garlicsauce",75]] },

  { id: "upside-down-preitaart", name: "Upside-Down Leek Tart",
    effort: "moderate", time: "80 min", calories: 470, tags: ["cheap", "lunchbox"], mealPrep: false,
    steps: [
      "Preheat the oven to 200°C. Trim the leeks to 20cm pieces and rinse well.",
      "Roast the leeks on a lined baking tray for 30 minutes.",
      "Meanwhile, grate the gouda, and mix the tahini, pistachio paste, garlic, and a splash of water with the lemon juice and zest into a smooth sauce.",
      "Let the leeks cool for 10 minutes, then halve lengthwise. Halve the puff pastry sheets and overlap them slightly; lay the leek halves cut-side down, sprinkle with cheese, and wrap the pastry around them.",
      "Bake for a further 20 minutes until golden, then flip onto a plate, spoon over the tahini sauce and balsamic glaze, and scatter with chopped pistachios."
    ],
    use: [["leek",3],["goudacheese",60],["lemon",0.5],["tahini",2],["pistachiopaste",2],["garlic",0.5],["puffpastry",3],["pistachios",15],["balsamicglaze",2]] },

  { id: "quinoabowl-zalm", name: "Quinoa Bowl with Grilled Courgette & Salmon",
    effort: "moderate", time: "30 min", calories: 660, tags: ["healthy", "fancy"], mealPrep: false,
    steps: [
      "Cook the quinoa according to the package instructions.",
      "Toast the hazelnuts in a dry pan for 2-3 minutes until fragrant; roughly chop.",
      "Slice the courgette and grill in a hot griddle pan with a little olive oil, a few minutes per side, until charred and tender.",
      "Season the salmon and pan-fry or grill for about 6 minutes total, until just cooked through and flaking.",
      "Divide the quinoa, courgette, rucola, and garlic between bowls, top with the flaked salmon and hazelnuts, and finish with lemon juice and a drizzle of olive oil."
    ],
    use: [["quinoa",225],["hazelnuts",30],["courgette",2],["oliveoil",2],["salmon",230],["garlic",1],["freshparsley",4],["lemon",1],["rucola",75]] },

  { id: "green-goddess-pasta", name: "Green Goddess Pasta",
    effort: "quick", time: "25 min", calories: 520, tags: ["healthy", "cheap", "high-volume-low-cal"], mealPrep: false,
    steps: [
      "Cook the pasta according to the package instructions; drain, reserving a cup of the cooking water.",
      "Cook the peas and green beans for 4-5 minutes until tender; drain.",
      "Heat a little of the olive oil and soften the onion for 2 minutes, add the garlic for another minute, then add the spinach in batches and let it wilt.",
      "Blend the spinach mixture with the cream cheese spread, half the peas and beans, the basil, lemon juice, and chili flakes into a smooth sauce, loosening with the reserved cooking water as needed.",
      "Toss the sauce through the pasta with the remaining peas and beans and the white beans; warm through for 2-3 minutes and season with pepper."
    ],
    use: [["wholewheatpenne",225],["greenbeans",263],["peas",263],["onion",1],["garlic",2],["oliveoil",2],["spinach",150],["lemon",0.5],["whitebeans",1],["freshbasil",17],["creamcheesespread",75],["chiliflakes",1]] },

  { id: "penne-gehaktballetjes-broccoli", name: "Penne with Meatballs & Broccoli Sauce",
    effort: "quick", time: "25 min", calories: 615, tags: ["healthy", "cheap"], mealPrep: true,
    steps: [
      "Zest and juice the lemon; mix the beef tartare with the lemon zest, half the cottage cheese, thyme, and pepper, and roll into small meatballs.",
      "Heat a little olive oil and fry the meatballs for about 10 minutes until browned and cooked through.",
      "Meanwhile, cook the penne according to the package instructions.",
      "Boil the broccoli florets (and peeled, chopped stalk) for 5 minutes until tender; drain, reserving the cooking water, then blend the broccoli with the reserved water and lemon juice into a sauce, and stir in the remaining cottage cheese.",
      "Grill the sliced courgette in a hot pan for a few minutes per side, then toss the sauce through the drained pasta and serve topped with the meatballs and courgette."
    ],
    use: [["lemon",1],["beeftartare",225],["cottagecheese",150],["driedthyme",2],["oliveoil",2],["wholewheatpenne",225],["broccoli",450],["courgette",1]] },

  { id: "pasta-pesto-kip", name: "Pasta Pesto with Chicken",
    effort: "quick", time: "15 min", calories: 435, tags: ["dutch", "cheap", "lunchbox"], mealPrep: false,
    steps: [
      "Cook the penne according to the package instructions; drain, reserving a splash of the cooking water.",
      "Meanwhile, halve the cherry tomatoes and slice the chicken.",
      "Warm the chicken through in a pan if needed.",
      "Mix the pesto, chicken, and reserved cooking water through the hot pasta.",
      "Fold through the cherry tomatoes and rucola, season with pepper, and serve."
    ],
    use: [["penne",225],["cherrytomatoes",375],["pesto",71],["rucola",65],["chicken",150],["oliveoil",2]] },

  { id: "vegan-pasta-al-funghi", name: "Vegan Pasta al Funghi",
    effort: "quick", time: "20 min", calories: 450, tags: ["italian", "healthy"], mealPrep: false,
    steps: [
      "Cook the spaghetti according to the package instructions.",
      "Meanwhile, slice the mushrooms and chestnut mushrooms, and finely chop the garlic and shallot.",
      "Heat a little of the olive oil and soften the shallot and garlic for 2 minutes, stirring; add the rest of the oil and the mushrooms and fry for 8 minutes on medium-high heat.",
      "Add the plant-based cooking cream, drained spaghetti, and crumbled stock cube to the mushrooms; warm through for 2 minutes, stirring.",
      "Season generously with pepper, and scatter over the parsley and nutritional yeast to serve."
    ],
    use: [["spaghetti",225],["mushroommix",150],["chestnutmushrooms",300],["garlic",1],["shallot",1],["oliveoil",1],["freshparsley",11],["plantcookingcream",188],["veganstockcube",0.5],["nutritionalyeast",2]] },

  // ---- Indian ----
  { id: "butter-chicken", name: "Butter Chicken with Rice",
    effort: "moderate", time: "45 min", calories: 830, tags: ["indian", "unhealthy"], mealPrep: true,
    steps: [
      "Season the chicken and pan-fry in a little of the butter until browned, about 8 minutes; set aside.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes.",
      "Stir in the garam masala and curry powder and cook for 1 minute until fragrant.",
      "Add the tomato puree and cooking cream, return the chicken, and simmer for 10-12 minutes until the chicken is cooked through.",
      "Stir in the remaining butter and serve over cooked rice."
    ],
    use: [["chicken",450],["butter",40],["onion",2],["garlic",3],["ginger",20],["garammasala",2],["currypowder",1],["tomatopuree",70],["cookingcream",150],["rice",250]] },

  { id: "chana-masala", name: "Chana Masala",
    effort: "quick", time: "30 min", calories: 590, tags: ["indian", "vegetarian", "healthy"], mealPrep: true,
    steps: [
      "Heat the olive oil and soften the onion and garlic with the ginger for 4-5 minutes.",
      "Stir in the garam masala and curry powder and cook for 1 minute.",
      "Add the canned tomatoes and chickpeas, and simmer for 15-20 minutes until thickened, mashing some chickpeas for texture.",
      "Season with pepper.",
      "Warm the naan and serve alongside."
    ],
    use: [["chickpeas",2],["onion",2],["garlic",3],["ginger",15],["tomatoes",1],["garammasala",2],["currypowder",1],["oliveoil",2],["naan",3]] },

  { id: "palak-paneer", name: "Palak Paneer",
    effort: "moderate", time: "35 min", calories: 750, tags: ["indian", "vegetarian", "healthy"], mealPrep: true,
    steps: [
      "Cube the paneer and pan-fry in a little olive oil until golden on all sides; set aside.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes.",
      "Add the spinach in batches and let it wilt down.",
      "Blend the spinach mixture smooth (or leave chunky), stir in the garam masala and cooking cream, and simmer for 5 minutes.",
      "Return the paneer to warm through, and serve over cooked rice."
    ],
    use: [["paneer",300],["spinach",450],["onion",1],["garlic",3],["ginger",15],["garammasala",1],["cookingcream",100],["oliveoil",2],["rice",250]] },

  { id: "dal-tadka", name: "Dal Tadka",
    effort: "quick", time: "30 min", calories: 650, tags: ["indian", "vegetarian", "healthy", "cheap"], mealPrep: true,
    steps: [
      "Rinse the red lentils. Heat the olive oil and soften the onion and garlic with the ginger for 4-5 minutes.",
      "Stir in the cumin and add the lentils, canned tomatoes, and enough water to cover.",
      "Simmer for 20-25 minutes, stirring occasionally, until the lentils have broken down and thickened.",
      "Meanwhile, cook the rice.",
      "Season the dal with pepper and serve over the rice."
    ],
    use: [["redlentils",300],["onion",1],["garlic",3],["ginger",15],["groundcumin",1],["freshturmeric",15],["tomatoes",1],["oliveoil",2],["rice",200]] },

  { id: "chicken-tikka-masala", name: "Chicken Tikka Masala",
    effort: "moderate", time: "45 min", calories: 750, tags: ["indian", "unhealthy"], mealPrep: true,
    steps: [
      "Marinate the chicken in the yogurt with half the garam masala for 15 minutes if time allows, then pan-fry until browned, about 8 minutes.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes; stir in the remaining garam masala and curry powder.",
      "Add the tomato puree and cooking cream and simmer for 5 minutes.",
      "Return the chicken and simmer for 10 minutes until cooked through.",
      "Serve over cooked rice."
    ],
    use: [["chicken",450],["plainyogurt",150],["garammasala",2],["currypowder",1],["tomatopuree",70],["onion",2],["garlic",3],["ginger",20],["cookingcream",100],["rice",250]] },

  { id: "aloo-gobi", name: "Aloo Gobi",
    effort: "quick", time: "30 min", calories: 480, tags: ["indian", "vegetarian", "healthy", "cheap"], mealPrep: true,
    steps: [
      "Cut the potatoes and cauliflower into bite-sized pieces.",
      "Heat the olive oil and soften the onion and garlic with the ginger for 3-4 minutes.",
      "Stir in the curry powder and turmeric, add the potatoes and cauliflower, and toss to coat.",
      "Add a splash of water, cover, and cook for 15-18 minutes, stirring occasionally, until tender.",
      "Season with pepper and serve with warmed naan."
    ],
    use: [["potatoes",450],["cauliflower",450],["onion",1],["garlic",2],["ginger",15],["currypowder",1],["freshturmeric",10],["oliveoil",2],["naan",3]] },

  { id: "lamb-biryani", name: "Lamb Biryani",
    effort: "involved", time: "90 min", calories: 800, tags: ["indian", "fancy"], mealPrep: true,
    steps: [
      "Brown the lamb mince in a dry pan, breaking it up, about 6-8 minutes; set aside.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes, then stir in the garam masala and curry powder.",
      "Return the lamb, add the rice and enough water to cook it according to the package instructions, and stir together.",
      "Cover and simmer until the rice is tender and the liquid absorbed, about 15-18 minutes.",
      "Stir through most of the cilantro, season with pepper, and serve with a dollop of yogurt and the remaining cilantro on top."
    ],
    use: [["lambmince",450],["rice",300],["onion",2],["garlic",3],["ginger",20],["garammasala",2],["currypowder",1],["freshcilantro",11],["plainyogurt",100]] },

  // ---- Thai / Vietnamese ----
  { id: "green-curry-chicken", name: "Thai Green Curry with Chicken",
    effort: "moderate", time: "30 min", calories: 850, tags: ["thai", "unhealthy"], mealPrep: true,
    steps: [
      "Cut the chicken into bite-sized pieces.",
      "Heat a little oil and fry the curry paste for 1 minute until fragrant.",
      "Add the chicken and cook for 3-4 minutes, then stir in the coconut milk, onion, and pepper.",
      "Simmer for 12-15 minutes until the chicken is cooked through.",
      "Stir in the fish sauce, sugar, and basil, and serve over cooked rice."
    ],
    use: [["chicken",400],["thaigreencurrypaste",3],["coconutmilk",1],["onion",1],["pepper",1],["freshbasil",10],["fishsauce",1],["sugar",1],["rice",250]] },

  { id: "massaman-curry", name: "Massaman Beef Curry",
    effort: "involved", time: "100 min", calories: 900, tags: ["thai", "unhealthy", "fancy"], mealPrep: true,
    steps: [
      "Brown the ground beef in a hot pan, breaking it up, about 5 minutes.",
      "Stir in the curry paste and cook for 1 minute, then add the coconut milk and potatoes.",
      "Simmer, covered, for 25-30 minutes until the beef and potatoes are tender.",
      "Stir in the peanuts, tamarind paste, and sugar.",
      "Serve over cooked rice."
    ],
    use: [["beef",350],["coconutmilk",1],["thairedcurrypaste",3],["potatoes",300],["peanuts",30],["tamarindpaste",1],["sugar",1],["rice",200]] },

  { id: "pad-thai", name: "Pad Thai with Chicken",
    effort: "quick", time: "25 min", calories: 650, tags: ["thai", "cheap"], mealPrep: false,
    steps: [
      "Soak or cook the rice noodles according to the package instructions.",
      "Heat a little oil in a wok and scramble the eggs; push to one side.",
      "Add the chicken and stir-fry until cooked through, about 5-6 minutes.",
      "Add the noodles, bean sprouts, tamarind paste, fish sauce, and sugar, and toss everything together over high heat for 2-3 minutes.",
      "Squeeze over the lime juice and top with peanuts and spring onion."
    ],
    use: [["ricenoodles",250],["chicken",300],["eggs",3],["beansprouts",150],["peanuts",30],["tamarindpaste",1],["fishsauce",1.5],["sugar",1],["lime",1],["springonion",3]] },

  { id: "tom-yum-soup", name: "Tom Yum Soup with Prawns",
    effort: "quick", time: "25 min", calories: 340, tags: ["thai", "healthy", "high-volume-low-cal"], mealPrep: false,
    steps: [
      "Bring the chicken stock to the boil with the bruised lemongrass and curry paste.",
      "Add the mushrooms and simmer for 5 minutes.",
      "Add the rice noodles and cook according to the package time.",
      "Add the prawns for the final 2-3 minutes, until pink and cooked through.",
      "Stir in the fish sauce and lime juice, and top with cilantro."
    ],
    use: [["prawns",200],["chickenstockliquid",600],["lemongrass",2],["lime",1],["freshcilantro",11],["thairedcurrypaste",2],["mushroommix",150],["fishsauce",1],["ricenoodles",150]] },

  { id: "thai-basil-beef", name: "Thai Basil Beef",
    effort: "quick", time: "20 min", calories: 700, tags: ["thai", "unhealthy"], mealPrep: false,
    steps: [
      "Heat a little oil in a wok over high heat and stir-fry the beef in batches until browned, a few minutes each.",
      "Add the garlic and chili flakes and stir-fry for 30 seconds.",
      "Stir in the soy sauce, fish sauce, and sugar, and toss to coat.",
      "Remove from the heat and stir through the basil until just wilted.",
      "Fry the eggs separately and serve on top of the beef with rice."
    ],
    use: [["beef",400],["garlic",3],["freshbasil",15],["soy",2],["fishsauce",1],["sugar",1],["chiliflakes",1],["rice",250],["eggs",3]] },

  { id: "pho-bo", name: "Pho Bo (Vietnamese Beef Noodle Soup)",
    effort: "involved", time: "90 min", calories: 650, tags: ["vietnamese", "healthy"], mealPrep: true,
    steps: [
      "Char the onion halves in a dry pot for a few minutes, then add the beef stock, star anise, cinnamon, and ginger.",
      "Simmer for 30 minutes to infuse, then strain if you like a clear broth.",
      "Thinly slice the beef and cook the rice noodles according to the package instructions.",
      "Bring the broth back to a simmer and cook the beef slices in it for 1-2 minutes until just cooked.",
      "Divide the noodles between bowls, ladle over the broth and beef, and top with bean sprouts, mint, cilantro, and a squeeze of lime."
    ],
    use: [["beef",400],["beefstockliquid",900],["staranise",4],["cinnamonstick",2],["ginger",30],["onion",2],["ricenoodles",250],["beansprouts",150],["freshmint",10],["freshcilantro",15],["lime",1]] },

  { id: "banh-mi", name: "Banh Mi Sandwich with Pork",
    effort: "quick", time: "20 min", calories: 640, tags: ["vietnamese", "cheap"], mealPrep: false,
    steps: [
      "Pan-fry the pork until browned and cooked through, about 8-10 minutes; toss with the hoisin sauce and sambal oelek.",
      "Slice the baguettes open and lightly toast if you like.",
      "Thinly slice the cucumber.",
      "Fill the baguettes with the pork, cucumber, and cilantro.",
      "Finish with a squeeze of lime."
    ],
    use: [["pork",350],["parbakedbaguette",3],["cucumber",1],["freshcilantro",11],["hoisinsauce",2],["sambaloelek",1],["lime",0.5]] },

  { id: "bun-cha", name: "Bun Cha (Vietnamese Pork with Noodles)",
    effort: "moderate", time: "40 min", calories: 690, tags: ["vietnamese", "healthy"], mealPrep: false,
    steps: [
      "Pan-fry the pork until browned and cooked through, about 8-10 minutes; stir in the fish sauce and sugar.",
      "Cook the rice noodles according to the package instructions.",
      "Toss the garlic through the pork for the last minute of cooking.",
      "Divide the noodles between bowls and top with the pork.",
      "Scatter over the mint, cilantro, and peanuts, and finish with a squeeze of lime."
    ],
    use: [["pork",400],["ricenoodles",250],["freshmint",10],["freshcilantro",11],["garlic",2],["fishsauce",2],["sugar",1],["lime",1],["peanuts",20]] },

  // ---- Chinese ----
  { id: "kung-pao-chicken", name: "Kung Pao Chicken",
    effort: "quick", time: "25 min", calories: 720, tags: ["chinese", "unhealthy"], mealPrep: true,
    steps: [
      "Cut the chicken into bite-sized pieces and toss with the cornstarch.",
      "Heat a little oil in a wok and stir-fry the chicken until browned and cooked through, about 6 minutes; set aside.",
      "Add the pepper, garlic, ginger, and chili flakes to the wok and stir-fry for 2 minutes.",
      "Return the chicken, add the soy sauce and oyster sauce, and toss to coat.",
      "Stir through the cashews and serve over cooked rice."
    ],
    use: [["chicken",450],["cashews",60],["pepper",1],["springonion",3],["soy",2],["oystersauce",1],["cornstarch",1],["garlic",3],["ginger",15],["chiliflakes",1],["rice",250]] },

  { id: "sweet-sour-pork", name: "Sweet & Sour Pork",
    effort: "moderate", time: "35 min", calories: 720, tags: ["chinese", "unhealthy"], mealPrep: true,
    steps: [
      "Cut the pork into bite-sized pieces and toss with half the cornstarch.",
      "Heat the olive oil in a wok and stir-fry the pork until browned and cooked through, about 6-8 minutes; set aside.",
      "Stir-fry the onion and pepper for 3-4 minutes.",
      "Mix the remaining cornstarch with the tomato puree, ketjap asin, and sugar and a splash of water; add to the wok and simmer until thickened.",
      "Return the pork, toss to coat, and serve over cooked rice."
    ],
    use: [["pork",450],["pepper",1],["onion",1],["cornstarch",2],["ketjapasin",2],["sugar",2],["tomatopuree",40],["oliveoil",2],["rice",250]] },

  { id: "mapo-tofu", name: "Mapo Tofu",
    effort: "quick", time: "25 min", calories: 680, tags: ["chinese", "cheap"], mealPrep: true,
    steps: [
      "Cube the tofu and set aside.",
      "Brown the ground beef in a wok, breaking it up, about 5 minutes.",
      "Add the garlic, ginger, and spring onion, and stir-fry for 1 minute.",
      "Stir in the soy sauce, oyster sauce, and sambal oelek, then gently fold in the tofu.",
      "Thicken with the cornstarch mixed into a splash of water, and serve over cooked rice."
    ],
    use: [["tofu",400],["beef",200],["garlic",3],["ginger",15],["springonion",3],["soy",2],["oystersauce",1],["sambaloelek",1],["cornstarch",1],["rice",250]] },

  { id: "chow-mein", name: "Chicken Chow Mein",
    effort: "quick", time: "20 min", calories: 540, tags: ["chinese", "cheap"], mealPrep: false,
    steps: [
      "Cook the egg noodles according to the package instructions; drain.",
      "Heat the sesame oil in a wok and stir-fry the chicken until cooked through, about 5-6 minutes; set aside.",
      "Stir-fry the cabbage, pepper, and spring onion for 3-4 minutes.",
      "Add the garlic, noodles, and chicken back to the wok.",
      "Stir in the soy sauce and oyster sauce and toss everything together over high heat for 2 minutes."
    ],
    use: [["eggnoodles",250],["chicken",300],["pointedcabbage",300],["pepper",1],["springonion",3],["soy",2],["oystersauce",1],["garlic",2],["sesameoil",1]] },

  { id: "dumpling-soup", name: "Chinese Dumpling Soup",
    effort: "moderate", time: "40 min", calories: 480, tags: ["chinese", "healthy"], mealPrep: true,
    steps: [
      "Brown the pork in a pan, breaking it up, about 5 minutes; stir in the ginger, spring onion, and soy sauce.",
      "Spoon small portions of the filling into the dumpling wrappers, wet the edges, and fold to seal.",
      "Bring the chicken stock to a simmer in a pot.",
      "Add the cabbage and dumplings and simmer for 6-8 minutes until the dumplings float and are cooked through.",
      "Finish with a drizzle of sesame oil."
    ],
    use: [["dumplingwrappers",21],["pork",300],["springonion",3],["ginger",15],["soy",1],["chickenstockliquid",700],["pointedcabbage",200],["sesameoil",1]] },

  // ---- Japanese ----
  { id: "teriyaki-salmon", name: "Teriyaki Salmon with Rice",
    effort: "quick", time: "25 min", calories: 570, tags: ["japanese", "healthy"], mealPrep: false,
    steps: [
      "Cook the rice according to the package instructions.",
      "Pan-fry or grill the salmon skin-side down for 4-5 minutes, then flip and cook for another 2-3 minutes.",
      "Brush or spoon over the teriyaki sauce for the last minute of cooking, turning to glaze.",
      "Steam or boil the broccoli for 4-5 minutes until tender.",
      "Serve the salmon and broccoli over rice, sprinkled with sesame seeds and sliced spring onion."
    ],
    use: [["salmon",350],["teriyakisauce",3],["rice",250],["sesameseeds",1],["springonion",2],["broccoli",200]] },

  { id: "chicken-katsu-curry", name: "Chicken Katsu Curry",
    effort: "moderate", time: "40 min", calories: 800, tags: ["japanese", "unhealthy"], mealPrep: true,
    steps: [
      "Season the chicken, coat in flour, beaten egg, then panko breadcrumbs.",
      "Shallow-fry in the sunflower oil for 3-4 minutes per side until golden and cooked through; drain and slice.",
      "Meanwhile, soften the onion and garlic in a little oil, stir in the curry powder, and add water to make a sauce; simmer for 8-10 minutes until thickened.",
      "Cook the rice according to the package instructions.",
      "Serve the sliced katsu chicken over rice with the curry sauce spooned over."
    ],
    use: [["chicken",450],["panko",100],["eggs",2],["wheatflour",2],["sunfloweroil",30],["currypowder",1.5],["onion",1],["garlic",2],["rice",250]] },

  { id: "yakisoba", name: "Yakisoba (Japanese Fried Noodles)",
    effort: "quick", time: "20 min", calories: 480, tags: ["japanese", "cheap"], mealPrep: false,
    steps: [
      "Pan-fry the pork until browned and cooked through, about 6-8 minutes; set aside.",
      "Stir-fry the cabbage, spring onion, and garlic in the same pan for 3-4 minutes.",
      "Add the wok noodles and toss to break them up and heat through.",
      "Return the pork, add the oyster sauce, ketjap manis, and sugar, and toss everything together for 2 minutes.",
      "Serve immediately."
    ],
    use: [["woknoodles",250],["pork",300],["pointedcabbage",300],["springonion",3],["garlic",2],["oystersauce",2],["ketjapmanis",2],["sugar",1]] },

  { id: "miso-ramen", name: "Miso Ramen with Egg",
    effort: "moderate", time: "35 min", calories: 540, tags: ["japanese", "healthy"], mealPrep: false,
    steps: [
      "Cook the egg noodles according to the package instructions.",
      "Bring the chicken stock to a simmer and whisk in the miso paste.",
      "Pan-fry the sliced chicken until cooked through, about 6 minutes.",
      "Boil or soft-boil the eggs to your liking.",
      "Divide the noodles and chicken between bowls, ladle over the miso broth, add the bok choy, and top with the eggs, spring onion, and a drizzle of sesame oil."
    ],
    use: [["eggnoodles",250],["misopaste",3],["chickenstockliquid",700],["eggs",3],["springonion",3],["boksoy",2],["chicken",200],["sesameoil",1]] },

  // ---- Korean ----
  { id: "bibimbap", name: "Bibimbap (Korean Rice Bowl)",
    effort: "moderate", time: "40 min", calories: 660, tags: ["korean", "healthy"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Brown the ground beef in a hot pan, breaking it up, about 6 minutes; season and set aside.",
      "Quickly stir-fry the spinach and bean sprouts separately with a little garlic and sesame oil, a minute or two each.",
      "Fry the eggs sunny-side up.",
      "Divide the rice between bowls, arrange the beef and vegetables on top, add a fried egg, and finish with gochujang and sesame seeds."
    ],
    use: [["rice",250],["beef",300],["spinach",150],["beansprouts",150],["eggs",3],["gochujang",2],["sesameoil",1],["sesameseeds",1],["garlic",2]] },

  { id: "korean-fried-chicken-bowl", name: "Korean Fried Chicken Rice Bowl",
    effort: "moderate", time: "40 min", calories: 800, tags: ["korean", "unhealthy"], mealPrep: true,
    steps: [
      "Cut the chicken into bite-sized pieces and toss with the cornstarch.",
      "Shallow-fry in the sunflower oil until golden and cooked through, about 6-8 minutes; drain.",
      "Whisk together the gochujang, soy sauce, sugar, and garlic in a small pan and warm through.",
      "Toss the fried chicken through the sauce.",
      "Cook the rice, and serve the chicken over it, topped with sesame seeds."
    ],
    use: [["chicken",450],["cornstarch",3],["sunfloweroil",60],["gochujang",2],["soy",1],["sugar",1],["garlic",2],["sesameseeds",1],["rice",250]] },

  { id: "kimchi-jjigae", name: "Kimchi Jjigae (Kimchi Stew)",
    effort: "quick", time: "30 min", calories: 700, tags: ["korean", "healthy"], mealPrep: true,
    steps: [
      "Pan-fry the pork until browned, about 5 minutes.",
      "Add the kimchi and gochugaru and fry for 2-3 minutes.",
      "Pour in the chicken stock and bring to a simmer.",
      "Add the tofu, cut into cubes, and the garlic and spring onion; simmer for 10 minutes.",
      "Cook the rice and serve the stew alongside."
    ],
    use: [["kimchi",400],["pork",300],["tofu",300],["gochugaru",1],["springonion",3],["garlic",2],["chickenstockliquid",500],["rice",250]] },

  // ---- Indonesian ----
  { id: "nasi-goreng", name: "Nasi Goreng with Chicken",
    effort: "quick", time: "25 min", calories: 670, tags: ["indonesian", "cheap"], mealPrep: true,
    steps: [
      "Cook the rice ahead of time and let it cool.",
      "Heat a little oil in a wok and scramble the eggs; set aside.",
      "Stir-fry the chicken until cooked through, about 5-6 minutes, then add the onion and garlic for 2 minutes.",
      "Add the rice, breaking up any clumps, and stir-fry for 3-4 minutes; stir in the ketjap manis and sambal oelek.",
      "Return the egg, top with fried onions, and serve."
    ],
    use: [["rice",300],["chicken",300],["eggs",3],["ketjapmanis",3],["sambaloelek",1],["onion",1],["garlic",2],["friedonions",20]] },

  { id: "rendang", name: "Beef Rendang",
    effort: "involved", time: "120 min", calories: 880, tags: ["indonesian", "fancy", "unhealthy"], mealPrep: true,
    steps: [
      "Brown the ground beef in a dry pan, breaking it up, about 5 minutes.",
      "Soften the onion, garlic, and ginger in the same pan for 3-4 minutes.",
      "Bruise the lemongrass and add with the turmeric, coconut milk, and sugar.",
      "Simmer uncovered for 30-35 minutes, stirring occasionally, until the sauce has reduced and thickened.",
      "Serve over cooked rice."
    ],
    use: [["beef",400],["coconutmilk",1],["onion",2],["garlic",3],["ginger",20],["lemongrass",2],["freshturmeric",15],["sugar",1],["rice",250]] },

  { id: "gado-gado", name: "Gado-Gado (Indonesian Vegetable Salad with Peanut Sauce)",
    effort: "quick", time: "25 min", calories: 480, tags: ["indonesian", "vegetarian", "healthy"], mealPrep: false,
    steps: [
      "Boil or steam the potatoes until tender, about 12-15 minutes; slice.",
      "Blanch the cabbage and green beans for 2-3 minutes; drain.",
      "Boil the eggs to your liking and halve.",
      "Pan-fry the tofu cubes until golden on all sides.",
      "Arrange the potatoes, cabbage, green beans, tofu, and eggs on plates, spoon over the peanut sauce, and serve with cassava crackers."
    ],
    use: [["pointedcabbage",300],["beansprouts",150],["greenbeans",200],["eggs",3],["tofu",200],["peanutsauce",200],["cassavecrackers",40],["potatoes",200]] },

  // ---- Mexican ----
  { id: "chicken-enchiladas", name: "Chicken Enchiladas",
    effort: "moderate", time: "45 min", calories: 720, tags: ["mexican", "unhealthy"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Cook the chicken (poach or pan-fry) until cooked through, then shred; mix with a little of the enchilada sauce, cheese, and diced onion.",
      "Roll the mixture into the tortillas and place seam-side down in a baking dish.",
      "Pour over the remaining enchilada sauce and scatter with the rest of the cheese.",
      "Bake for 20 minutes until bubbling, and top with jalapeños and a dollop of sour cream."
    ],
    use: [["chicken",400],["tortillas",6],["enchiladasauce",300],["cheese",150],["onion",1],["jalapenos",30],["sourcream",60]] },

  { id: "beef-chili-con-carne", name: "Chili Con Carne",
    effort: "moderate", time: "50 min", calories: 760, tags: ["mexican", "healthy", "cheap"], mealPrep: true,
    steps: [
      "Brown the ground beef in a large pot, breaking it up, about 6-8 minutes.",
      "Add the onion, garlic, and pepper, and cook for 4-5 minutes.",
      "Stir in the taco seasoning, canned tomatoes, and black beans; simmer for 25-30 minutes.",
      "Season with chili flakes and pepper to taste.",
      "Serve over cooked rice."
    ],
    use: [["beef",450],["blackbeans",2],["tomatoes",2],["onion",1],["garlic",2],["pepper",1],["tacoseasoning",1],["chiliflakes",1],["rice",200]] },

  { id: "burrito-bowl", name: "Chicken Burrito Bowl",
    effort: "quick", time: "25 min", calories: 800, tags: ["mexican", "healthy"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Cut the chicken into strips and pan-fry until cooked through, about 6-7 minutes.",
      "Warm the black beans through.",
      "Divide the rice between bowls and top with the chicken, beans, salsa, cheese, and jalapeños.",
      "Slice the avocado and add on top with a squeeze of lime."
    ],
    use: [["rice",250],["chicken",350],["blackbeans",1],["avocado",1],["salsa",100],["cheese",80],["jalapenos",20],["lime",1]] },

  { id: "beef-fajitas", name: "Beef Fajitas",
    effort: "quick", time: "25 min", calories: 650, tags: ["mexican", "cheap"], mealPrep: false,
    steps: [
      "Slice the beef into thin strips and toss with the taco seasoning.",
      "Heat a hot pan and stir-fry the beef for 3-4 minutes until browned; set aside.",
      "Stir-fry the pepper and onion in the same pan for 4-5 minutes until softened.",
      "Warm the tortillas and return the beef to the pan briefly to reheat.",
      "Fill the tortillas with the beef and vegetables, cheese, and sour cream, with a squeeze of lime."
    ],
    use: [["beef",400],["pepper",2],["onion",2],["tortillas",6],["tacoseasoning",1],["sourcream",60],["cheese",60],["lime",1]] },

  // ---- American ----
  { id: "bbq-pulled-pork-sandwich", name: "BBQ Pulled Pork Sandwich",
    effort: "involved", time: "150 min", calories: 700, tags: ["american", "unhealthy"], mealPrep: true,
    steps: [
      "Preheat the oven to 150°C.",
      "Rub the pork with pepper, place in a covered ovenproof dish with a splash of water, and slow-roast for about 2-2½ hours until it shreds easily with a fork.",
      "Shred the pork and toss with the BBQ sauce.",
      "Slice the onion thinly.",
      "Pile the pulled pork onto the burger buns with the iceberg lettuce and raw onion."
    ],
    use: [["pork",500],["bbqsauce",4],["burgerbuns",3],["onion",1],["iceberglettuce",75]] },

  { id: "mac-and-cheese", name: "Classic Mac and Cheese",
    effort: "quick", time: "25 min", calories: 800, tags: ["american", "vegetarian", "unhealthy"], mealPrep: true,
    steps: [
      "Cook the macaroni according to the package instructions; drain.",
      "Melt the butter in a pan, whisk in the flour, and cook for 1 minute.",
      "Gradually whisk in the milk and cook, stirring, until thickened, about 4-5 minutes.",
      "Stir in the cheese until melted, then fold through the macaroni.",
      "Scatter over the breadcrumbs and grill briefly until golden, if you like."
    ],
    use: [["wholewheatmacaroni",300],["cheese",200],["butter",40],["wheatflour",2],["milk",400],["breadcrumbs",30]] },

  { id: "meatloaf-mash", name: "Meatloaf with Mashed Potatoes",
    effort: "moderate", time: "60 min", calories: 760, tags: ["american", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C.",
      "Mix the ground beef with the breadcrumbs, egg, diced onion, and a spoonful of BBQ sauce; shape into a loaf in a baking dish and brush with more BBQ sauce.",
      "Bake for 45-50 minutes until cooked through.",
      "Meanwhile, boil the potatoes until tender, about 15-18 minutes; drain and mash with the butter and milk.",
      "Slice the meatloaf and serve with the mash."
    ],
    use: [["beef",500],["breadcrumbs",50],["eggs",2],["onion",1],["bbqsauce",2],["potatoes",700],["butter",30],["milk",100]] },

  { id: "classic-burger", name: "Classic Cheeseburger with Fries",
    effort: "quick", time: "25 min", calories: 1050, tags: ["american", "unhealthy"], mealPrep: false,
    steps: [
      "Shape the ground beef into patties and season with pepper.",
      "Bake the fries according to the package instructions.",
      "Pan-fry or grill the patties for 3-4 minutes per side, topping with cheese for the last minute to melt.",
      "Toast the burger buns.",
      "Build the burgers with lettuce, tomato, and onion, and serve with the fries."
    ],
    use: [["beef",450],["burgerbuns",3],["cheese",90],["iceberglettuce",60],["freshtomato",2],["onion",1],["frenchfries",450]] },

  // ---- German ----
  { id: "bratwurst-sauerkraut", name: "Bratwurst with Sauerkraut & Mash",
    effort: "moderate", time: "40 min", calories: 520, tags: ["german", "cheap"], mealPrep: true,
    steps: [
      "Boil the potatoes until tender, about 15-18 minutes; drain and mash with the butter and milk.",
      "Meanwhile, pan-fry the bratwurst for 10-12 minutes, turning, until browned and cooked through.",
      "Warm the sauerkraut through in a small pan with the diced onion.",
      "Serve the bratwurst with the mash and sauerkraut."
    ],
    use: [["bratwurst",3],["sauerkraut",300],["potatoes",600],["butter",30],["onion",1],["milk",100]] },

  { id: "currywurst", name: "Currywurst with Fries",
    effort: "quick", time: "25 min", calories: 640, tags: ["german", "unhealthy"], mealPrep: false,
    steps: [
      "Bake the fries according to the package instructions.",
      "Pan-fry the bratwurst for 10-12 minutes until browned and cooked through; slice into bite-sized pieces.",
      "Warm the tomato puree with the curry powder and sugar and a splash of water into a sauce.",
      "Spoon the sauce over the sliced bratwurst.",
      "Serve with the fries and a dusting of extra curry powder."
    ],
    use: [["bratwurst",3],["tomatopuree",100],["currypowder",2],["sugar",1],["frenchfries",450]] },

  // ---- Moroccan ----
  { id: "chicken-tagine", name: "Chicken Tagine with Apricots",
    effort: "involved", time: "90 min", calories: 780, tags: ["moroccan", "fancy"], mealPrep: true,
    steps: [
      "Heat the olive oil in a pot and brown the chicken pieces for 5-6 minutes; set aside.",
      "Soften the onion and garlic in the same pot for 4-5 minutes.",
      "Stir in the ras el hanout and harissa, return the chicken, add the apricots and enough water to almost cover.",
      "Cover and simmer for 45-50 minutes until the chicken is very tender.",
      "Cook the couscous according to the package instructions and serve the tagine over it."
    ],
    use: [["chicken",500],["driedapricots",80],["onion",2],["garlic",2],["raselhanout",2],["harissa",1],["couscous",250],["oliveoil",2]] },

  { id: "veggie-couscous", name: "Moroccan Vegetable Couscous",
    effort: "quick", time: "30 min", calories: 580, tags: ["moroccan", "vegetarian", "healthy", "cheap"], mealPrep: true,
    steps: [
      "Cook the couscous according to the package instructions.",
      "Heat the olive oil and soften the onion for 3-4 minutes.",
      "Add the courgette and pepper and cook for 5-6 minutes.",
      "Stir in the ras el hanout, chickpeas, and apricots, and warm through for 3-4 minutes.",
      "Fluff the couscous and serve the vegetables over it."
    ],
    use: [["couscous",300],["chickpeas",1],["courgette",2],["pepper",1],["onion",1],["raselhanout",2],["oliveoil",2],["driedapricots",40]] },

  // ---- British ----
  { id: "fish-and-chips", name: "Fish and Chips",
    effort: "moderate", time: "40 min", calories: 790, tags: ["british", "unhealthy"], mealPrep: false,
    steps: [
      "Bake the fries according to the package instructions.",
      "Make a simple batter with the flour and a splash of cold water; coat the cod fillets.",
      "Shallow-fry the cod in the sunflower oil for 3-4 minutes per side until golden and cooked through.",
      "Boil the peas for 3-4 minutes.",
      "Serve the fish with the fries, peas, and a wedge of lemon."
    ],
    use: [["codfillet",450],["wheatflour",60],["sunfloweroil",60],["frenchfries",500],["peas",200],["lemon",1]] },

  { id: "shepherds-pie", name: "Shepherd's Pie",
    effort: "moderate", time: "60 min", calories: 700, tags: ["british", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 200°C.",
      "Brown the lamb mince in a pan, breaking it up, about 6-8 minutes; add the onion and garlic and cook for 4 minutes.",
      "Stir in the beef stock and peas, and simmer for 10 minutes; transfer to a baking dish.",
      "Boil the potatoes until tender, about 15-18 minutes; drain and mash with the butter and milk.",
      "Spread the mash over the lamb, and bake for 20-25 minutes until golden on top."
    ],
    use: [["lambmince",450],["potatoes",700],["onion",1],["garlic",2],["peas",150],["beefstockliquid",200],["butter",30],["milk",80]] },

  // ---- Greek ----
  { id: "greek-moussaka", name: "Moussaka",
    effort: "involved", time: "100 min", calories: 600, tags: ["greek", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Slice the courgette and grill or pan-fry until lightly browned, a few minutes per side; set aside.",
      "Brown the ground beef with the onion and garlic, about 8 minutes, then stir in the canned tomatoes and simmer for 10 minutes.",
      "Layer the beef sauce and courgette in a baking dish. Whisk the eggs with the cooking cream and parmesan, and pour over the top.",
      "Bake for 30-35 minutes until set and golden."
    ],
    use: [["beef",400],["courgette",2],["onion",1],["garlic",2],["tomatoes",1],["cookingcream",150],["eggs",2],["parmesan",40],["oliveoil",3]] },

  { id: "greek-souvlaki", name: "Chicken Souvlaki with Pita",
    effort: "quick", time: "30 min", calories: 520, tags: ["greek", "healthy"], mealPrep: false,
    steps: [
      "Cut the chicken into cubes and toss with the garlic, oregano, olive oil, and a squeeze of lemon; skewer if you like.",
      "Pan-fry or grill the chicken for 8-10 minutes, turning, until cooked through.",
      "Warm the pita bread.",
      "Mix the yogurt with a little lemon juice for a quick sauce.",
      "Fill the pita with the chicken, sliced cucumber and tomato, and the yogurt sauce."
    ],
    use: [["chicken",450],["lemon",1],["oregano",1],["garlic",2],["oliveoil",2],["pita",3],["plainyogurt",100],["cucumber",1],["freshtomato",2]] },

  { id: "greek-salad-chicken", name: "Greek Salad with Grilled Chicken",
    effort: "quick", time: "20 min", calories: 645, tags: ["greek", "healthy"], mealPrep: false,
    steps: [
      "Season the chicken and pan-fry or grill until cooked through, about 8-10 minutes; slice.",
      "Dice the cucumber and tomatoes.",
      "Toss the cucumber, tomatoes, and olives with the olive oil and oregano.",
      "Crumble over the feta.",
      "Top the salad with the sliced chicken and serve with warmed pita."
    ],
    use: [["chicken",350],["feta",150],["olives",60],["cucumber",1],["freshtomato",3],["oliveoil",2],["oregano",1],["pita",3]] },

  { id: "spanakopita", name: "Spanakopita (Spinach & Feta Pie)",
    effort: "involved", time: "75 min", calories: 460, tags: ["greek", "vegetarian"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Wilt the spinach in a dry pan, then let it cool and squeeze out excess liquid; mix with the crumbled feta, beaten eggs, and diced onion.",
      "Layer the puff pastry sheets in a baking dish, brushing lightly with oil between layers.",
      "Spread the spinach mixture over the pastry and fold over or top with remaining pastry, sealing the edges.",
      "Brush with oil and bake for 30-35 minutes until golden and crisp; scatter with dried thyme before serving."
    ],
    use: [["spinach",450],["feta",200],["puffpastry",5],["eggs",3],["onion",1],["oliveoil",2],["driedthyme",1]] },

  // ---- Spanish ----
  { id: "seafood-paella", name: "Seafood Paella",
    effort: "involved", time: "80 min", calories: 790, tags: ["spanish", "fancy"], mealPrep: false,
    steps: [
      "Heat the olive oil in a wide, shallow pan and brown the chorizo for 2-3 minutes; set aside.",
      "Soften the onion, garlic, and pepper in the same pan for 4-5 minutes.",
      "Add the rice, canned tomatoes, saffron, and chicken stock; bring to the boil, then simmer without stirring for about 15 minutes.",
      "Nestle the mussels and prawns into the rice for the final 5-6 minutes, until the mussels open and the prawns are pink.",
      "Return the chorizo, discard any unopened mussels, and serve straight from the pan."
    ],
    use: [["rice",300],["mussels",400],["prawns",200],["chorizo",150],["saffron",4],["pepper",1],["onion",1],["garlic",2],["tomatoes",1],["chickenstockliquid",500]] },

  { id: "spanish-tortilla", name: "Spanish Tortilla (Potato Omelette)",
    effort: "moderate", time: "40 min", calories: 540, tags: ["spanish", "vegetarian", "cheap", "lunchbox"], mealPrep: true,
    steps: [
      "Thinly slice the potatoes and onion.",
      "Heat the olive oil in a non-stick pan and gently cook the potatoes and onion, covered, for 15-18 minutes, until tender but not browned, stirring occasionally.",
      "Whisk the eggs with pepper, then stir in the potato mixture.",
      "Pour back into the pan and cook over low heat for 8-10 minutes until mostly set.",
      "Flip (using a plate) and cook for another 3-4 minutes on the other side; serve warm or at room temperature."
    ],
    use: [["potatoes",600],["eggs",8],["onion",1],["oliveoil",4]] },

  { id: "chorizo-bean-stew", name: "Chorizo & White Bean Stew",
    effort: "moderate", time: "40 min", calories: 610, tags: ["spanish", "cheap"], mealPrep: true,
    steps: [
      "Slice the chorizo and brown in a pot for 3-4 minutes.",
      "Add the onion and garlic and cook for 4-5 minutes.",
      "Stir in the canned tomatoes, white beans, and smoked paprika, and simmer for 20 minutes.",
      "Season with pepper.",
      "Serve with slices of warmed baguette."
    ],
    use: [["chorizo",250],["whitebeans",2],["onion",1],["garlic",2],["tomatoes",1],["smokedpaprika",1],["parbakedbaguette",2]] },

  { id: "gazpacho-with-bread", name: "Gazpacho with Crusty Bread",
    effort: "quick", time: "20 min", calories: 560, tags: ["spanish", "healthy", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Roughly chop the tomatoes, cucumber, pepper, onion, and garlic.",
      "Blend everything with the olive oil until smooth (add a splash of water if too thick).",
      "Season with pepper and chill for at least 30 minutes if time allows.",
      "Crumble the feta over each bowl.",
      "Serve cold with slices of the baguette."
    ],
    use: [["tomatoes",3],["cucumber",1],["pepper",1],["onion",1],["garlic",2],["oliveoil",3],["parbakedbaguette",3],["feta",100]] },

  // ---- French ----
  { id: "coq-au-vin", name: "Coq au Vin",
    effort: "involved", time: "90 min", calories: 720, tags: ["french", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken pieces in a pot for 5-6 minutes; set aside.",
      "Fry the bacon lardons until crisp, then soften the onion and garlic in the same fat for 4-5 minutes.",
      "Stir in the flour, then add the red wine and return the chicken; bring to a simmer.",
      "Add the mushrooms, cover, and simmer for 35-40 minutes until the chicken is very tender.",
      "Stir through the thyme leaves and season with pepper before serving."
    ],
    use: [["chicken",600],["redwine",300],["baconlardons",100],["mushroommix",200],["onion",2],["garlic",2],["wheatflour",2],["freshthyme",3]] },

  { id: "ratatouille", name: "Ratatouille with Crusty Bread",
    effort: "moderate", time: "50 min", calories: 510, tags: ["french", "vegetarian", "healthy"], mealPrep: true,
    steps: [
      "Dice the courgette, pepper, and onion.",
      "Heat the olive oil in a pot and soften the onion and garlic for 4-5 minutes.",
      "Add the courgette and pepper and cook for 5-6 minutes.",
      "Stir in the canned tomatoes and Italian herbs, and simmer for 20-25 minutes until soft and thickened.",
      "Season with pepper and serve with slices of warmed baguette."
    ],
    use: [["courgette",2],["pepper",2],["onion",1],["garlic",2],["tomatoes",2],["oliveoil",3],["parbakedbaguette",3],["italianherbs",1]] },

  { id: "quiche-lorraine", name: "Quiche Lorraine",
    effort: "moderate", time: "70 min", calories: 800, tags: ["french", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C. Line a tart tin with the puff pastry sheets, overlapping to cover the base and sides.",
      "Fry the bacon lardons and diced onion until the bacon is crisp, about 5 minutes; scatter over the pastry base.",
      "Whisk the eggs with the cooking cream and season with pepper.",
      "Scatter over the gruyère, then pour in the egg mixture.",
      "Bake for 30-35 minutes until set and golden."
    ],
    use: [["puffpastry",5],["eggs",5],["baconlardons",150],["cookingcream",200],["gruyere",100],["onion",1]] },

  { id: "croque-monsieur", name: "Croque Monsieur",
    effort: "quick", time: "20 min", calories: 710, tags: ["french", "unhealthy"], mealPrep: false,
    steps: [
      "Make a quick white sauce: melt the butter, whisk in the flour, cook 1 minute, then gradually whisk in the milk until thickened.",
      "Stir most of the gruyère into the sauce until melted.",
      "Layer ham and a little cheese sauce between two slices of bread; repeat for each sandwich.",
      "Spread the remaining sauce over the top and sprinkle with the rest of the cheese.",
      "Grill or bake at 200°C for 8-10 minutes until golden and bubbling."
    ],
    use: [["bread",9],["ham",200],["gruyere",150],["butter",40],["wheatflour",2],["milk",200]] },

  // ---- Mediterranean / Middle Eastern ----
  { id: "shakshuka", name: "Shakshuka (Eggs in Tomato Sauce)",
    effort: "quick", time: "25 min", calories: 610, tags: ["mediterranean", "vegetarian", "healthy"], mealPrep: false,
    steps: [
      "Heat a little oil in a pan and soften the onion, pepper, and garlic for 5 minutes.",
      "Add the canned tomatoes, smoked paprika, and cumin, and simmer for 10 minutes until thickened.",
      "Make wells in the sauce and crack in the eggs.",
      "Cover and cook for 6-8 minutes until the eggs are set to your liking.",
      "Crumble over the feta and serve with slices of warmed baguette."
    ],
    use: [["eggs",6],["tomatoes",2],["onion",1],["pepper",1],["garlic",2],["smokedpaprika",1],["groundcumin",1],["feta",80],["parbakedbaguette",3]] },

  { id: "falafel-wrap", name: "Falafel Wrap with Tahini", effort: "moderate", time: "40 min",
    calories: 680, tags: ["mediterranean", "vegetarian", "healthy"], mealPrep: false,
    steps: [
      "Roughly blend the chickpeas, garlic, cilantro, cumin, and flour into a coarse paste; shape into small balls or patties.",
      "Shallow-fry in the sunflower oil for 2-3 minutes per side until golden and crisp.",
      "Warm the tortillas.",
      "Mix the tahini with a splash of water and lemon juice for a quick sauce.",
      "Fill the tortillas with falafel, shredded lettuce, cucumber, and the tahini sauce."
    ],
    use: [["chickpeas",2],["garlic",3],["freshcilantro",15],["groundcumin",1],["wheatflour",2],["sunfloweroil",60],["tortillas",6],["tahini",3],["cucumber",1],["iceberglettuce",60]] },

  { id: "lamb-koftas", name: "Lamb Koftas with Tahini Sauce",
    effort: "moderate", time: "35 min", calories: 630, tags: ["mediterranean", "fancy"], mealPrep: false,
    steps: [
      "Mix the lamb mince with the garlic, cumin, smoked paprika, and half the parsley; shape into small sausage-shaped koftas.",
      "Pan-fry or grill for 8-10 minutes, turning, until browned and cooked through.",
      "Mix the tahini with a squeeze of lemon juice and a splash of water into a sauce.",
      "Warm the pita bread.",
      "Serve the koftas in the pita with the tahini sauce and remaining parsley."
    ],
    use: [["lambmince",450],["garlic",3],["groundcumin",1],["smokedpaprika",1],["freshparsley",15],["tahini",2],["lemon",1],["pita",3]] },

  { id: "hummus-bowl-chicken", name: "Hummus Bowl with Grilled Chicken",
    effort: "quick", time: "25 min", calories: 760, tags: ["mediterranean", "healthy"], mealPrep: false,
    steps: [
      "Blend the chickpeas, tahini, garlic, lemon juice, and a splash of olive oil into a smooth hummus.",
      "Season the chicken and pan-fry or grill for 8-10 minutes until cooked through; slice.",
      "Warm the pita bread.",
      "Halve the cherry tomatoes.",
      "Spread the hummus in bowls, top with the sliced chicken and cherry tomatoes, and serve with the warmed pita."
    ],
    use: [["chickpeas",2],["tahini",2],["lemon",1],["garlic",2],["oliveoil",3],["chicken",350],["cherrytomatoes",150],["pita",3]] },

  { id: "lamb-kebabs-rice", name: "Lamb Kebabs with Spiced Rice",
    effort: "moderate", time: "40 min", calories: 740, tags: ["mediterranean", "fancy"], mealPrep: true,
    steps: [
      "Mix the lamb mince with the garlic, cumin, and coriander; shape into small kebabs or patties.",
      "Pan-fry or grill for 8-10 minutes, turning, until browned and cooked through.",
      "Meanwhile, cook the rice with the diced onion according to the package instructions.",
      "Mix the yogurt with the chopped mint.",
      "Serve the kebabs over the rice with the minted yogurt."
    ],
    use: [["lambmince",450],["groundcumin",1],["groundcoriander",1],["garlic",2],["onion",1],["rice",250],["plainyogurt",100],["freshmint",10]] },

  // ---- Vegetarian / vegan ----
  { id: "lentil-soup", name: "Hearty Red Lentil Soup",
    effort: "quick", time: "35 min", calories: 600, tags: ["vegetarian", "healthy", "cheap", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Rinse the red lentils. Heat a little oil and soften the onion and garlic for 3-4 minutes.",
      "Stir in the cumin, then add the lentils, canned tomatoes, crumbled stock cube, and enough water to cover generously.",
      "Simmer for 20-25 minutes, stirring occasionally, until the lentils have broken down.",
      "Blend smooth if you like a creamy soup, or leave chunky.",
      "Season with pepper and serve with slices of warmed baguette."
    ],
    use: [["redlentils",300],["onion",1],["garlic",2],["groundcumin",1],["tomatoes",1],["veganstockcube",1],["parbakedbaguette",2]] },

  { id: "veggie-chili", name: "Vegetarian Chili",
    effort: "moderate", time: "40 min", calories: 720, tags: ["vegetarian", "healthy", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion, pepper, and garlic for 5 minutes.",
      "Add the plant-based mince and cook for 3-4 minutes, breaking it up.",
      "Stir in the taco seasoning, canned tomatoes, black beans, and white beans; simmer for 20-25 minutes.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Serve the chili over the rice."
    ],
    use: [["blackbeans",2],["whitebeans",1],["tomatoes",2],["onion",1],["pepper",1],["garlic",2],["tacoseasoning",1],["veganmince",175],["rice",250]] },

  { id: "buddha-bowl", name: "Quinoa Buddha Bowl",
    effort: "quick", time: "25 min", calories: 560, tags: ["vegetarian", "healthy", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Cook the quinoa according to the package instructions and let it cool slightly.",
      "Drain and rinse the chickpeas.",
      "Halve the cherry tomatoes and dice the cucumber.",
      "Mix the tahini with a squeeze of lemon juice and a splash of water for a dressing.",
      "Divide the quinoa, chickpeas, spinach, tomatoes, cucumber, and sliced avocado between bowls, and drizzle with the dressing."
    ],
    use: [["quinoa",225],["chickpeas",1],["avocado",1],["cherrytomatoes",150],["cucumber",1],["spinach",100],["tahini",2],["lemon",1]] },

  { id: "veggie-jalfrezi", name: "Vegetable Jalfrezi",
    effort: "quick", time: "30 min", calories: 480, tags: ["indian", "vegetarian", "healthy", "cheap"], mealPrep: true,
    steps: [
      "Cut the cauliflower into small florets.",
      "Heat a little oil and soften the onion, garlic, and pepper for 4-5 minutes.",
      "Stir in the curry powder and turmeric, add the cauliflower and canned tomatoes, and simmer for 12-15 minutes until tender.",
      "Stir in the chickpeas and warm through.",
      "Cook the rice and serve the curry over it."
    ],
    use: [["cauliflower",300],["pepper",2],["onion",1],["garlic",2],["chickpeas",1],["currypowder",1],["freshturmeric",10],["tomatoes",1],["rice",250]] },

  // ---- Caribbean / African / Surinamese ----
  { id: "jerk-chicken-rice-peas", name: "Jerk Chicken with Rice & Peas",
    effort: "moderate", time: "50 min", calories: 900, tags: ["caribbean", "fancy"], mealPrep: true,
    steps: [
      "Season the chicken with the allspice, chili flakes, and garlic, and a squeeze of lime; pan-fry or grill for 10-12 minutes until cooked through.",
      "Meanwhile, cook the rice with the coconut milk in place of some of the cooking water, according to the package instructions.",
      "Stir the white beans through the rice for the last few minutes of cooking.",
      "Slice the chicken.",
      "Serve the chicken over the coconut rice and beans."
    ],
    use: [["chicken",400],["allspice",2],["chiliflakes",1],["garlic",3],["lime",1],["coconutmilk",1],["whitebeans",1],["rice",250]] },

  { id: "jollof-rice", name: "Jollof Rice with Chicken",
    effort: "moderate", time: "50 min", calories: 750, tags: ["african", "cheap"], mealPrep: true,
    steps: [
      "Heat the sunflower oil in a pot and soften the onion, garlic, and pepper for 4-5 minutes.",
      "Stir in the tomato puree and canned tomatoes and cook for 5 minutes.",
      "Add the rice and enough water to cook it according to the package instructions; stir well.",
      "Nestle the chicken pieces into the rice, cover, and simmer for 20-25 minutes until the rice is tender and the chicken cooked through.",
      "Fluff with a fork before serving."
    ],
    use: [["rice",300],["chicken",400],["tomatoes",2],["onion",2],["pepper",1],["garlic",2],["tomatopuree",60],["sunfloweroil",30]] },

  { id: "roti-kip", name: "Surinamese Chicken Roti",
    effort: "involved", time: "90 min", calories: 860, tags: ["surinamese", "fancy"], mealPrep: true,
    steps: [
      "Season the chicken with the cumin, turmeric, garlic, and allspice, and pan-fry or simmer in a little water until cooked through and tender, about 20-25 minutes; shred or cube.",
      "Boil the potatoes until just tender, about 12 minutes; add to the chicken.",
      "Make a simple flatbread dough with the wheat flour, a pinch of salt, and enough water to form a soft dough; rest for 10 minutes, then roll thin and dry-fry in the sunflower oil for 1-2 minutes per side until puffed and golden.",
      "Warm the chicken and potato filling through.",
      "Serve the roti alongside the chicken and potato filling, or wrapped around it."
    ],
    use: [["chicken",500],["wheatflour",200],["potatoes",300],["groundcumin",1],["freshturmeric",15],["garlic",3],["onion",1],["allspice",2],["sunfloweroil",60]] },
];
