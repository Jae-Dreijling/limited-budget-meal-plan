// ---------- Ingredients ----------
// What recipes use: a name and the unit recipes measure it in. Nutrition
// (ING_NUTRITION), seasons (SEASON) and keeping (LONG_KEEPING) are per
// ingredient too. Prices and pack sizes are not: they belong to the
// products below. Quantities needed across the whole plan are summed per
// ingredient in this unit, then covered with whole packs of its products.
// Needing 600 g of pasta means buying two 500 g bags, not 1.2 of one.
const ING = {
  pasta:               { name: "pasta",                             unit: "g" },
  rice:                { name: "rice",                              unit: "g" },
  garlic:              { name: "garlic",                            unit: "clove" },
  butter:              { name: "butter",                            unit: "g" },
  spinach:             { name: "fresh spinach",                     unit: "g" },
  parmesan:            { name: "grated parmesan",                   unit: "g" },
  chicken:             { name: "chicken thighs",                    unit: "g" },
  soy:                 { name: "soy sauce",                         unit: "ml" },
  broccoli:            { name: "broccoli",                          unit: "g" },
  tortillas:           { name: "tortilla wraps",                    unit: "wrap" },
  blackbeans:          { name: "black beans",                       unit: "can" },
  cheese:              { name: "grated cheese",                     unit: "g" },
  onion:               { name: "onions",                            unit: "onion" },
  lime:                { name: "limes",                             unit: "lime" },
  salsa:               { name: "salsa",                             unit: "g" },
  eggs:                { name: "eggs",                              unit: "egg" },
  frozenveg:           { name: "frozen mixed vegetables",           unit: "g" },
  potatoes:            { name: "potatoes",                          unit: "g" },
  oliveoil:            { name: "olive oil",                         unit: "tbsp" },
  tomatoes:            { name: "canned tomatoes",                   unit: "can" },
  chickpeas:           { name: "chickpeas",                         unit: "can" },
  coconutmilk:         { name: "coconut milk",                      unit: "can" },
  beef:                { name: "ground beef",                       unit: "g" },
  bread:               { name: "bread loaf",                        unit: "slice" },
  pepper:              { name: "bell peppers",                      unit: "pepper" },

  bamiveg:             { name: "bami vegetable mix",                unit: "g" },
  wokoil:              { name: "wok oil",                           unit: "tbsp" },
  vegchicken:          { name: "vegetarian chicken pieces",         unit: "g" },
  bamikruiden:         { name: "bami spice mix",                    unit: "g" },
  woknoodles:          { name: "wok noodles",                       unit: "g" },
  peanutsauce:         { name: "spicy peanut sauce",                unit: "g" },
  cassavecrackers:     { name: "cassava crackers",                  unit: "g" },

  soepgroente:         { name: "soup vegetable mix",                unit: "g" },
  tomatopuree:         { name: "tomato puree",                      unit: "g" },
  chickenstock:        { name: "chicken stock cube",                unit: "cube" },
  passata:             { name: "tomato passata with basil",         unit: "g" },
  beefmeatballs:       { name: "beef soup meatballs",               unit: "g" },
  vermicelli:          { name: "vermicelli",                        unit: "g" },

  wholewheatflour:     { name: "wholewheat flour",                  unit: "g" },
  almondflour:         { name: "almond flour",                      unit: "g" },
  quark:               { name: "low-fat quark",                     unit: "g" },
  leek:                { name: "leek",                              unit: "leek" },
  courgette:           { name: "courgette",                         unit: "courgette" },
  italianherbs:        { name: "dried Italian herbs",               unit: "tbsp" },
  smokedpaprika:       { name: "smoked paprika powder",             unit: "tsp" },
  goatcheese:          { name: "goat cheese",                       unit: "g" },
  cherrytomatoes:      { name: "cherry tomatoes",                   unit: "g" },

  sunfloweroil:        { name: "sunflower oil",                     unit: "ml" },
  ginger:              { name: "fresh ginger",                      unit: "g" },
  shallot:             { name: "shallots",                          unit: "shallot" },
  lemongrass:          { name: "lemongrass",                        unit: "stalk" },
  allspice:            { name: "allspice berries",                  unit: "g" },
  celery:              { name: "celery",                            unit: "g" },
  mihoen:              { name: "rice vermicelli (mihoen)",          unit: "g" },
  adjumapepper:        { name: "adjuma pepper",                     unit: "pepper" },
  ketjapmanis:         { name: "sweet soy sauce (ketjap manis)",    unit: "ml" },
  ketjapasin:          { name: "salty soy sauce (ketjap asin)",     unit: "ml" },
  minifries:           { name: "mini fries",                        unit: "g" },
  friedonions:         { name: "fried onions",                      unit: "g" },

  freshturmeric:       { name: "fresh turmeric",                    unit: "g" },
  groundcoriander:     { name: "ground coriander",                  unit: "tbsp" },
  groundcumin:         { name: "ground cumin",                      unit: "tbsp" },
  groundcardamom:      { name: "ground cardamom",                   unit: "tsp" },
  chiliflakes:         { name: "chili flakes",                      unit: "tsp" },
  eggnoodles:          { name: "egg noodles",                       unit: "g" },
  boksoy:              { name: "bok choy",                          unit: "head" },
  freshcilantro:       { name: "fresh cilantro",                    unit: "g" },
  fishsauce:           { name: "fish sauce",                        unit: "tbsp" },
  sugar:               { name: "sugar",                             unit: "tbsp" },

  edamame:             { name: "frozen shelled edamame",            unit: "g" },
  pointedcabbage:      { name: "pointed cabbage",                   unit: "g" },
  ricenoodles:         { name: "rice noodles",                      unit: "g" },
  sesameoil:           { name: "sesame oil",                        unit: "tbsp" },
  tofu:                { name: "tofu",                              unit: "g" },
  fivespice:           { name: "five spice seasoning",              unit: "tbsp" },

  veganmince:          { name: "plant-based mince",                 unit: "g" },
  pastaveg:            { name: "diced mixed vegetables",            unit: "g" },
  freshbasil:          { name: "fresh basil",                       unit: "g" },
  wholewheatmacaroni:  { name: "wholewheat macaroni",               unit: "g" },
  creamcheesespread:   { name: "plain cream cheese spread",         unit: "g" },
  mozzarella:          { name: "mozzarella",                        unit: "g" },

  parbakedbaguette:    { name: "par-baked baguette",                unit: "baguette" },
  wheatflour:          { name: "wheat flour",                       unit: "tbsp" },
  beefstockcube:       { name: "beef stock cube",                   unit: "cube" },
  cognac:              { name: "cognac",                            unit: "tbsp" },
  freshthyme:          { name: "fresh thyme",                       unit: "sprig" },
  gruyere:             { name: "gruyère cheese",                    unit: "g" },

  frenchfries:         { name: "fresh-cut fries",                   unit: "g" },
  shoarmastrips:       { name: "shoarma strips",                    unit: "g" },
  goudacheese:         { name: "grated aged gouda",                 unit: "g" },
  cucumber:            { name: "cucumber",                          unit: "cucumber" },
  freshtomato:         { name: "tomatoes",                          unit: "tomato" },
  iceberglettuce:      { name: "shredded iceberg lettuce",          unit: "g" },
  garlicsauce:         { name: "garlic sauce",                      unit: "ml" },

  lemon:               { name: "lemon",                             unit: "lemon" },
  tahini:              { name: "tahini",                            unit: "tbsp" },
  pistachiopaste:      { name: "pistachio paste",                   unit: "tbsp" },
  puffpastry:          { name: "frozen puff pastry sheets",         unit: "sheet" },
  pistachios:          { name: "pistachios",                        unit: "g" },
  balsamicglaze:       { name: "balsamic glaze",                    unit: "tbsp" },

  quinoa:              { name: "quinoa",                            unit: "g" },
  hazelnuts:           { name: "hazelnuts",                         unit: "g" },
  salmon:              { name: "fresh salmon fillet",               unit: "g" },
  freshparsley:        { name: "fresh parsley",                     unit: "g" },
  rucola:              { name: "rucola",                            unit: "g" },

  wholewheatpenne:     { name: "wholewheat penne",                  unit: "g" },
  greenbeans:          { name: "frozen green beans",                unit: "g" },
  peas:                { name: "frozen peas",                       unit: "g" },
  whitebeans:          { name: "white beans",                       unit: "can" },

  beeftartare:         { name: "beef tartare (mince)",              unit: "g" },
  cottagecheese:       { name: "cottage cheese",                    unit: "g" },
  driedthyme:          { name: "dried thyme",                       unit: "g" },

  penne:               { name: "penne",                             unit: "g" },
  pesto:               { name: "green pesto",                       unit: "g" },

  spaghetti:           { name: "spaghetti",                         unit: "g" },
  mushroommix:         { name: "mixed mushrooms for pasta/risotto", unit: "g" },
  chestnutmushrooms:   { name: "chestnut mushrooms",                unit: "g" },
  plantcookingcream:   { name: "plant-based cooking cream (rice)",  unit: "ml" },
  veganstockcube:      { name: "vegan stock cube",                  unit: "cube" },
  nutritionalyeast:    { name: "nutritional yeast flakes",          unit: "tbsp" },

  beefstockliquid:     { name: "liquid beef stock",                 unit: "ml" },
  chickenstockliquid:  { name: "liquid chicken stock",              unit: "ml" },

  // ---- Indian ----
  paneer:              { name: "paneer",                            unit: "g" },
  garammasala:         { name: "garam masala",                      unit: "tsp" },
  currypowder:         { name: "curry powder",                      unit: "tbsp" },
  naan:                { name: "naan bread",                        unit: "piece" },
  redlentils:          { name: "red lentils",                       unit: "g" },
  plainyogurt:         { name: "plain yogurt",                      unit: "g" },
  cookingcream:        { name: "cooking cream",                     unit: "ml" },
  cauliflower:         { name: "cauliflower",                       unit: "g" },

  // ---- Thai / Vietnamese ----
  thairedcurrypaste:   { name: "Thai red curry paste",              unit: "tbsp" },
  thaigreencurrypaste: { name: "Thai green curry paste",            unit: "tbsp" },
  peanuts:             { name: "roasted peanuts",                   unit: "g" },
  tamarindpaste:       { name: "tamarind paste",                    unit: "tbsp" },
  beansprouts:         { name: "bean sprouts",                      unit: "g" },
  staranise:           { name: "star anise",                        unit: "piece" },
  cinnamonstick:       { name: "cinnamon stick",                    unit: "stick" },
  freshmint:           { name: "fresh mint",                        unit: "g" },
  ricepaper:           { name: "rice paper sheets",                 unit: "sheet" },
  pork:                { name: "pork shoulder/belly",               unit: "g" },
  hoisinsauce:         { name: "hoisin sauce",                      unit: "tbsp" },

  // ---- Chinese ----
  oystersauce:         { name: "oyster sauce",                      unit: "tbsp" },
  cornstarch:          { name: "cornstarch",                        unit: "tbsp" },
  cashews:             { name: "cashew nuts",                       unit: "g" },
  springonion:         { name: "spring onion",                      unit: "stalk" },
  dumplingwrappers:    { name: "dumpling wrappers",                 unit: "wrapper" },

  // ---- Japanese ----
  misopaste:           { name: "miso paste",                        unit: "tbsp" },
  mirin:               { name: "mirin",                             unit: "tbsp" },
  ricevinegar:         { name: "rice vinegar",                      unit: "tbsp" },
  panko:               { name: "panko breadcrumbs",                 unit: "g" },
  dashigranules:       { name: "dashi stock granules",              unit: "tsp" },
  teriyakisauce:       { name: "teriyaki sauce",                    unit: "tbsp" },
  nori:                { name: "nori seaweed sheets",               unit: "sheet" },

  // ---- Korean ----
  gochujang:           { name: "gochujang paste",                   unit: "tbsp" },
  gochugaru:           { name: "gochugaru (Korean chili flakes)",   unit: "tbsp" },
  sesameseeds:         { name: "sesame seeds",                      unit: "tbsp" },
  kimchi:              { name: "kimchi",                            unit: "g" },

  // ---- Indonesian ----
  tempeh:              { name: "tempeh",                            unit: "g" },
  sambaloelek:         { name: "sambal oelek",                      unit: "tsp" },

  // ---- Mexican ----
  tacoseasoning:       { name: "taco seasoning mix",                unit: "sachet" },
  enchiladasauce:      { name: "enchilada sauce",                   unit: "g" },
  jalapenos:           { name: "jalapeños",                         unit: "g" },
  sourcream:           { name: "sour cream",                        unit: "g" },
  avocado:             { name: "avocado",                           unit: "avocado" },
  refriedbeans:        { name: "refried beans",                     unit: "can" },

  // ---- American ----
  bbqsauce:            { name: "BBQ sauce",                         unit: "tbsp" },
  breadcrumbs:         { name: "breadcrumbs",                       unit: "g" },
  bacon:               { name: "bacon strips",                      unit: "g" },
  burgerbuns:          { name: "burger buns",                       unit: "bun" },

  // ---- Moroccan ----
  couscous:            { name: "couscous",                          unit: "g" },
  raselhanout:         { name: "ras el hanout spice mix",           unit: "tsp" },
  driedapricots:       { name: "dried apricots",                    unit: "g" },
  harissa:             { name: "harissa paste",                     unit: "tsp" },

  // ---- German ----
  bratwurst:           { name: "bratwurst sausages",                unit: "sausage" },
  sauerkraut:          { name: "sauerkraut",                        unit: "g" },

  // ---- British ----
  codfillet:           { name: "cod fillet",                        unit: "g" },
  lambmince:           { name: "lamb mince",                        unit: "g" },

  // ---- Greek ----
  feta:                { name: "feta cheese",                       unit: "g" },
  olives:              { name: "kalamata olives",                   unit: "g" },
  pita:                { name: "pita bread",                        unit: "piece" },
  oregano:             { name: "dried oregano",                     unit: "tsp" },

  // ---- Spanish ----
  chorizo:             { name: "chorizo sausage",                   unit: "g" },
  saffron:             { name: "saffron threads",                   unit: "pinch" },
  mussels:             { name: "mussels",                           unit: "g" },
  prawns:              { name: "peeled prawns",                     unit: "g" },

  // ---- French ----
  redwine:             { name: "red wine (cooking)",                unit: "ml" },
  baconlardons:        { name: "bacon lardons",                     unit: "g" },
  ham:                 { name: "cooked ham",                        unit: "g" },

  // ---- Pantry basics still missing ----
  milk:                { name: "milk",                              unit: "ml" },

  // ---- Added for ramen / five-spice beef ----
  corncob:             { name: "corn on the cob",                   unit: "cob" },
  driedramen:          { name: "dried ramen noodles",               unit: "g" },
  peanutoil:           { name: "peanut oil",                        unit: "tsp" },
  stewingbeef:         { name: "beef shank/stewing beef",           unit: "g" },
  darksoysauce:        { name: "dark soy sauce",                    unit: "tbsp" },
  rockcandysugar:      { name: "yellow rock candy sugar",           unit: "g" },

  // ---- Added for the "national home dishes" batch ----
  carrot:              { name: "carrots",                           unit: "g" },
  eggplant:            { name: "eggplant",                          unit: "eggplant" },
  sweetpotato:         { name: "sweet potato",                      unit: "g" },
  mustard:             { name: "mustard",                           unit: "tbsp" },
  worcestershiresauce: { name: "Worcestershire sauce",              unit: "tbsp" },
  capers:              { name: "capers",                            unit: "g" },
  peanutbutter:        { name: "peanut butter",                     unit: "tbsp" },
  kidneybeans:         { name: "kidney beans",                      unit: "can" },
  pumpkin:             { name: "pumpkin",                           unit: "g" },
  cornmeal:            { name: "cornmeal",                          unit: "g" },
  palmoil:             { name: "red palm oil",                      unit: "tbsp" },
  okra:                { name: "okra",                              unit: "g" },
  lambleg:             { name: "lamb leg joint",                    unit: "g" },
  attieke:             { name: "attiéké (cassava couscous)",        unit: "g" },
  beefsteak:           { name: "beef steak",                        unit: "steak" },
  veal:                { name: "veal schnitzel",                    unit: "g" },
  raisins:             { name: "raisins",                           unit: "g" },
  walnuts:             { name: "walnuts",                           unit: "g" },
  pigeonpeas:          { name: "pigeon peas",                       unit: "can" },
  driedlime:           { name: "dried black lime (loomi)",          unit: "piece" },
  baharat:             { name: "baharat spice mix",                 unit: "tsp" },
  milletflour:         { name: "millet/sorghum flour",              unit: "g" },
  sweetcorn:           { name: "sweetcorn kernels",                 unit: "can" },
  vineleaves:          { name: "vine leaves in brine",              unit: "g" },
  groundcinnamon:      { name: "ground cinnamon",                   unit: "tsp" },
  nigellaseeds:        { name: "nigella seeds",                     unit: "tsp" },
  driedanchovies:      { name: "dried anchovies (ikan teri)",       unit: "g" },
  turnip:              { name: "turnip",                            unit: "turnip" },
  chilipepper:         { name: "fresh chili pepper",                unit: "pepper" },
  darkbeer:            { name: "dark abbey beer",                   unit: "ml" },
  yeast:               { name: "instant dried yeast",               unit: "tsp" },

  // ---- Added for the Denmark-Finland batch ----
  favabeans:           { name: "fava (broad) beans",                unit: "g" },
  freshdill:           { name: "fresh dill",                        unit: "g" },
  cloves:              { name: "ground cloves",                     unit: "tsp" },
  plantain:            { name: "plantain",                          unit: "plantain" },
  tuna:                { name: "canned tuna",                       unit: "g" },
  chickpeaflour:       { name: "chickpea (gram) flour",             unit: "g" },
  berbere:             { name: "berbere spice mix",                 unit: "tsp" },
  cassava:             { name: "cassava root",                      unit: "g" },

  // ---- Added for the Gabon-Jordan batch ----
  pumpkinseeds:        { name: "pumpkin seeds",                     unit: "g" },

  // ---- Added for the Kazakhstan-Luxembourg batch ----
  bulgur:              { name: "bulgur wheat",                      unit: "g" },
  pinenuts:            { name: "pine nuts",                         unit: "g" },
  barleyflour:         { name: "barley flour",                      unit: "g" },

  // ---- Added for the Madagascar-Oman batch ----
  desiccatedcoconut:   { name: "desiccated coconut",                unit: "g" },
  rabbit:              { name: "rabbit (bone-in pieces)",           unit: "g" },
  kale:                { name: "curly kale (boerenkool)",           unit: "g" },
  rookworst:           { name: "smoked sausage (rookworst)",        unit: "sausage" },
  egusiseeds:          { name: "ground egusi (melon seeds)",        unit: "g" },

  // ---- Added for the Pakistan-Rwanda batch ----
  sumac:               { name: "ground sumac",                      unit: "tsp" },

  // ---- Added for the Saint Kitts-Tuvalu batch ----
  nutmeg:              { name: "ground nutmeg",                     unit: "tsp" },
  lingonberryjam:      { name: "lingonberry jam",                   unit: "g" },

  // ---- Added for the Uganda-Zimbabwe batch ----
  beetroot:            { name: "cooked beetroot",                   unit: "g" },
  fenugreek:           { name: "fenugreek seeds",                   unit: "tsp" },

  // Breakfast, lunch and snack basics (October 2026, AH listings).
  oats:                { name: "rolled oats",                       unit: "g" },
  banana:              { name: "bananas",                           unit: "banana" },
  apple:               { name: "apples",                            unit: "apple" },
  granola:             { name: "granola",                           unit: "g" },
  jam:                 { name: "strawberry jam",                    unit: "g" },
  honey:               { name: "honey",                             unit: "g" },
  hagelslag:           { name: "chocolate sprinkles (hagelslag)",   unit: "g" },
  frozenberries:       { name: "frozen mixed berries",              unit: "g" },
  cheeseslices:        { name: "sliced young gouda",                unit: "slice" },
  hummus:              { name: "hummus",                            unit: "g" },
  mayonnaise:          { name: "mayonnaise",                        unit: "tbsp" },
  ricecakes:           { name: "rice cakes",                        unit: "rice cake" },
  ontbijtkoek:         { name: "ontbijtkoek (Dutch spiced cake)",   unit: "slice" },

  // More breakfast, lunch and snack basics (October 2026, AH listings).
  muesli:              { name: "muesli",                            unit: "g" },
  oranges:             { name: "oranges",                           unit: "orange" },
  pears:               { name: "pears",                             unit: "pear" },
  kiwis:               { name: "kiwis",                             unit: "kiwi" },
  mandarins:           { name: "mandarins",                         unit: "mandarin" },
  grapes:              { name: "seedless grapes",                   unit: "g" },
  crispbread:          { name: "wholegrain crispbread",             unit: "crispbread" },
  darkchocolate:       { name: "dark chocolate (70%)",              unit: "g" },
  popcorn:             { name: "popcorn kernels",                   unit: "g" },
  splitpeas:           { name: "green split peas",                  unit: "g" },

  // Breakfasts, lunches and snacks from every country, batch 1: Benelux and
  // Western Europe (October 2026, AH listings).
  bakerolls:           { name: "white bake-off rolls",              unit: "roll" },
  kroketten:           { name: "beef croquettes (oven)",            unit: "croquette" },
  krentenbollen:       { name: "krentenbollen (currant buns)",      unit: "bun" },
  augurken:            { name: "sweet-sour gherkins",               unit: "g" },
  speculoospasta:      { name: "speculoos spread",                  unit: "g" },
  ricotta:             { name: "ricotta",                           unit: "g" },
  bakedbeans:          { name: "baked beans in tomato sauce",       unit: "can" },
  cheddar:             { name: "cheddar",                           unit: "g" },
  smokedsalmon:        { name: "smoked salmon",                     unit: "g" },

  // Spices and seasonings (Phase 9, 6e.3; AH listings, November 2026).
  salt:                { name: "salt",                              unit: "tsp" },
  blackpepper:         { name: "ground black pepper",               unit: "tsp" },
  paprika:             { name: "paprika powder (mild)",             unit: "tsp" },
  cayenne:             { name: "cayenne pepper",                    unit: "tsp" },
  groundturmeric:      { name: "ground turmeric",                   unit: "tsp" },
  groundginger:        { name: "ground ginger",                     unit: "tsp" },
  garlicpowder:        { name: "garlic powder",                     unit: "tsp" },
  cuminseeds:          { name: "cumin seeds",                       unit: "tsp" },
  mustardseeds:        { name: "mustard seeds",                     unit: "tsp" },
  fennelseeds:         { name: "fennel seeds",                      unit: "tsp" },
  caraway:             { name: "caraway seeds",                     unit: "tsp" },
  bayleaves:           { name: "bay leaves",                        unit: "leaf" },
  driedrosemary:       { name: "dried rosemary",                    unit: "tsp" },
};

// ---------- Products ----------
// What you can buy, for pricing only. Each product belongs to one ingredient
// and states its pack: `size` in that ingredient's unit, `label` as it's
// sold, `price` in euros (Albert Heijn unless `store` says otherwise),
// `checked` when the price was last checked (tools/price-age.js), and
// `estimate` (true or a note) when no real listing was found. An ingredient
// can have several products (a 400 g and a 700 g pack); a plan buys the
// cheapest mix that covers what it needs (buyFor in planning.js). The first
// product listed is the ingredient's usual pack: the pantry counts unopened
// packs in it. Products migrated from the old single-pack ING keep the
// ingredient's key as their id; new ones use key-size, e.g. chickenbreast-700g.
const PRODUCTS = [
  { id: "pasta",               ingredient: "pasta",               label: "500 g",                            size: 500,   price: 0.89,  checked: "2026-08-26" },
  { id: "rice",                ingredient: "rice",                label: "1 kg",                             size: 1000,  price: 1.99,  checked: "2026-08-26" },
  { id: "garlic",              ingredient: "garlic",              label: "3-bulb net (~30 cloves)",          size: 30,    price: 1.39,  checked: "2026-08-26" },
  { id: "butter",              ingredient: "butter",              label: "250 g",                            size: 250,   price: 2.99,  checked: "2026-08-26" },
  { id: "spinach",             ingredient: "spinach",             label: "300 g bag",                        size: 300,   price: 1.99,  checked: "2026-08-26" },
  { id: "parmesan",            ingredient: "parmesan",            label: "100 g",                            size: 100,   price: 2.69,  checked: "2026-08-26" },
  { id: "chicken",             ingredient: "chicken",             label: "~600 g pack",                      size: 600,   price: 5.99,  checked: "2026-08-26" },
  { id: "soy",                 ingredient: "soy",                 label: "250 ml",                           size: 250,   price: 1.89,  checked: "2026-08-26" },
  { id: "broccoli",            ingredient: "broccoli",            label: "~350 g head",                      size: 350,   price: 2.59,  checked: "2026-08-26" },
  { id: "tortillas",           ingredient: "tortillas",           label: "8-pack, 320 g",                    size: 8,     price: 0.99,  checked: "2026-08-26" },
  { id: "blackbeans",          ingredient: "blackbeans",          label: "400 g can",                        size: 1,     price: 0.79,  checked: "2026-08-26" },
  { id: "cheese",              ingredient: "cheese",              label: "200 g",                            size: 200,   price: 2.19,  checked: "2026-08-26" },
  { id: "onion",               ingredient: "onion",               label: "1 kg net (~6 onions)",             size: 6,     price: 1.29,  checked: "2026-08-26" },
  { id: "lime",                ingredient: "lime",                label: "2-pack",                           size: 2,     price: 0.99,  checked: "2026-08-16" },
  { id: "salsa",               ingredient: "salsa",               label: "300 g jar",                        size: 300,   price: 1.29,  checked: "2026-08-26" },
  { id: "eggs",                ingredient: "eggs",                label: "10-pack",                          size: 10,    price: 4.29,  checked: "2026-08-26" },
  { id: "frozenveg",           ingredient: "frozenveg",           label: "750 g bag",                        size: 750,   price: 1.89,  checked: "2026-08-26" },
  { id: "potatoes",            ingredient: "potatoes",            label: "2 kg bag",                         size: 2000,  price: 2.59,  checked: "2026-08-26" },
  { id: "oliveoil",            ingredient: "oliveoil",            label: "500 ml (~33 tbsp)",                size: 33,    price: 4.99,  checked: "2026-08-26" },
  { id: "tomatoes",            ingredient: "tomatoes",            label: "400 g can",                        size: 1,     price: 0.59,  checked: "2026-08-26" },
  { id: "chickpeas",           ingredient: "chickpeas",           label: "400 g can",                        size: 1,     price: 0.85,  checked: "2026-08-26" },
  { id: "coconutmilk",         ingredient: "coconutmilk",         label: "400 ml can",                       size: 1,     price: 1.89,  checked: "2026-08-26" },
  { id: "beef",                ingredient: "beef",                label: "500 g",                            size: 500,   price: 6.49,  checked: "2026-08-26" },
  { id: "bread",               ingredient: "bread",               label: "750 g loaf (~18 slices)",          size: 18,    price: 1.89,  checked: "2026-08-26" },
  { id: "pepper",              ingredient: "pepper",              label: "3-pack",                           size: 3,     price: 1.49,  checked: "2026-08-26" },

  { id: "bamiveg",             ingredient: "bamiveg",             label: "400 g bag",                        size: 400,   price: 1.79,  checked: "2026-08-26" },
  { id: "wokoil",              ingredient: "wokoil",              label: "500 ml (~33 tbsp)",                size: 33,    price: 2.15,  checked: "2026-08-26" },
  { id: "vegchicken",          ingredient: "vegchicken",          label: "180 g pack",                       size: 180,   price: 2.49,  checked: "2026-08-26" },
  { id: "bamikruiden",         ingredient: "bamikruiden",         label: "35 g sachet",                      size: 35,    price: 0.85,  checked: "2026-08-26" },
  { id: "woknoodles",          ingredient: "woknoodles",          label: "250 g",                            size: 250,   price: 1.49,  checked: "2026-08-26" },
  { id: "peanutsauce",         ingredient: "peanutsauce",         label: "500 g jar",                        size: 500,   price: 2.49,  checked: "2026-08-26" },
  { id: "cassavecrackers",     ingredient: "cassavecrackers",     label: "75 g bag",                         size: 75,    price: 1.29,  checked: "2026-08-26" },

  { id: "soepgroente",         ingredient: "soepgroente",         label: "400 g bag",                        size: 400,   price: 1.59,  checked: "2026-08-26" },
  { id: "tomatopuree",         ingredient: "tomatopuree",         label: "140 g tube",                       size: 140,   price: 0.89,  checked: "2026-08-26" },
  { id: "chickenstock",        ingredient: "chickenstock",        label: "8-cube box",                       size: 8,     price: 1.19,  checked: "2026-08-26" },
  { id: "passata",             ingredient: "passata",             label: "690 g bottle",                     size: 690,   price: 1.69,  checked: "2026-08-26" },
  { id: "beefmeatballs",       ingredient: "beefmeatballs",       label: "250 g",                            size: 250,   price: 2.29,  checked: "2026-08-26" },
  { id: "vermicelli",          ingredient: "vermicelli",          label: "250 g",                            size: 250,   price: 0.99,  checked: "2026-08-26" },

  { id: "wholewheatflour",     ingredient: "wholewheatflour",     label: "1 kg",                             size: 1000,  price: 1.49,  checked: "2026-08-26" },
  { id: "almondflour",         ingredient: "almondflour",         label: "200 g",                            size: 200,   price: 3.49,  checked: "2026-08-26" },
  { id: "quark",               ingredient: "quark",               label: "500 g tub",                        size: 500,   price: 1.39,  checked: "2026-08-26" },
  { id: "leek",                ingredient: "leek",                label: "per piece",                        size: 1,     price: 0.79,  checked: "2026-08-26" },
  { id: "courgette",           ingredient: "courgette",           label: "per piece",                        size: 1,     price: 0.79,  checked: "2026-08-26" },
  { id: "italianherbs",        ingredient: "italianherbs",        label: "12 g jar (~20 tbsp)",              size: 20,    price: 1.69,  checked: "2026-08-26" },
  { id: "smokedpaprika",       ingredient: "smokedpaprika",       label: "40 g jar (~25 tsp)",               size: 25,    price: 1.69,  checked: "2026-08-26" },
  { id: "goatcheese",          ingredient: "goatcheese",          label: "150 g roll",                       size: 150,   price: 3.29,  checked: "2026-08-26" },
  { id: "cherrytomatoes",      ingredient: "cherrytomatoes",      label: "250 g",                            size: 250,   price: 1.89,  checked: "2026-08-26" },

  { id: "sunfloweroil",        ingredient: "sunfloweroil",        label: "750 ml",                           size: 750,   price: 2.29,  checked: "2026-08-26" },
  { id: "ginger",              ingredient: "ginger",              label: "~100 g piece",                     size: 100,   price: 0.99,  checked: "2026-08-26" },
  { id: "shallot",             ingredient: "shallot",             label: "5-pack net",                       size: 5,     price: 0.99,  checked: "2026-08-26" },
  { id: "lemongrass",          ingredient: "lemongrass",          label: "3-stalk pack",                     size: 3,     price: 1.49,  checked: "2026-08-26" },
  { id: "allspice",            ingredient: "allspice",            label: "40 g jar",                         size: 40,    price: 1.79,  checked: "2026-08-26" },
  { id: "celery",              ingredient: "celery",              label: "300 g bunch",                      size: 300,   price: 1.19,  checked: "2026-08-26" },
  { id: "mihoen",              ingredient: "mihoen",              label: "250 g",                            size: 250,   price: 1.99,  checked: "2026-08-26" },
  { id: "adjumapepper",        ingredient: "adjumapepper",        label: "3-pack",                           size: 3,     price: 1.49,  checked: "2026-08-26" },
  { id: "ketjapmanis",         ingredient: "ketjapmanis",         label: "600 ml bottle",                    size: 600,   price: 2.49,  checked: "2026-08-26" },
  { id: "ketjapasin",          ingredient: "ketjapasin",          label: "600 ml bottle",                    size: 600,   price: 2.49,  checked: "2026-08-26" },
  { id: "minifries",           ingredient: "minifries",           label: "750 g bag (frozen)",               size: 750,   price: 2.29,  checked: "2026-08-26" },
  { id: "friedonions",         ingredient: "friedonions",         label: "100 g bag",                        size: 100,   price: 1.19,  checked: "2026-08-26" },

  { id: "freshturmeric",       ingredient: "freshturmeric",       label: "~100 g piece",                     size: 100,   price: 1.29,  checked: "2026-08-26" },
  { id: "groundcoriander",     ingredient: "groundcoriander",     label: "20 g jar (~3 tbsp)",               size: 3,     price: 1.69,  checked: "2026-08-26" },
  { id: "groundcumin",         ingredient: "groundcumin",         label: "20 g jar (~3 tbsp)",               size: 3,     price: 1.69,  checked: "2026-08-26" },
  { id: "groundcardamom",      ingredient: "groundcardamom",      label: "15 g jar (~8 tsp)",                size: 8,     price: 2.49,  checked: "2026-08-26" },
  { id: "chiliflakes",         ingredient: "chiliflakes",         label: "30 g jar (~15 tsp)",               size: 15,    price: 1.39,  checked: "2026-08-26" },
  { id: "eggnoodles",          ingredient: "eggnoodles",          label: "250 g",                            size: 250,   price: 1.69,  checked: "2026-08-26" },
  { id: "boksoy",              ingredient: "boksoy",              label: "2-pack",                           size: 2,     price: 1.79,  checked: "2026-08-26" },
  { id: "freshcilantro",       ingredient: "freshcilantro",       label: "15 g bunch",                       size: 15,    price: 0.99,  checked: "2026-08-26" },
  { id: "fishsauce",           ingredient: "fishsauce",           label: "500 ml (~33 tbsp)",                size: 33,    price: 2.99,  checked: "2026-08-26" },
  { id: "sugar",               ingredient: "sugar",               label: "1 kg (~66 tbsp)",                  size: 66,    price: 1.09,  checked: "2026-08-26" },

  { id: "edamame",             ingredient: "edamame",             label: "300 g bag",                        size: 300,   price: 2.19,  checked: "2026-08-26" },
  { id: "pointedcabbage",      ingredient: "pointedcabbage",      label: "~1 kg head",                       size: 1000,  price: 1.49,  checked: "2026-08-26" },
  { id: "ricenoodles",         ingredient: "ricenoodles",         label: "350 g",                            size: 350,   price: 2.29,  checked: "2026-08-26" },
  { id: "sesameoil",           ingredient: "sesameoil",           label: "300 ml (~20 tbsp)",                size: 20,    price: 2.79,  checked: "2026-08-26" },
  { id: "tofu",                ingredient: "tofu",                label: "400 g pack",                       size: 400,   price: 2.19,  checked: "2026-08-26" },
  { id: "fivespice",           ingredient: "fivespice",           label: "30 g jar (~6 tbsp)",               size: 6,     price: 1.69,  checked: "2026-08-26" },

  { id: "veganmince",          ingredient: "veganmince",          label: "175 g pack",                       size: 175,   price: 2.79,  checked: "2026-08-26" },
  { id: "pastaveg",            ingredient: "pastaveg",            label: "450 g bag",                        size: 450,   price: 1.99,  checked: "2026-08-26" },
  { id: "freshbasil",          ingredient: "freshbasil",          label: "15 g pot",                         size: 15,    price: 1.49,  checked: "2026-08-26" },
  { id: "wholewheatmacaroni",  ingredient: "wholewheatmacaroni",  label: "500 g",                            size: 500,   price: 1.39,  checked: "2026-08-26" },
  { id: "creamcheesespread",   ingredient: "creamcheesespread",   label: "200 g tub",                        size: 200,   price: 1.79,  checked: "2026-08-26" },
  { id: "mozzarella",          ingredient: "mozzarella",          label: "125 g ball",                       size: 125,   price: 1.19,  checked: "2026-08-26" },

  { id: "parbakedbaguette",    ingredient: "parbakedbaguette",    label: "per piece",                        size: 1,     price: 1.19,  checked: "2026-08-26" },
  { id: "wheatflour",          ingredient: "wheatflour",          label: "1 kg (~66 tbsp)",                  size: 66,    price: 0.99,  checked: "2026-08-26" },
  { id: "beefstockcube",       ingredient: "beefstockcube",       label: "8-cube box",                       size: 8,     price: 1.19,  checked: "2026-08-26" },
  { id: "cognac",              ingredient: "cognac",              label: "700 ml bottle (~47 tbsp)",         size: 47,    price: 17.99, checked: "2026-08-26" },
  { id: "freshthyme",          ingredient: "freshthyme",          label: "15 g pot",                         size: 15,    price: 1.49,  checked: "2026-08-26" },
  { id: "gruyere",             ingredient: "gruyere",             label: "150 g",                            size: 150,   price: 3.99,  checked: "2026-08-26" },

  { id: "frenchfries",         ingredient: "frenchfries",         label: "750 g bag (fresh)",                size: 750,   price: 2.49,  checked: "2026-08-26" },
  { id: "shoarmastrips",       ingredient: "shoarmastrips",       label: "400 g pack",                       size: 400,   price: 4.49,  checked: "2026-08-26" },
  { id: "goudacheese",         ingredient: "goudacheese",         label: "200 g",                            size: 200,   price: 2.29,  checked: "2026-08-26" },
  { id: "cucumber",            ingredient: "cucumber",            label: "per piece",                        size: 1,     price: 0.89,  checked: "2026-08-26" },
  { id: "freshtomato",         ingredient: "freshtomato",         label: "4-pack",                           size: 4,     price: 1.79,  checked: "2026-08-26" },
  { id: "iceberglettuce",      ingredient: "iceberglettuce",      label: "200 g bag",                        size: 200,   price: 1.39,  checked: "2026-08-26" },
  { id: "garlicsauce",         ingredient: "garlicsauce",         label: "200 ml bottle",                    size: 200,   price: 1.99,  checked: "2026-08-26" },

  { id: "lemon",               ingredient: "lemon",               label: "per piece",                        size: 1,     price: 0.59,  checked: "2026-08-26" },
  { id: "tahini",              ingredient: "tahini",              label: "454 g jar (~30 tbsp)",             size: 30,    price: 4.49,  checked: "2026-08-26" },
  { id: "pistachiopaste",      ingredient: "pistachiopaste",      label: "170 g jar (~15 tbsp)",             size: 15,    price: 5.99,  checked: "2026-08-26" },
  { id: "puffpastry",          ingredient: "puffpastry",          label: "6-sheet pack",                     size: 6,     price: 2.29,  checked: "2026-08-26" },
  { id: "pistachios",          ingredient: "pistachios",          label: "100 g bag",                        size: 100,   price: 2.99,  checked: "2026-08-26" },
  { id: "balsamicglaze",       ingredient: "balsamicglaze",       label: "250 ml bottle (~16 tbsp)",         size: 16,    price: 2.49,  checked: "2026-08-26" },

  { id: "quinoa",              ingredient: "quinoa",              label: "300 g bag",                        size: 300,   price: 3.29,  checked: "2026-08-26" },
  { id: "hazelnuts",           ingredient: "hazelnuts",           label: "100 g bag",                        size: 100,   price: 2.49,  checked: "2026-08-26" },
  { id: "salmon",              ingredient: "salmon",              label: "~250 g pack",                      size: 250,   price: 6.99,  checked: "2026-08-26" },
  { id: "freshparsley",        ingredient: "freshparsley",        label: "15 g bunch",                       size: 15,    price: 0.99,  checked: "2026-08-26" },
  { id: "rucola",              ingredient: "rucola",              label: "100 g bag",                        size: 100,   price: 1.79,  checked: "2026-08-26" },

  { id: "wholewheatpenne",     ingredient: "wholewheatpenne",     label: "500 g",                            size: 500,   price: 1.39,  checked: "2026-08-26" },
  { id: "greenbeans",          ingredient: "greenbeans",          label: "750 g bag",                        size: 750,   price: 1.79,  checked: "2026-08-26" },
  { id: "peas",                ingredient: "peas",                label: "750 g bag",                        size: 750,   price: 1.69,  checked: "2026-08-26" },
  { id: "whitebeans",          ingredient: "whitebeans",          label: "400 g can",                        size: 1,     price: 0.89,  checked: "2026-08-26" },

  { id: "beeftartare",         ingredient: "beeftartare",         label: "300 g pack",                       size: 300,   price: 4.99,  checked: "2026-08-26" },
  { id: "cottagecheese",       ingredient: "cottagecheese",       label: "250 g tub",                        size: 250,   price: 1.99,  checked: "2026-08-26" },
  { id: "driedthyme",          ingredient: "driedthyme",          label: "15 g jar",                         size: 15,    price: 1.39,  checked: "2026-08-26" },

  { id: "penne",               ingredient: "penne",               label: "500 g",                            size: 500,   price: 1.09,  checked: "2026-08-26" },
  { id: "pesto",               ingredient: "pesto",               label: "190 g jar",                        size: 190,   price: 1.99,  checked: "2026-08-26" },

  { id: "spaghetti",           ingredient: "spaghetti",           label: "500 g",                            size: 500,   price: 1.09,  checked: "2026-08-26" },
  { id: "mushroommix",         ingredient: "mushroommix",         label: "200 g pack",                       size: 200,   price: 2.49,  checked: "2026-08-26" },
  { id: "chestnutmushrooms",   ingredient: "chestnutmushrooms",   label: "400 g",                            size: 400,   price: 1.99,  checked: "2026-08-26" },
  { id: "plantcookingcream",   ingredient: "plantcookingcream",   label: "250 ml",                           size: 250,   price: 1.69,  checked: "2026-08-26" },
  { id: "veganstockcube",      ingredient: "veganstockcube",      label: "8-cube box",                       size: 8,     price: 1.19,  checked: "2026-08-26" },
  { id: "nutritionalyeast",    ingredient: "nutritionalyeast",    label: "100 g bag (~20 tbsp)",             size: 20,    price: 3.49,  checked: "2026-08-26" },

  { id: "beefstockliquid",     ingredient: "beefstockliquid",     label: "500 ml carton",                    size: 500,   price: 1.49,  checked: "2026-08-26" },
  { id: "chickenstockliquid",  ingredient: "chickenstockliquid",  label: "500 ml jar",                       size: 500,   price: 1.99,  checked: "2026-08-26" },

  // ---- Indian ----
  { id: "paneer",              ingredient: "paneer",              label: "225 g",                            size: 225,   price: 3.85,  checked: "2026-08-26" },
  { id: "garammasala",         ingredient: "garammasala",         label: "35 g jar (~20 tsp)",               size: 20,    price: 2.79,  checked: "2026-08-26" },
  { id: "currypowder",         ingredient: "currypowder",         label: "49 g jar (~9 tbsp)",               size: 9,     price: 0.59,  checked: "2026-08-26" },
  { id: "naan",                ingredient: "naan",                label: "2-pack",                           size: 2,     price: 3.50,  checked: "2026-08-26" },
  { id: "redlentils",          ingredient: "redlentils",          label: "500 g bag",                        size: 500,   price: 1.99,  checked: "2026-08-26" },
  { id: "plainyogurt",         ingredient: "plainyogurt",         label: "500 g tub",                        size: 500,   price: 0.99,  checked: "2026-08-26" },
  { id: "cookingcream",        ingredient: "cookingcream",        label: "250 ml",                           size: 250,   price: 0.99,  checked: "2026-08-26" },
  { id: "cauliflower",         ingredient: "cauliflower",         label: "~800 g head",                      size: 800,   price: 1.99,  checked: "2026-08-26" },

  // ---- Thai / Vietnamese ----
  { id: "thairedcurrypaste",   ingredient: "thairedcurrypaste",   label: "225 g jar (~14 tbsp)",             size: 14,    price: 3.49,  checked: "2026-08-26" },
  { id: "thaigreencurrypaste", ingredient: "thaigreencurrypaste", label: "225 g jar (~14 tbsp)",             size: 14,    price: 3.49,  checked: "2026-08-26" },
  { id: "peanuts",             ingredient: "peanuts",             label: "200 g bag",                        size: 200,   price: 1.69,  checked: "2026-08-26" },
  { id: "tamarindpaste",       ingredient: "tamarindpaste",       label: "200 g jar (~13 tbsp)",             size: 13,    price: 2.00,  checked: "2026-08-26" },
  { id: "beansprouts",         ingredient: "beansprouts",         label: "250 g bag",                        size: 250,   price: 1.99,  checked: "2026-08-26" },
  { id: "staranise",           ingredient: "staranise",           label: "9 g jar (~15 pieces)",             size: 15,    price: 1.99,  checked: "2026-08-26" },
  { id: "cinnamonstick",       ingredient: "cinnamonstick",       label: "20 g bag (~10 sticks)",            size: 10,    price: 0.79,  checked: "2026-08-26" },
  { id: "freshmint",           ingredient: "freshmint",           label: "40 g bunch",                       size: 40,    price: 1.49,  checked: "2026-08-26" },
  { id: "ricepaper",           ingredient: "ricepaper",           label: "200 g pack (~22 sheets)",          size: 22,    price: 2.29,  checked: "2026-08-26" },
  { id: "pork",                ingredient: "pork",                label: "500 g",                            size: 500,   price: 6.49,  checked: "2026-08-26" },
  { id: "hoisinsauce",         ingredient: "hoisinsauce",         label: "220 ml bottle (~15 tbsp)",         size: 15,    price: 2.39,  checked: "2026-08-26" },

  // ---- Chinese ----
  { id: "oystersauce",         ingredient: "oystersauce",         label: "250 ml bottle (~17 tbsp)",         size: 17,    price: 2.19,  checked: "2026-08-26" },
  { id: "cornstarch",          ingredient: "cornstarch",          label: "250 g box (~25 tbsp)",             size: 25,    price: 0.89,  checked: "2026-08-26" },
  { id: "cashews",             ingredient: "cashews",             label: "200 g bag",                        size: 200,   price: 2.00,  checked: "2026-08-26" },
  { id: "springonion",         ingredient: "springonion",         label: "bunch (~6 stalks)",                size: 6,     price: 0.99,  checked: "2026-08-26" },
  { id: "dumplingwrappers",    ingredient: "dumplingwrappers",    label: "300 g pack (~30)",                 size: 30,    price: 2.69,  checked: "2026-08-26" },

  // ---- Japanese ----
  { id: "misopaste",           ingredient: "misopaste",           label: "200 g tub (~13 tbsp)",             size: 13,    price: 3.99,  checked: "2026-08-26" },
  { id: "mirin",               ingredient: "mirin",               label: "150 ml bottle (~10 tbsp)",         size: 10,    price: 3.69,  checked: "2026-08-26" },
  { id: "ricevinegar",         ingredient: "ricevinegar",         label: "150 ml bottle (~10 tbsp)",         size: 10,    price: 2.49,  checked: "2026-08-26" },
  { id: "panko",               ingredient: "panko",               label: "200 g bag",                        size: 200,   price: 2.99,  checked: "2026-08-26" },
  { id: "dashigranules",       ingredient: "dashigranules",       label: "50 g jar (~25 tsp)",               size: 25,    price: 2.49,  checked: "2026-08-26" },
  { id: "teriyakisauce",       ingredient: "teriyakisauce",       label: "225 g bottle (~15 tbsp)",          size: 15,    price: 2.49,  checked: "2026-08-26" },
  { id: "nori",                ingredient: "nori",                label: "14 g pack (~10 sheets)",           size: 10,    price: 2.29,  checked: "2026-08-26" },

  // ---- Korean ----
  { id: "gochujang",           ingredient: "gochujang",           label: "250 g tub (~17 tbsp)",             size: 17,    price: 2.69,  checked: "2026-08-26" },
  { id: "gochugaru",           ingredient: "gochugaru",           label: "100 g bag (~20 tbsp)",             size: 20,    price: 2.99,  checked: "2026-08-26" },
  { id: "sesameseeds",         ingredient: "sesameseeds",         label: "100 g bag (~13 tbsp)",             size: 13,    price: 2.99,  checked: "2026-08-26" },
  { id: "kimchi",              ingredient: "kimchi",              label: "300 g jar",                        size: 300,   price: 3.00,  checked: "2026-08-26" },

  // ---- Indonesian ----
  { id: "tempeh",              ingredient: "tempeh",              label: "250 g pack",                       size: 250,   price: 1.49,  checked: "2026-08-26" },
  { id: "sambaloelek",         ingredient: "sambaloelek",         label: "200 g jar (~40 tsp)",              size: 40,    price: 0.99,  checked: "2026-08-26" },

  // ---- Mexican ----
  { id: "tacoseasoning",       ingredient: "tacoseasoning",       label: "per sachet",                       size: 1,     price: 0.75,  checked: "2026-08-26" },
  { id: "enchiladasauce",      ingredient: "enchiladasauce",      label: "420 g bottle",                     size: 420,   price: 3.29,  checked: "2026-08-26" },
  { id: "jalapenos",           ingredient: "jalapenos",           label: "290 g jar",                        size: 290,   price: 2.29,  checked: "2026-08-26" },
  { id: "sourcream",           ingredient: "sourcream",           label: "125 g tub",                        size: 125,   price: 0.85,  checked: "2026-08-26" },
  { id: "avocado",             ingredient: "avocado",             label: "2-pack",                           size: 2,     price: 2.99,  checked: "2026-08-26" },
  { id: "refriedbeans",        ingredient: "refriedbeans",        label: "450 g can",                        size: 1,     price: 2.29,  checked: "2026-08-26" },

  // ---- American ----
  { id: "bbqsauce",            ingredient: "bbqsauce",            label: "300 ml bottle (~20 tbsp)",         size: 20,    price: 1.19,  checked: "2026-08-26" },
  { id: "breadcrumbs",         ingredient: "breadcrumbs",         label: "400 g bag",                        size: 400,   price: 0.79,  checked: "2026-08-26" },
  { id: "bacon",               ingredient: "bacon",               label: "250 g pack",                       size: 250,   price: 4.59,  checked: "2026-08-26" },
  { id: "burgerbuns",          ingredient: "burgerbuns",          label: "4-pack",                           size: 4,     price: 1.99,  checked: "2026-08-26" },

  // ---- Moroccan ----
  { id: "couscous",            ingredient: "couscous",            label: "400 g",                            size: 400,   price: 1.39,  checked: "2026-08-26" },
  { id: "raselhanout",         ingredient: "raselhanout",         label: "30 g jar (~20 tsp)",               size: 20,    price: 1.99,  checked: "2026-08-26" },
  { id: "driedapricots",       ingredient: "driedapricots",       label: "250 g bag",                        size: 250,   price: 2.49,  checked: "2026-08-26" },
  { id: "harissa",             ingredient: "harissa",             label: "145 g jar (~29 tsp)",              size: 29,    price: 2.25,  checked: "2026-08-26" },

  // ---- German ----
  { id: "bratwurst",           ingredient: "bratwurst",           label: "4-pack",                           size: 4,     price: 3.19,  checked: "2026-08-26" },
  { id: "sauerkraut",          ingredient: "sauerkraut",          label: "500 g jar",                        size: 500,   price: 1.79,  checked: "2026-08-26" },

  // ---- British ----
  { id: "codfillet",           ingredient: "codfillet",           label: "~300 g (2 fillets)",               size: 300,   price: 10.99, checked: "2026-08-26" },
  { id: "lambmince",           ingredient: "lambmince",           label: "400 g pack",                       size: 400,   price: 6.39,  checked: "2026-08-26" },

  // ---- Greek ----
  { id: "feta",                ingredient: "feta",                label: "200 g block",                      size: 200,   price: 2.09,  checked: "2026-08-26" },
  { id: "olives",              ingredient: "olives",              label: "195 g jar",                        size: 195,   price: 3.00,  checked: "2026-08-26" },
  { id: "pita",                ingredient: "pita",                label: "4-pack",                           size: 4,     price: 1.99,  checked: "2026-08-26" },
  { id: "oregano",             ingredient: "oregano",             label: "8 g jar (~5 tsp)",                 size: 5,     price: 1.49,  checked: "2026-08-26" },

  // ---- Spanish ----
  { id: "chorizo",             ingredient: "chorizo",             label: "250 g",                            size: 250,   price: 2.99,  checked: "2026-08-26" },
  { id: "saffron",             ingredient: "saffron",             label: "0.5 g tube (~20 pinches)",         size: 20,    price: 5.49,  checked: "2026-08-26" },
  { id: "mussels",             ingredient: "mussels",             label: "1 kg net (fresh)",                 size: 1000,  price: 4.99,  checked: "2026-08-26" },
  { id: "prawns",              ingredient: "prawns",              label: "200 g bag (frozen)",               size: 200,   price: 5.19,  checked: "2026-08-26" },

  // ---- French ----
  { id: "redwine",             ingredient: "redwine",             label: "750 ml bottle",                    size: 750,   price: 4.29,  checked: "2026-08-26" },
  { id: "baconlardons",        ingredient: "baconlardons",        label: "250 g pack",                       size: 250,   price: 4.59,  checked: "2026-08-26" },
  { id: "ham",                 ingredient: "ham",                 label: "150 g pack",                       size: 150,   price: 2.39,  checked: "2026-08-26" },

  // ---- Pantry basics still missing ----
  { id: "milk",                ingredient: "milk",                label: "1 L",                              size: 1000,  price: 1.19,  checked: "2026-08-26" },

  // ---- Added for ramen / five-spice beef ----
  { id: "corncob",             ingredient: "corncob",             label: "2-pack",                           size: 2,     price: 2.89,  checked: "2026-08-30" },
  { id: "driedramen",          ingredient: "driedramen",          label: "300 g",                            size: 300,   price: 2.49,  checked: "2026-08-30" },
  { id: "peanutoil",           ingredient: "peanutoil",           label: "500 ml bottle (~100 tsp)",         size: 100,   price: 2.20,  checked: "2026-08-30" },
  { id: "stewingbeef",         ingredient: "stewingbeef",         label: "500 g",                            size: 500,   price: 5.90,  checked: "2026-09-01" },
  { id: "darksoysauce",        ingredient: "darksoysauce",        label: "150 g bottle (~8 tbsp)",           size: 8,     price: 1.99,  checked: "2026-08-30" },
  { id: "rockcandysugar",      ingredient: "rockcandysugar",      label: "500 g bag",                        size: 500,   price: 1.79,  checked: "2026-08-30", estimate: "no clean AH.nl listing found" },

  // ---- Added for the "national home dishes" batch ----
  { id: "carrot",              ingredient: "carrot",              label: "1 kg",                             size: 1000,  price: 1.39,  checked: "2026-08-30" },
  { id: "eggplant",            ingredient: "eggplant",            label: "per piece",                        size: 1,     price: 0.99,  checked: "2026-08-30" },
  { id: "sweetpotato",         ingredient: "sweetpotato",         label: "1 kg",                             size: 1000,  price: 3.38,  checked: "2026-08-30" },
  { id: "mustard",             ingredient: "mustard",             label: "335 g jar (~22 tbsp)",             size: 22,    price: 1.59,  checked: "2026-08-30" },
  { id: "worcestershiresauce", ingredient: "worcestershiresauce", label: "150 ml bottle (~10 tbsp)",         size: 10,    price: 2.29,  checked: "2026-08-30" },
  { id: "capers",              ingredient: "capers",              label: "100 g jar",                        size: 100,   price: 0.49,  checked: "2026-08-30" },
  { id: "peanutbutter",        ingredient: "peanutbutter",        label: "600 g jar (~40 tbsp)",             size: 40,    price: 3.99,  checked: "2026-08-30" },
  { id: "kidneybeans",         ingredient: "kidneybeans",         label: "360 g can",                        size: 1,     price: 1.29,  checked: "2026-08-30" },
  { id: "pumpkin",             ingredient: "pumpkin",             label: "450 g bag (frozen chunks)",        size: 450,   price: 1.79,  checked: "2026-08-30" },
  { id: "cornmeal",            ingredient: "cornmeal",            label: "1 kg",                             size: 1000,  price: 1.95,  checked: "2026-08-30" },
  { id: "palmoil",             ingredient: "palmoil",             label: "325 ml bottle (~22 tbsp)",         size: 22,    price: 9.95,  checked: "2026-08-30" },
  { id: "okra",                ingredient: "okra",                label: "250 g bag (frozen)",               size: 250,   price: 2.49,  checked: "2026-08-30", estimate: "no clean AH.nl listing found" },
  { id: "lambleg",             ingredient: "lambleg",             label: "~1 kg joint",                      size: 1000,  price: 14.99, checked: "2026-08-30", estimate: "priced relative to lamb mince" },
  { id: "attieke",             ingredient: "attieke",             label: "500 g bag (toko)",                 size: 500,   price: 2.50,  checked: "2026-08-30" },
  { id: "beefsteak",           ingredient: "beefsteak",           label: "2-pack (~275 g)",                  size: 2,     price: 7.16,  checked: "2026-08-30" },
  { id: "veal",                ingredient: "veal",                label: "260 g",                            size: 260,   price: 6.69,  checked: "2026-08-30" },
  { id: "raisins",             ingredient: "raisins",             label: "250 g bag",                        size: 250,   price: 1.99,  checked: "2026-08-30" },
  { id: "walnuts",             ingredient: "walnuts",             label: "150 g bag",                        size: 150,   price: 2.29,  checked: "2026-08-30" },
  { id: "pigeonpeas",          ingredient: "pigeonpeas",          label: "425 g can (toko)",                 size: 1,     price: 1.88,  checked: "2026-08-30" },
  { id: "driedlime",           ingredient: "driedlime",           label: "50 g bag (~8 dried limes, toko)",  size: 8,     price: 4.99,  checked: "2026-08-30", estimate: true },
  { id: "baharat",             ingredient: "baharat",             label: "35 g jar (toko)",                  size: 20,    price: 2.49,  checked: "2026-08-30", estimate: true },
  { id: "milletflour",         ingredient: "milletflour",         label: "500 g bag (toko)",                 size: 500,   price: 3.90,  checked: "2026-08-30" },
  { id: "sweetcorn",           ingredient: "sweetcorn",           label: "340 g can",                        size: 1,     price: 1.42,  checked: "2026-08-30" },
  { id: "vineleaves",          ingredient: "vineleaves",          label: "250 g jar (toko)",                 size: 250,   price: 2.99,  checked: "2026-08-30", estimate: true },
  { id: "groundcinnamon",      ingredient: "groundcinnamon",      label: "45 g jar (~25 tsp)",               size: 25,    price: 0.85,  checked: "2026-08-30" },
  { id: "nigellaseeds",        ingredient: "nigellaseeds",        label: "9 g jar (~4 tsp)",                 size: 4,     price: 0.99,  checked: "2026-08-30" },
  { id: "driedanchovies",      ingredient: "driedanchovies",      label: "100 g bag (toko)",                 size: 100,   price: 4.25,  checked: "2026-08-30" },
  { id: "turnip",              ingredient: "turnip",              label: "per piece",                        size: 1,     price: 1.89,  checked: "2026-08-30" },
  { id: "chilipepper",         ingredient: "chilipepper",         label: "3-pack",                           size: 3,     price: 1.65,  checked: "2026-08-30" },
  { id: "darkbeer",            ingredient: "darkbeer",            label: "750 ml bottle",                    size: 750,   price: 6.49,  checked: "2026-08-30" },
  { id: "yeast",               ingredient: "yeast",               label: "63 g jar (~21 tsp)",               size: 21,    price: 1.69,  checked: "2026-08-30" },

  // ---- Added for the Denmark-Finland batch ----
  { id: "favabeans",           ingredient: "favabeans",           label: "450 g can",                        size: 450,   price: 1.69,  checked: "2026-08-30" },
  { id: "freshdill",           ingredient: "freshdill",           label: "15 g bunch",                       size: 15,    price: 1.49,  checked: "2026-08-30", estimate: "no clean AH.nl fresh price found" },
  { id: "cloves",              ingredient: "cloves",              label: "45 g jar (~25 tsp)",               size: 25,    price: 3.00,  checked: "2026-08-30" },
  { id: "plantain",            ingredient: "plantain",            label: "per piece",                        size: 1,     price: 0.79,  checked: "2026-08-30" },
  { id: "tuna",                ingredient: "tuna",                label: "195 g can (in water)",             size: 195,   price: 2.05,  checked: "2026-08-30" },
  { id: "chickpeaflour",       ingredient: "chickpeaflour",       label: "500 g bag (toko)",                 size: 500,   price: 2.49,  checked: "2026-08-30", estimate: true },
  { id: "berbere",             ingredient: "berbere",             label: "35 g jar (toko)",                  size: 20,    price: 2.45,  checked: "2026-08-30" },
  { id: "cassava",             ingredient: "cassava",             label: "~500 g piece",                     size: 500,   price: 2.99,  checked: "2026-08-30", estimate: "toko item, no clean listing found" },

  // ---- Added for the Gabon-Jordan batch ----
  { id: "pumpkinseeds",        ingredient: "pumpkinseeds",        label: "100 g bag",                        size: 100,   price: 3.29,  checked: "2026-08-30" },

  // ---- Added for the Kazakhstan-Luxembourg batch ----
  { id: "bulgur",              ingredient: "bulgur",              label: "400 g bag",                        size: 400,   price: 1.69,  checked: "2026-08-31" },
  { id: "pinenuts",            ingredient: "pinenuts",            label: "150 g bag",                        size: 150,   price: 4.29,  checked: "2026-08-31" },
  { id: "barleyflour",         ingredient: "barleyflour",         label: "500 g bag (health store)",         size: 500,   price: 2.49,  checked: "2026-08-31", estimate: "no clean AH.nl listing found" },

  // ---- Added for the Madagascar-Oman batch ----
  { id: "desiccatedcoconut",   ingredient: "desiccatedcoconut",   label: "150 g bag",                        size: 150,   price: 1.89,  checked: "2026-08-31" },
  { id: "rabbit",              ingredient: "rabbit",              label: "~450 g (konijnenbout)",            size: 450,   price: 7.49,  checked: "2026-08-31" },
  { id: "kale",                ingredient: "kale",                label: "300 g bag",                        size: 300,   price: 1.59,  checked: "2026-08-31" },
  { id: "rookworst",           ingredient: "rookworst",           label: "per piece (~350 g)",               size: 1,     price: 2.29,  checked: "2026-08-31" },
  { id: "egusiseeds",          ingredient: "egusiseeds",          label: "150 g bag (toko)",                 size: 150,   price: 4.75,  checked: "2026-08-31", estimate: "toko item, no clean listing found" },

  // ---- Added for the Pakistan-Rwanda batch ----
  { id: "sumac",               ingredient: "sumac",               label: "9 g jar (~5 tsp)",                 size: 5,     price: 1.09,  checked: "2026-08-31" },

  // ---- Added for the Saint Kitts-Tuvalu batch ----
  { id: "nutmeg",              ingredient: "nutmeg",              label: "45 g jar (~25 tsp)",               size: 25,    price: 1.79,  checked: "2026-08-31" },
  { id: "lingonberryjam",      ingredient: "lingonberryjam",      label: "400 g jar (IKEA)",                 size: 400,   price: 3.49,  checked: "2026-08-31", estimate: "IKEA item, no AH.nl listing found" },

  // ---- Added for the Uganda-Zimbabwe batch ----
  { id: "beetroot",            ingredient: "beetroot",            label: "500 g vacuum pack",                size: 500,   price: 2.29,  checked: "2026-08-31" },
  { id: "fenugreek",           ingredient: "fenugreek",           label: "35 g jar (~20 tsp)",               size: 20,    price: 1.99,  checked: "2026-08-31" },

  // Breakfast, lunch and snack basics (October 2026, AH listings).
  { id: "oats",                ingredient: "oats",                label: "500 g",                            size: 500,   price: 0.75,  checked: "2026-10-30" },
  { id: "banana",              ingredient: "banana",              label: "bunch (~5 bananas)",               size: 5,     price: 1.35,  checked: "2026-10-30", estimate: "bunch size not listed" },
  { id: "apple",               ingredient: "apple",               label: "1.5 kg bag (~8 apples)",           size: 8,     price: 3.99,  checked: "2026-10-30", estimate: "apples per bag" },
  { id: "granola",             ingredient: "granola",             label: "500 g",                            size: 500,   price: 2.79,  checked: "2026-10-30" },
  { id: "jam",                 ingredient: "jam",                 label: "600 g jar",                        size: 600,   price: 1.55,  checked: "2026-10-30" },
  { id: "honey",               ingredient: "honey",               label: "350 g squeeze bottle",             size: 350,   price: 3.99,  checked: "2026-10-30" },
  { id: "hagelslag",           ingredient: "hagelslag",           label: "400 g",                            size: 400,   price: 2.69,  checked: "2026-10-30" },
  { id: "frozenberries",       ingredient: "frozenberries",       label: "1 kg bag",                         size: 1000,  price: 5.29,  checked: "2026-10-30" },
  { id: "cheeseslices",        ingredient: "cheeseslices",        label: "190 g (~10 slices)",               size: 10,    price: 3.09,  checked: "2026-10-30", estimate: "slices per pack" },
  { id: "hummus",              ingredient: "hummus",              label: "200 g tub",                        size: 200,   price: 1.29,  checked: "2026-10-30" },
  { id: "mayonnaise",          ingredient: "mayonnaise",          label: "430 ml squeeze bottle (~28 tbsp)", size: 28,    price: 3.59,  checked: "2026-10-30" },
  { id: "ricecakes",           ingredient: "ricecakes",           label: "130 g (~13 cakes)",                size: 13,    price: 0.65,  checked: "2026-10-30" },
  { id: "ontbijtkoek",         ingredient: "ontbijtkoek",         label: "485 g, sliced (~16 slices)",       size: 16,    price: 1.45,  checked: "2026-10-30", estimate: "slices per pack" },

  // More breakfast, lunch and snack basics (October 2026, AH listings).
  { id: "muesli",              ingredient: "muesli",              label: "1 kg",                             size: 1000,  price: 1.89,  checked: "2026-10-30" },
  { id: "oranges",             ingredient: "oranges",             label: "2 kg net (~12 oranges)",           size: 12,    price: 3.29,  checked: "2026-10-30", estimate: "oranges per net" },
  { id: "pears",               ingredient: "pears",               label: "1 kg tray (~6 pears)",             size: 6,     price: 1.99,  checked: "2026-10-30", estimate: "pears per tray" },
  { id: "kiwis",               ingredient: "kiwis",               label: "4-pack, ripe",                     size: 4,     price: 3.39,  checked: "2026-10-30" },
  { id: "mandarins",           ingredient: "mandarins",           label: "1 kg net (~12 mandarins)",         size: 12,    price: 2.59,  checked: "2026-10-30", estimate: "mandarins per net" },
  { id: "grapes",              ingredient: "grapes",              label: "500 g tray",                       size: 500,   price: 2.59,  checked: "2026-10-30" },
  { id: "crispbread",          ingredient: "crispbread",          label: "375 g (~25 slices)",               size: 25,    price: 1.25,  checked: "2026-10-30", estimate: "slices per pack" },
  { id: "darkchocolate",       ingredient: "darkchocolate",       label: "100 g bar",                        size: 100,   price: 1.99,  checked: "2026-10-30" },
  { id: "popcorn",             ingredient: "popcorn",             label: "900 g bag",                        size: 900,   price: 1.75,  checked: "2026-10-30", estimate: "derived from the per-kg price" },
  { id: "splitpeas",           ingredient: "splitpeas",           label: "500 g",                            size: 500,   price: 1.99,  checked: "2026-10-30" },

  // Breakfasts, lunches and snacks from every country, batch 1: Benelux and
  // Western Europe (October 2026, AH listings).
  { id: "bakerolls",           ingredient: "bakerolls",           label: "6 rolls",                          size: 6,     price: 1.49,  checked: "2026-10-30", estimate: "no listed price found" },
  { id: "kroketten",           ingredient: "kroketten",           label: "320 g (~4 croquettes)",            size: 4,     price: 2.75,  checked: "2026-10-30", estimate: "croquettes per pack" },
  { id: "krentenbollen",       ingredient: "krentenbollen",       label: "6 buns",                           size: 6,     price: 1.65,  checked: "2026-10-30" },
  { id: "augurken",            ingredient: "augurken",            label: "670 g jar (360 g drained)",        size: 360,   price: 2.22,  checked: "2026-10-30" },
  { id: "speculoospasta",      ingredient: "speculoospasta",      label: "400 g jar",                        size: 400,   price: 3.29,  checked: "2026-10-30" },
  { id: "ricotta",             ingredient: "ricotta",             label: "250 g tub",                        size: 250,   price: 2.39,  checked: "2026-10-30" },
  { id: "bakedbeans",          ingredient: "bakedbeans",          label: "415 g can",                        size: 1,     price: 1.29,  checked: "2026-10-30", estimate: "from the AH Belgium price per kg" },
  { id: "cheddar",             ingredient: "cheddar",             label: "210 g, sliced",                    size: 210,   price: 4.51,  checked: "2026-10-30" },
  { id: "smokedsalmon",        ingredient: "smokedsalmon",        label: "100 g pack",                       size: 100,   price: 4.59,  checked: "2026-10-30" },

  // Spices and seasonings (Phase 9, 6e.3; AH listings, November 2026).
  { id: "salt",                ingredient: "salt",                label: "500 g pack (~80 tsp)",             size: 80,    price: 0.59,  checked: "2026-11-15" },
  { id: "blackpepper",         ingredient: "blackpepper",         label: "50 g jar (~20 tsp)",               size: 20,    price: 0.89,  checked: "2026-11-15" },
  { id: "paprika",             ingredient: "paprika",             label: "48 g jar (~20 tsp)",               size: 20,    price: 0.79,  checked: "2026-11-15" },
  { id: "cayenne",             ingredient: "cayenne",             label: "48 g jar (~25 tsp)",               size: 25,    price: 0.69,  checked: "2026-11-15" },
  { id: "groundturmeric",      ingredient: "groundturmeric",      label: "100 g bag, organic (~33 tsp)",     size: 33,    price: 1.99,  checked: "2026-11-15", estimate: "from the ah.nl price per kg" },
  { id: "groundginger",        ingredient: "groundginger",        label: "26 g jar (~14 tsp, Verstegen)",    size: 14,    price: 2.99,  checked: "2026-11-15" },
  { id: "garlicpowder",        ingredient: "garlicpowder",        label: "70 g jar (~23 tsp)",               size: 23,    price: 0.75,  checked: "2026-11-15", estimate: "from the ah.nl price per kg" },
  { id: "cuminseeds",          ingredient: "cuminseeds",          label: "40 g jar (~20 tsp, Verstegen)",    size: 20,    price: 3.69,  checked: "2026-11-15" },
  { id: "mustardseeds",        ingredient: "mustardseeds",        label: "55 g jar (~15 tsp, Verstegen)",    size: 15,    price: 2.99,  checked: "2026-11-15" },
  { id: "fennelseeds",         ingredient: "fennelseeds",         label: "35 g jar (~17 tsp, Verstegen)",    size: 17,    price: 2.99,  checked: "2026-11-15" },
  { id: "caraway",             ingredient: "caraway",             label: "40 g jar (~20 tsp, Verstegen)",    size: 20,    price: 4.39,  checked: "2026-11-15" },
  { id: "bayleaves",           ingredient: "bayleaves",           label: "4 g jar (~20 leaves, Verstegen)",  size: 20,    price: 2.49,  checked: "2026-11-15", estimate: "price from ah.be" },
  { id: "driedrosemary",       ingredient: "driedrosemary",       label: "15 g jar (~12 tsp)",               size: 12,    price: 1.29,  checked: "2026-11-15" },
];

// ---------- Ingredients that keep for months ----------
// Dry goods, frozen items, sauces and long-keeping produce. A half-used pack
// of these isn't waste just because the week's plan doesn't finish it, so the
// "left in packs" figure ignores them. Anything measured in tbsp / tsp /
// cube / pinch (oils, spices, stock cubes) counts as long-keeping too,
// without being listed here.
const LONG_KEEPING = new Set([
  "pasta", "rice", "soy", "bamikruiden", "woknoodles", "cassavecrackers", "vermicelli", "wholewheatflour",
  "almondflour", "sunfloweroil", "allspice", "mihoen", "ketjapmanis", "ketjapasin", "friedonions", "eggnoodles",
  "ricenoodles", "wholewheatmacaroni", "quinoa", "hazelnuts", "pistachios", "wholewheatpenne", "driedthyme",
  "penne", "spaghetti", "redlentils", "peanuts", "staranise", "cinnamonstick", "ricepaper", "cashews", "panko",
  "nori", "tacoseasoning", "breadcrumbs", "couscous", "driedapricots", "driedramen", "rockcandysugar", "cornmeal",
  "raisins", "walnuts", "driedlime", "milletflour", "chickpeaflour", "pumpkinseeds", "bulgur", "pinenuts",
  "barleyflour", "desiccatedcoconut", "egusiseeds", "attieke", "capers", "lingonberryjam",
  "garlic", "onion", "potatoes", "frozenveg", "edamame", "greenbeans", "peas",
  "oats", "granola", "jam", "honey", "hagelslag", "frozenberries", "ricecakes", "ontbijtkoek",
  "muesli", "crispbread", "darkchocolate", "popcorn", "splitpeas", "bayleaves",
]);


// ---------- Seasons ----------
// Months (1 = January) in which fresh produce is in season in the
// Netherlands: grown outdoors or in an unheated greenhouse, or from storage
// (apples, pears). From the Voedingscentrum groente- en fruitkalender
// (based on Velt, with Bionext and Voedingscentrum), which Milieu Centraal
// links to. Only produce with a real season is listed: produce in season all
// year (leek, onions, carrots, beetroot, mushrooms), imported fruit (bananas,
// citrus, avocados) and frozen or canned produce are left out and count as
// neutral. Plans lean a little toward what's in season (see Seasons in
// planning.js); nothing is ever blocked.
const SEASON = {
  spinach:         [3, 4, 5, 6, 7, 8, 9, 10],
  broccoli:        [6, 7, 8, 9, 10, 11],
  cauliflower:     [3, 4, 5, 6, 7, 8, 9, 10, 11],
  pepper:          [7, 8, 9, 10],
  courgette:       [7, 8, 9, 10, 11],
  eggplant:        [7, 8, 9, 10],
  cucumber:        [7, 8, 9, 10],
  freshtomato:     [6, 7, 8, 9, 10],
  cherrytomatoes:  [6, 7, 8, 9, 10],
  celery:          [7, 8, 9, 10, 11],          // bleekselderij
  boksoy:          [4, 5, 6, 7, 8, 9, 10],     // paksoi
  pointedcabbage:  [5, 6, 7, 8, 9, 10],        // spitskool
  iceberglettuce:  [5, 6, 7, 8, 9, 10],        // kropsla
  kale:            [1, 2, 3, 10, 11, 12],      // boerenkool
  corncob:         [8, 9],
  turnip:          [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], // meiraap, then raap
  apple:           [1, 2, 3, 4, 5, 8, 9, 10, 11, 12],
  pears:           [1, 2, 3, 4, 5, 8, 9, 10, 11, 12],
  grapes:          [8, 9, 10, 11],
};

// ---------- Nutrition mapping ----------
// For every ingredient: [NEVO code, grams per unit]. The NEVO code picks the
// food in the Dutch food composition database (RIVM, NEVO online 2025/9.0)
// whose per-100 g values describe this ingredient; tools/build-nutrition.js
// copies those values, unchanged, into nutrition.js. Grams per unit converts
// the ingredient's own unit (clove, can, slice, tbsp...) to grams; it's
// omitted for g and ml (ml counted as g). Cans are drained weight where the
// liquid is normally poured off.
// null = no suitable NEVO food (mostly spices in tiny amounts); those count
// as zero and lower a recipe's nutrition coverage instead of being guessed.
// "≈" marks the closest NEVO food standing in for one it doesn't list.
const ING_NUTRITION = {
  pasta: [4], rice: [5], garlic: [830, 5], butter: [879], spinach: [51], parmesan: [718],
  chicken: [108], soy: [5470], broccoli: [921], tortillas: [2359, 40], blackbeans: [5176, 240],
  cheese: [513], onion: [63, 150], lime: [691, 45], salsa: [2614], eggs: [83, 52], frozenveg: [1905],
  potatoes: [1], oliveoil: [601, 13.5], tomatoes: [2293, 400], chickpeas: [3185, 240], coconutmilk: [2290, 400],
  beef: [1405], bread: [236, 42], pepper: [2742, 160],
  bamiveg: [5263], wokoil: [2472, 13.5], vegchicken: [5485], bamikruiden: [2671], woknoodles: [3206],
  peanutsauce: [616], cassavecrackers: [269] /* ≈ prawn crackers */,
  soepgroente: [75], tomatopuree: [141], chickenstock: [429, 10], passata: [2293] /* ≈ tinned tomatoes */,
  beefmeatballs: [2337], vermicelli: [4], wholewheatflour: [222], almondflour: [5579], quark: [305],
  leek: [562, 200], courgette: [922, 250], italianherbs: [1220, 0.6] /* ≈ dried basil */,
  smokedpaprika: [1229, 1.6], goatcheese: [1650], cherrytomatoes: [2731],
  sunfloweroil: [317], ginger: [832], shallot: [63, 30] /* ≈ onion */, lemongrass: [null, 20], allspice: [null],
  celery: [557], mihoen: [5] /* ≈ white rice */, adjumapepper: [2524, 10], ketjapmanis: [1215], ketjapasin: [1213],
  minifries: [1456], friedonions: [1484], freshturmeric: [832] /* ≈ ginger root */,
  groundcoriander: [null, 6.7], groundcumin: [827, 6.7], groundcardamom: [null, 1.9], chiliflakes: [1221, 2],
  eggnoodles: [4] /* ≈ dried pasta */, boksoy: [21, 250] /* ≈ Chinese cabbage */, freshcilantro: [5415],
  fishsauce: [5470, 18] /* ≈ soy sauce */, sugar: [377, 15], edamame: [971] /* ≈ boiled soya beans */,
  pointedcabbage: [53], ricenoodles: [5] /* ≈ white rice */, sesameoil: [3376, 13.5], tofu: [5519],
  fivespice: [1223, 5] /* ≈ curry powder */, veganmince: [2047], pastaveg: [1905], freshbasil: [2177],
  wholewheatmacaroni: [811], creamcheesespread: [719], mozzarella: [1955], parbakedbaguette: [2793, 200],
  wheatflour: [220, 15], beefstockcube: [429, 10], cognac: [394, 15], freshthyme: [5415, 1],
  gruyere: [722], frenchfries: [1456], shoarmastrips: [3027], goudacheese: [2758],
  cucumber: [2739, 300], freshtomato: [2734, 100], iceberglettuce: [1399], garlicsauce: [2573], lemon: [158, 80],
  tahini: [1461, 15], pistachiopaste: [5112, 11] /* ≈ pistachios */, puffpastry: [265, 45], pistachios: [5112],
  balsamicglaze: [5253, 16] /* ≈ balsamic vinegar */, quinoa: [3153], hazelnuts: [200], salmon: [1587],
  freshparsley: [128], rucola: [2736], wholewheatpenne: [811], greenbeans: [50], peas: [23], whitebeans: [3049, 240],
  beeftartare: [1415], cottagecheese: [654], driedthyme: [1230] /* ≈ dried parsley */, penne: [4], pesto: [2178],
  spaghetti: [4], mushroommix: [19], chestnutmushrooms: [19], plantcookingcream: [2262] /* ≈ soya cream */,
  veganstockcube: [429, 10], nutritionalyeast: [null, 5], beefstockliquid: [1528], chickenstockliquid: [1528],
  paneer: [1955] /* ≈ mozzarella */, garammasala: [1223, 1.75] /* ≈ curry powder */, currypowder: [1223, 5.4],
  naan: [2790, 130] /* ≈ pita */, redlentils: [120] /* ≈ dried green/brown lentils */, plainyogurt: [1502],
  cookingcream: [2275], cauliflower: [14], thairedcurrypaste: [1232, 16] /* ≈ hot pepper paste */,
  thaigreencurrypaste: [1232, 16] /* ≈ hot pepper paste */, peanuts: [2048], tamarindpaste: [694, 15],
  beansprouts: [58], staranise: [5156, 0.6], cinnamonstick: [826, 2], freshmint: [3450], ricepaper: [5, 9] /* ≈ white rice */,
  pork: [1430], hoisinsauce: [428, 15] /* ≈ barbecue sauce */, oystersauce: [5153, 15], cornstarch: [215, 10],
  cashews: [199], springonion: [2737, 15], dumplingwrappers: [1914, 10] /* ≈ unbaked dough */, misopaste: [871, 15],
  mirin: [null, 15], ricevinegar: [2615, 15], panko: [1013], dashigranules: [842, 2], teriyakisauce: [5471, 15],
  nori: [3227, 1.4], gochujang: [1232, 15] /* ≈ hot pepper paste */, gochugaru: [1221, 5], sesameseeds: [838, 7.7],
  kimchi: [73] /* ≈ sauerkraut */, tempeh: [5573], sambaloelek: [1232, 5], tacoseasoning: [2613, 30],
  enchiladasauce: [2614] /* ≈ tomato salsa */, jalapenos: [2524], sourcream: [812], avocado: [689, 140],
  refriedbeans: [660, 450] /* ≈ canned brown beans */, bbqsauce: [428, 17], breadcrumbs: [1013], bacon: [1432],
  burgerbuns: [230, 60], couscous: [1889], raselhanout: [1223, 1.5] /* ≈ curry powder */, driedapricots: [175],
  harissa: [1232, 5] /* ≈ hot pepper paste */, bratwurst: [1417, 100], sauerkraut: [73], codfillet: [820],
  lambmince: [1444], feta: [3362], olives: [3221], pita: [2790, 70], oregano: [1228, 1.6], chorizo: [2996],
  saffron: [null, 0.025], mussels: [5326], prawns: [3320], redwine: [422], baconlardons: [1432], ham: [784], milk: [286],
  corncob: [57, 150], driedramen: [5397], peanutoil: [308, 4.5], stewingbeef: [1408], darksoysauce: [5470, 18.75],
  rockcandysugar: [377], carrot: [71], eggplant: [10, 300], sweetpotato: [671], mustard: [824, 15],
  worcestershiresauce: [5470, 15] /* ≈ soy sauce */, capers: [2402], peanutbutter: [455, 15], kidneybeans: [3184, 220],
  pumpkin: [682], cornmeal: [696], palmoil: [3451, 13.5], okra: [680], lambleg: [1443], attieke: [667] /* ≈ cassava */,
  beefsteak: [1404, 137], veal: [3016], raisins: [33], walnuts: [206], pigeonpeas: [5167, 250] /* ≈ black-eyed beans */,
  driedlime: [null, 6], baharat: [1223, 1.75] /* ≈ curry powder */, milletflour: [847], sweetcorn: [2900, 285],
  vineleaves: [null], groundcinnamon: [826, 1.8], nigellaseeds: [null, 2.25], driedanchovies: [3199], turnip: [5522, 150],
  chilipepper: [2524, 15], darkbeer: [3268], yeast: [1025, 3], favabeans: [62], freshdill: [5415], cloves: [828, 1.8],
  plantain: [665, 200], tuna: [1590], chickpeaflour: [118] /* ≈ dried peas */, berbere: [1223, 1.75] /* ≈ curry powder */,
  cassava: [667], pumpkinseeds: [2806], bulgur: [1015], pinenuts: [2176], barleyflour: [1890], desiccatedcoconut: [5497],
  rabbit: [109], kale: [959], rookworst: [324, 350], egusiseeds: [null], sumac: [null, 1.8], nutmeg: [825, 1.8],
  lingonberryjam: [445], beetroot: [12], fenugreek: [null, 1.75],
  oats: [213], banana: [151, 120], apple: [147, 160], granola: [2675], jam: [445], honey: [443], hagelslag: [1963],
  frozenberries: [157] /* ≈ blackberries */, cheeseslices: [2756, 19], hummus: [3207], mayonnaise: [451, 14],
  ricecakes: [1481, 10], ontbijtkoek: [240, 30],
  muesli: [2809], oranges: [171, 130], pears: [2748, 170], kiwis: [1056, 75], mandarins: [165, 70], grapes: [2750],
  crispbread: [1779, 15], darkchocolate: [432], popcorn: [630] /* ≈ popped, per gram about the same */, splitpeas: [686],
  bakerolls: [2795, 60], kroketten: [944, 80], krentenbollen: [2803, 60], augurken: [132], speculoospasta: [2489],
  ricotta: [3377], bakedbeans: [197, 415], cheddar: [725], smokedsalmon: [1096],
  salt: [841, 6], blackpepper: [823, 2.3], paprika: [1229, 2.3], cayenne: [1225, 1.8], groundturmeric: [null, 3],
  groundginger: [null, 1.8], garlicpowder: [null, 3], cuminseeds: [827, 2], mustardseeds: [null, 3.5], fennelseeds: [null, 2],
  caraway: [null, 2], bayleaves: [null, 0.2], driedrosemary: [1231, 1.2],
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
// ---------- Health scores ----------
// 1-5 per ingredient (Tally-and-Thyme-Roadmap.md, 6e.2): 5 superfood, 4 very
// healthy, 3 fine, 2 in moderation, 1 treat. Drafted from NEVO with
// tools/health-draft.js (Nutri-Score 2023 points, adjusted for ultra-processed
// foods and refined starch), then reviewed by hand; a score that differs from
// the draft says why. Recipe, meal and day scores are worked out from these
// (recipeHealth in planning.js).
const ING_HEALTH = {
  pasta: 3, rice: 3, garlic: 5, spinach: 5, broccoli: 5, blackbeans: 5, cheese: 2, onion: 4, lime: 4, salsa: 3,
  eggs: 4, frozenveg: 4, tomatoes: 4, chickpeas: 5, coconutmilk: 2, beef: 3, bread: 4, pepper: 4, bamiveg: 4,
  wokoil: 3, vegchicken: 3, cassavecrackers: 1, tomatopuree: 4, passata: 4, beefmeatballs: 2, vermicelli: 3,
  wholewheatflour: 4, almondflour: 5, quark: 4, leek: 4, courgette: 4, italianherbs: 5, smokedpaprika: 5,
  goatcheese: 2, cherrytomatoes: 4, sunfloweroil: 3, ginger: 4, shallot: 4, celery: 4, mihoen: 3,
  adjumapepper: 4, friedonions: 1, freshturmeric: 4, groundcumin: 4, chiliflakes: 4, eggnoodles: 3,
  freshcilantro: 5, edamame: 5, pointedcabbage: 4, ricenoodles: 3, sesameoil: 3, tofu: 4, fivespice: 4,
  veganmince: 3, pastaveg: 4, freshbasil: 5, wholewheatmacaroni: 4, mozzarella: 2, freshthyme: 5, gruyere: 2,
  shoarmastrips: 2, goudacheese: 2, cucumber: 4, freshtomato: 4, iceberglettuce: 4, garlicsauce: 1, lemon: 4,
  tahini: 4, pistachiopaste: 5, puffpastry: 1, pistachios: 5, balsamicglaze: 2, quinoa: 4, hazelnuts: 5,
  freshparsley: 5, rucola: 5, wholewheatpenne: 4, peas: 5, whitebeans: 5, driedthyme: 5, penne: 3, spaghetti: 3,
  mushroommix: 4, chestnutmushrooms: 4, paneer: 2, garammasala: 4, currypowder: 4, redlentils: 5,
  plainyogurt: 4, cookingcream: 2, cauliflower: 4, beansprouts: 4, cinnamonstick: 4, freshmint: 5, ricepaper: 3,
  cornstarch: 3, springonion: 4, dumplingwrappers: 3, misopaste: 2, gochugaru: 4, sesameseeds: 5, kimchi: 4,
  tempeh: 5, enchiladasauce: 2, jalapenos: 4, sourcream: 2, avocado: 4, bacon: 2, burgerbuns: 2, couscous: 3,
  raselhanout: 4, driedapricots: 3, sauerkraut: 4, lambmince: 3, olives: 3, pita: 3, oregano: 4, prawns: 4,
  baconlardons: 2, ham: 2, corncob: 4, driedramen: 1, peanutoil: 3, carrot: 4, eggplant: 4, sweetpotato: 4,
  mustard: 2, capers: 2, peanutbutter: 4, kidneybeans: 5, pumpkin: 4, palmoil: 2, lambleg: 3, walnuts: 5,
  pigeonpeas: 5, baharat: 4, milletflour: 4, sweetcorn: 4, groundcinnamon: 4, turnip: 4, chilipepper: 4,
  yeast: 4, favabeans: 5, freshdill: 5, cloves: 4, tuna: 4, chickpeaflour: 5, berbere: 4, pumpkinseeds: 5,
  barleyflour: 4, desiccatedcoconut: 2, rabbit: 4, kale: 5, lingonberryjam: 2, beetroot: 4, banana: 4, apple: 4,
  jam: 2, hagelslag: 1, cheeseslices: 2, mayonnaise: 1, ricecakes: 3, ontbijtkoek: 1, muesli: 4, oranges: 4,
  pears: 4, kiwis: 4, mandarins: 4, grapes: 4, crispbread: 4, popcorn: 4, splitpeas: 5, kroketten: 1,
  speculoospasta: 1, ricotta: 3, bakedbeans: 3, cheddar: 2,
  blackpepper: 4, paprika: 5, cayenne: 4, cuminseeds: 4, driedrosemary: 4,
  // Differ from the draft:
  butter: [2, "natural fat with vitamin A, not processed (scale: butter 2)"],
  parmesan: [2, "cheese: salt and saturated fat, but protein and calcium (scale: cheese 2)"],
  chicken: [3, "thighs with skin: more saturated fat than breast (4)"],
  soy: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  tortillas: [3, "scale: tortillas 3"],
  potatoes: [3, "scale: potatoes 3"],
  oliveoil: [4, "healthy fats despite the calories (scale: olive oil 4)"],
  bamikruiden: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  woknoodles: [3, "refined wheat noodles, like pasta (3)"],
  peanutsauce: [2, "peanuts in it, but sugary and salty"],
  soepgroente: [4, "everyday vegetable (scale: most vegetables 4)"],
  chickenstock: [2, "scale: stock cubes 2"],
  lemongrass: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  allspice: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  ketjapmanis: [2, "sugary and salty sauce (scale: sugar and soy sauce 2)"],
  ketjapasin: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  minifries: [2, "pre-fried in oil (scale: in moderation)"],
  groundcoriander: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  groundcardamom: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  boksoy: [5, "a leafy green, like spinach and kale"],
  fishsauce: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  sugar: [2, "scale: white sugar 2 (sweets are 1)"],
  creamcheesespread: [2, "fresh cheese, high in saturated fat (scale: cheese and cream 2)"],
  parbakedbaguette: [3, "white bread (scale: 3)"],
  wheatflour: [3, "white flour, refined like white bread (3)"],
  beefstockcube: [2, "scale: stock cubes 2"],
  cognac: [1, "spirits: alcohol and no nutrients"],
  frenchfries: [2, "pre-fried in oil (scale: in moderation)"],
  salmon: [5, "oily fish: omega-3 fats (scale: salmon 5)"],
  greenbeans: [4, "everyday vegetable (scale: most vegetables 4)"],
  beeftartare: [3, "red meat (scale: lean mince 3)"],
  cottagecheese: [4, "low-fat, high-protein fresh cheese, like quark (4)"],
  pesto: [2, "basil, oil, nuts and cheese: fatty and salty, but not empty (scale: in moderation)"],
  plantcookingcream: [2, "a cream substitute of oil and additives (scale: cream 2)"],
  veganstockcube: [2, "scale: stock cubes 2"],
  nutritionalyeast: [4, "no NEVO data: protein and B vitamins, scored by hand"],
  beefstockliquid: [3, "stock: mostly water, its salt counts through the recipe's salt"],
  chickenstockliquid: [3, "stock: mostly water, its salt counts through the recipe's salt"],
  naan: [3, "white bread (scale: 3)"],
  thairedcurrypaste: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  thaigreencurrypaste: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  peanuts: [4, "protein, fibre and unsaturated fats; roasted, so not 5"],
  tamarindpaste: [4, "fruit pulp, not a refined starch"],
  staranise: [4, "a spice, scored like the others"],
  pork: [3, "fatty cut (shoulder or belly); red meat (scale: lean mince 3)"],
  hoisinsauce: [2, "sugary and salty sauce (scale: sugar and soy sauce 2)"],
  oystersauce: [2, "sugary and salty sauce (scale: sugar and soy sauce 2)"],
  cashews: [5, "unsalted nuts and seeds (scale: 5)"],
  mirin: [2, "sweet rice wine: sugar and alcohol, no NEVO data"],
  ricevinegar: [3, "a condiment with hardly any nutrients"],
  panko: [3, "white breadcrumbs, like white bread (3)"],
  dashigranules: [2, "scale: stock cubes 2"],
  teriyakisauce: [2, "sugary and salty sauce (scale: sugar and soy sauce 2)"],
  nori: [4, "seaweed: iodine, vitamins and protein, eaten a few grams at a time"],
  gochujang: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  sambaloelek: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  tacoseasoning: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  refriedbeans: [4, "beans mashed with fat and salt: a step below whole beans (5)"],
  bbqsauce: [2, "sugary and salty sauce (scale: sugar and soy sauce 2)"],
  breadcrumbs: [3, "white breadcrumbs, like white bread (3)"],
  harissa: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  bratwurst: [2, "scale: sausages 2"],
  codfillet: [4, "white fish (scale: 4)"],
  feta: [2, "cheese: salt and saturated fat, but protein and calcium (scale: cheese 2)"],
  chorizo: [2, "scale: sausages 2"],
  saffron: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  mussels: [5, "very nutrient dense: B12, iron, selenium and omega-3"],
  redwine: [3, "a cooking liquid: mostly water, the alcohol cooks off"],
  milk: [3, "scale: milk 3 (drinks have no Nutri-Score draft here)"],
  stewingbeef: [3, "red meat (scale: lean mince 3)"],
  darksoysauce: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  rockcandysugar: [2, "scale: white sugar 2 (sweets are 1)"],
  worcestershiresauce: [2, "salty seasoning (scale: soy sauce and stock cubes 2)"],
  cornmeal: [3, "refined maize flour, like white flour (3)"],
  okra: [4, "everyday vegetable (scale: most vegetables 4)"],
  attieke: [3, "a plain starchy staple (scale: potatoes 3)"],
  beefsteak: [3, "red meat (scale: lean mince 3)"],
  veal: [3, "red meat (scale: lean mince 3)"],
  raisins: [3, "dried fruit: concentrated sugar, but fibre and minerals"],
  driedlime: [4, "dried fruit used as a spice, no NEVO data; scored by hand"],
  vineleaves: [4, "leaves in brine, no NEVO data: a vegetable, a little salty"],
  nigellaseeds: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  driedanchovies: [3, "dried and salted: far saltier than the raw fish NEVO lists"],
  darkbeer: [3, "a cooking liquid: mostly water, the alcohol cooks off"],
  plantain: [3, "a plain starchy staple (scale: potatoes 3)"],
  cassava: [3, "a plain starchy staple (scale: potatoes 3)"],
  bulgur: [4, "whole grain (scale: oats and brown rice 4)"],
  pinenuts: [5, "unsalted nuts and seeds (scale: 5)"],
  rookworst: [2, "scale: sausages 2"],
  egusiseeds: [5, "no NEVO data; unsalted nuts and seeds (scale: 5)"],
  sumac: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  nutmeg: [4, "a spice: fatty per 100 g, but used by the pinch"],
  fenugreek: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  oats: [4, "whole grain (scale: oats and brown rice 4)"],
  granola: [2, "sweetened and baked in oil"],
  honey: [2, "scale: white sugar 2 (sweets are 1)"],
  frozenberries: [5, "berries (scale: 5)"],
  hummus: [4, "chickpeas, tahini and olive oil"],
  darkchocolate: [2, "70% cocoa: fibre, iron and magnesium, less sugar than milk chocolate"],
  bakerolls: [3, "white bread (scale: 3)"],
  krentenbollen: [2, "white bun with currants: some sugar, not a treat"],
  augurken: [3, "pickled in sugar and vinegar"],
  smokedsalmon: [3, "oily fish, but very salty"],
  salt: [2, "in moderation (scale: salty seasonings 2); what it does counts through the recipe salt rule"],
  groundturmeric: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  groundginger: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  garlicpowder: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  mustardseeds: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  fennelseeds: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  caraway: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
  bayleaves: [4, "spice or herb, no NEVO data; scored by hand like the other spices"],
};

const RECIPES = [
  { id: "pasta-spinach", name: "Garlic Butter Pasta with Spinach", effort: "quick", time: "15 min",
    format: "pasta", protein: "none", carb: "pasta",
    calories: 480, tags: ["italian", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Cook the pasta in boiling water with ½ tsp salt until al dente; drain, reserving a splash of the cooking water.",
      "Melt the butter in the same pot over medium heat and add the garlic; cook for 1 minute until fragrant, don't let it brown.",
      "Add the spinach and stir until just wilted, about 2 minutes.",
      "Return the pasta to the pot with a splash of the cooking water and toss to coat.",
      "Stir in the parmesan, season with ¼ tsp black pepper, and serve immediately."
    ],
    use: [["pasta",300],["garlic",3],["butter",30],["spinach",150],["parmesan",30],["salt",0.5],["blackpepper",0.25]] },
  { id: "chicken-rice", name: "Chicken & Rice Bowl", effort: "moderate", time: "35 min",
    group: "chicken-stir-fry-rice", format: "stir-fry", protein: "chicken", carb: "rice",
    calories: 650, tags: ["asian"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Season the chicken thighs with ¼ tsp black pepper and pan-fry in a splash of oil over medium-high heat, about 6-7 minutes per side, until cooked through.",
      "Slice the chicken and set aside.",
      "In the same pan, add the garlic and broccoli florets with a splash of water; cover and steam-fry for 4-5 minutes until tender-crisp.",
      "Stir in the soy sauce, then serve over the rice topped with the sliced chicken."
    ],
    use: [["chicken",450],["rice",250],["garlic",2],["soy",30],["broccoli",200],["blackpepper",0.25]] },
  { id: "bean-tacos", name: "Black Bean Tacos", effort: "quick", time: "15 min",
    group: "filled-tortillas", format: "wrap", protein: "beans", carb: "tortilla",
    calories: 460, tags: ["mexican", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Warm the tortillas in a dry pan or microwave.",
      "Heat the black beans in a small pan with a splash of water until warmed through, lightly mashing some for texture.",
      "Dice the onion and season the beans with 1 tsp ground cumin and ¼ tsp black pepper.",
      "Fill each tortilla with beans, cheese, and salsa.",
      "Squeeze over lime juice just before serving."
    ],
    use: [["tortillas",6],["blackbeans",1],["cheese",80],["onion",1],["lime",1],["salsa",100],["groundcumin",0.33],["blackpepper",0.25]] },
  { id: "veg-fried-rice", name: "Veggie Fried Rice", effort: "quick", time: "20 min",
    group: "fried-rice", format: "rice-dish", protein: "egg", carb: "rice",
    calories: 500, tags: ["asian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the rice ahead of time and let it cool (day-old rice fries best).",
      "Heat a splash of oil in a wok or large pan over high heat and scramble the eggs; remove and set aside.",
      "Add the garlic and frozen mixed vegetables to the pan and stir-fry for 2-3 minutes.",
      "Add the rice, breaking up any clumps, and stir-fry for 3-4 minutes.",
      "Return the egg to the pan, stir in the soy sauce and ¼ tsp black pepper, and toss everything together."
    ],
    use: [["rice",300],["eggs",3],["frozenveg",300],["soy",30],["garlic",2],["blackpepper",0.25]] },
  { id: "baked-chicken-potato", name: "Baked Chicken Thighs with Potatoes", effort: "moderate", time: "40 min",
    format: "grill", protein: "chicken", carb: "potato",
    calories: 700, tags: ["dutch", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 200°C.",
      "Cut the potatoes into chunks and toss with the onion, garlic, olive oil, ¾ tsp salt, ½ tsp black pepper, 1 tsp paprika and 1 tsp dried rosemary on a baking tray.",
      "Nestle the chicken thighs among the potatoes, skin side up.",
      "Roast for 35-40 minutes, until the chicken is cooked through and the potatoes are golden.",
      "Let rest for a few minutes before serving."
    ],
    use: [["chicken",600],["potatoes",700],["onion",1],["garlic",3],["oliveoil",2],["salt",0.75],["blackpepper",0.5],["paprika",1],["driedrosemary",1]] },
  { id: "spaghetti-marinara", name: "Spaghetti Marinara", effort: "quick", time: "20 min",
    format: "pasta", protein: "none", carb: "pasta",
    calories: 435, tags: ["italian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the pasta in boiling water with ½ tsp salt until al dente; drain.",
      "Meanwhile, heat a little oil in a pan and soften the onion and garlic for 3-4 minutes.",
      "Add the canned tomatoes and 1 tsp dried oregano, breaking them up, and simmer for 10-12 minutes until thickened.",
      "Season with ¼ tsp black pepper, toss through the drained pasta.",
      "Top with grated parmesan to serve."
    ],
    use: [["pasta",300],["tomatoes",1],["garlic",2],["onion",1],["parmesan",30],["salt",0.5],["blackpepper",0.25],["oregano",1]] },
  { id: "chickpea-curry", name: "Chickpea Curry", effort: "moderate", time: "35 min",
    group: "chickpea-curry", format: "curry", protein: "chickpeas", carb: "rice",
    calories: 690, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil in a pan and soften the onion and garlic for 3-4 minutes, then stir in 1 tbsp curry powder and 1 tsp ground cumin for 1 minute.",
      "Add the canned tomatoes and simmer for 5 minutes.",
      "Stir in the chickpeas and coconut milk, and simmer for 10-15 minutes until thickened.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Season the curry with ¾ tsp salt and ¼ tsp black pepper and serve over the rice."
    ],
    use: [["chickpeas",1],["tomatoes",1],["onion",1],["garlic",2],["coconutmilk",1],["rice",250],["currypowder",1],["groundcumin",0.33],["salt",0.75],["blackpepper",0.25]] },
  { id: "beef-tacos", name: "Beef Tacos", effort: "quick", time: "20 min",
    group: "filled-tortillas", format: "wrap", protein: "beef", carb: "tortilla",
    calories: 685, tags: ["mexican"], mealPrep: false,
    steps: [
      "Warm the tortillas in a dry pan or microwave.",
      "Brown the ground beef in a hot pan, breaking it up as it cooks, about 6-8 minutes.",
      "Dice the onion and stir half through the beef; season with 1 tsp ground cumin, 1 tsp paprika and ¼ tsp black pepper.",
      "Fill the tortillas with the beef, cheese, and salsa.",
      "Top with the remaining raw onion."
    ],
    use: [["beef",400],["tortillas",6],["onion",1],["cheese",80],["salsa",100],["groundcumin",0.33],["paprika",1],["blackpepper",0.25]] },
  { id: "potato-egg-skillet", name: "Potato & Egg Skillet", effort: "quick", time: "20 min",
    meals: ["breakfast", "lunch", "dinner"], group: "potato-egg", format: "egg-dish", protein: "egg", carb: "potato",
    calories: 365, tags: ["vegetarian", "cheap", "lunchbox"], mealPrep: false,
    steps: [
      "Dice the potatoes small and parboil for 5 minutes; drain well.",
      "Heat a little oil in a pan and fry the potatoes with the onion until golden, about 10 minutes.",
      "Whisk the eggs and pour over the potatoes; cook over low heat until nearly set.",
      "Sprinkle over the cheese and cover until melted.",
      "Season with ½ tsp salt, ¼ tsp black pepper and ½ tsp paprika and serve straight from the pan."
    ],
    use: [["potatoes",500],["eggs",4],["onion",1],["cheese",80],["salt",0.5],["blackpepper",0.25],["paprika",0.5]] },
  { id: "chicken-stir-fry", name: "Chicken Stir Fry", effort: "moderate", time: "30 min",
    group: "chicken-stir-fry-rice", format: "stir-fry", protein: "chicken", carb: "rice",
    calories: 670, tags: ["asian"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Cut the chicken into strips and stir-fry in a hot, oiled pan for 5-6 minutes until cooked through; set aside.",
      "Add the broccoli and pepper to the pan with a splash of water; stir-fry for 3-4 minutes until tender-crisp.",
      "Add the garlic and return the chicken to the pan.",
      "Stir in the soy sauce and serve over the rice."
    ],
    use: [["chicken",450],["broccoli",250],["pepper",1],["soy",30],["garlic",2],["rice",250]] },
  { id: "bean-quesadillas", name: "Bean & Cheese Quesadillas", effort: "quick", time: "15 min",
    meals: ["lunch", "dinner"], group: "filled-tortillas", format: "wrap", protein: "beans", carb: "tortilla",
    calories: 475, tags: ["mexican", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Mash the black beans lightly with a fork and season with 1 tsp ground cumin and ¼ tsp black pepper.",
      "Dice the onion finely.",
      "Spread beans, cheese, and onion over half of each tortilla; fold over.",
      "Dry-fry each quesadilla in a hot pan for 2-3 minutes per side until golden and the cheese has melted.",
      "Cut into wedges and serve."
    ],
    use: [["tortillas",6],["blackbeans",1],["cheese",100],["onion",1],["groundcumin",0.33],["blackpepper",0.25]] },
  { id: "tomato-soup-grilled-cheese", name: "Tomato Basil Soup with Grilled Cheese", effort: "moderate", time: "30 min",
    meals: ["lunch", "dinner"], group: "tomato-soup", format: "soup", protein: "cheese", carb: "bread",
    calories: 465, tags: ["dutch", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil in a pot and soften the onion and garlic for 3-4 minutes.",
      "Add the canned tomatoes, 1 tsp dried Italian herbs and a splash of water; simmer for 15 minutes.",
      "Blend the soup smooth with a stick blender and season with ¼ tsp salt and ¼ tsp black pepper.",
      "Meanwhile, butter the bread and make grilled cheese sandwiches in a hot pan, pressing until golden on both sides and the cheese has melted.",
      "Serve the soup with the grilled cheese cut into triangles for dipping."
    ],
    use: [["tomatoes",2],["onion",1],["garlic",2],["bread",6],["cheese",100],["butter",20],["italianherbs",0.33],["salt",0.25],["blackpepper",0.25]] },
  { id: "beef-potato-hash", name: "Ground Beef & Potato Hash", effort: "moderate", time: "35 min",
    format: "potato-plate", protein: "beef", carb: "potato",
    calories: 525, tags: ["cheap"], mealPrep: true,
    steps: [
      "Dice the potatoes small and parboil for 5 minutes; drain.",
      "Brown the ground beef in a hot pan, breaking it up, about 5 minutes.",
      "Add the onion, pepper, garlic and 1 tsp smoked paprika; cook for 3-4 minutes.",
      "Stir in the potatoes and fry, stirring occasionally, until everything is golden and cooked through, about 10 minutes.",
      "Season with ¾ tsp salt and ½ tsp black pepper and serve."
    ],
    use: [["beef",400],["potatoes",600],["onion",1],["pepper",1],["garlic",2],["smokedpaprika",1],["salt",0.75],["blackpepper",0.5]] },
  { id: "chickpea-salad", name: "Chickpea Salad Bowls", effort: "quick", time: "15 min",
    meals: ["lunch", "dinner"], format: "salad", protein: "chickpeas", carb: "none",
    calories: 320, tags: ["vegetarian", "cheap", "lunchbox", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Drain and rinse the chickpeas.",
      "Dice the pepper and roughly chop the spinach.",
      "Toss the chickpeas, pepper, and spinach together with the olive oil.",
      "Squeeze over the lime juice and season with ½ tsp salt and ¼ tsp black pepper.",
      "Divide between bowls."
    ],
    use: [["chickpeas",1],["spinach",150],["pepper",1],["lime",1],["oliveoil",2],["salt",0.5],["blackpepper",0.25]] },
  { id: "broccoli-cheddar-rice", name: "Broccoli Cheddar Rice Bowl", effort: "quick", time: "20 min",
    format: "bowl", protein: "cheese", carb: "rice",
    calories: 510, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Steam or boil the broccoli florets for 4-5 minutes until tender.",
      "Melt the butter in a pan and soften the garlic for 1 minute.",
      "Stir in the rice, broccoli, and cheese until the cheese melts through.",
      "Season with ½ tsp salt and ¼ tsp black pepper and serve."
    ],
    use: [["rice",250],["broccoli",250],["cheese",100],["garlic",2],["butter",20],["salt",0.5],["blackpepper",0.25]] },
  { id: "chicken-quesadillas", name: "Chicken Quesadillas", effort: "quick", time: "20 min",
    group: "filled-tortillas", format: "wrap", protein: "chicken", carb: "tortilla",
    calories: 690, tags: ["mexican", "cheap"], mealPrep: false,
    steps: [
      "Cut the chicken into small pieces and pan-fry with 1 tsp ground cumin, 1 tsp paprika and ¼ tsp salt until cooked through, about 6-7 minutes.",
      "Dice the onion finely.",
      "Spread chicken, cheese, and onion over half of each tortilla; fold over.",
      "Dry-fry each quesadilla for 2-3 minutes per side until golden and the cheese has melted.",
      "Cut into wedges and serve."
    ],
    use: [["chicken",450],["tortillas",6],["cheese",100],["onion",1],["groundcumin",0.33],["paprika",1],["salt",0.25]] },
  { id: "coconut-chickpea-spinach", name: "Coconut Curry Chickpea & Spinach", effort: "moderate", time: "30 min",
    group: "chickpea-curry", format: "curry", protein: "chickpeas", carb: "rice",
    calories: 700, tags: ["vegetarian", "asian"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion and garlic for 3-4 minutes, then stir in 1 tbsp curry powder for 1 minute.",
      "Stir in the chickpeas and coconut milk; simmer for 10 minutes.",
      "Add the spinach and stir until wilted.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Season the curry with ¾ tsp salt and ¼ tsp black pepper and serve over the rice."
    ],
    use: [["chickpeas",1],["coconutmilk",1],["spinach",150],["garlic",2],["onion",1],["rice",250],["currypowder",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "bami-pindasaus-noedels", name: "Noodles with Peanut Sauce & Vegetarian Chicken",
    format: "noodles", protein: "meat-sub", carb: "noodles",
    effort: "quick", time: "15 min", calories: 785, tags: ["asian"], mealPrep: false,
    steps: [
      "Prepare the wok noodles according to the package instructions and drain.",
      "Heat the wok oil in a wok over high heat and stir-fry the vegetarian chicken pieces with the bami vegetable mix for 4-5 minutes.",
      "Stir in the bami spice mix and cook for another minute.",
      "Add the drained noodles and toss everything together.",
      "Serve with the peanut sauce spooned over and the cassava crackers alongside."
    ],
    use: [["bamiveg",675],["wokoil",1],["vegchicken",120],["bamikruiden",17],["woknoodles",190],["peanutsauce",300],["cassavecrackers",56]] },

  { id: "tomatensoep", name: "Tomato Soup with Meatballs & Vermicelli",
    group: "tomato-soup", format: "soup", protein: "beef", carb: "pasta",
    effort: "moderate", time: "35 min", calories: 680, tags: ["dutch"], mealPrep: true,
    steps: [
      "Heat the olive oil in a soup pot and fry the soup vegetable mix on high heat for 3 minutes; add the tomato puree and fry another 3 minutes.",
      "Crumble in the stock cube and add the passata and boiling water; bring to the boil and simmer for 15 minutes, covered, stirring occasionally.",
      "Blend the soup smooth with a stick blender.",
      "Add the meatballs and vermicelli and cook for another 10 minutes.",
      "Season with ¼ tsp black pepper and serve."
    ],
    use: [["oliveoil",3],["soepgroente",300],["tomatopuree",105],["chickenstock",1],["passata",518],["beefmeatballs",188],["vermicelli",225],["blackpepper",0.25]] },

  { id: "gezonde-quiche", name: "Healthy Mediterranean Quiche",
    meals: ["lunch", "dinner"], group: "quiche", format: "pie", protein: "egg", carb: "pastry",
    effort: "moderate", time: "80 min", calories: 690, tags: ["mediterranean", "lunchbox"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C and line a springform tin with baking paper.",
      "Mix the wholewheat flour, almond flour, half the olive oil, and 120g of the quark into a smooth dough; press into the tin and up the sides, prick the base with a fork, and pre-bake for 15 minutes.",
      "Meanwhile, dice the onion, leek, pepper, and courgette; soften in the remaining oil with the garlic, Italian herbs, and smoked paprika for 5-6 minutes.",
      "Whisk the eggs with the remaining quark and season with ½ tsp salt and ¼ tsp black pepper; stir through the cooked vegetables and crumble in the goat cheese.",
      "Pour into the pre-baked crust, top with the cherry tomatoes, and bake for 30-35 minutes until set and golden."
    ],
    use: [["wholewheatflour",94],["almondflour",56],["oliveoil",3],["quark",165],["onion",1],["leek",1],["pepper",1],["garlic",2],["courgette",1],["italianherbs",1],["smokedpaprika",1],["eggs",5],["goatcheese",225],["cherrytomatoes",188],["salt",0.5],["blackpepper",0.25]] },

  { id: "saotosoep", name: "Saoto Soup (Surinamese Chicken Soup)",
    format: "soup", protein: "chicken", carb: "rice",
    effort: "moderate", time: "100 min", calories: 550, tags: ["surinamese"], mealPrep: true, // kcal not published by source, estimated
    steps: [
      "Heat oil in a pan and fry the chicken thighs on medium-high heat for about 6 minutes until golden.",
      "Transfer the chicken to a soup pot and add the chicken stock.",
      "Thinly slice the ginger, roughly chop the shallots, and bruise the lemongrass with the back of a knife; add these with the allspice and half the celery to the pot and bring to the boil.",
      "Simmer gently, half-covered, for 1½ hours, until the chicken is very tender; shred the chicken and return it to the pot.",
      "Meanwhile, cook the rice and boil the eggs; soak the mihoen in hot water until soft.",
      "Serve the soup ladled over rice and mihoen, topped with egg, mini fries, fried onions, and a splash each of ketjap manis and ketjap asin, with adjuma pepper on the side."
    ],
    use: [["sunfloweroil",30],["chicken",300],["chickenstockliquid",600],["ginger",38],["shallot",2],["lemongrass",2],["allspice",2],["celery",30],["rice",113],["eggs",3],["mihoen",38],["adjumapepper",0.5],["ketjapmanis",45],["ketjapasin",30],["minifries",113],["friedonions",38]] },

  { id: "makkelijke-groentesoep", name: "Easy Vegetable Soup",
    format: "soup", protein: "beef", carb: "none",
    effort: "quick", time: "35 min", calories: 360, tags: ["dutch", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Heat the olive oil in a soup pot on high heat and fry the soup vegetable mix for 5 minutes.",
      "Pour in the beef stock, add 1 bay leaf and bring to the boil.",
      "Simmer gently, covered, for 30 minutes.",
      "Add the meatballs for the final 10 minutes of cooking.",
      "Season with ¼ tsp black pepper and serve."
    ],
    use: [["oliveoil",2],["soepgroente",600],["beefstockliquid",255],["beefmeatballs",188],["bayleaves",1],["blackpepper",0.25]] },

  { id: "thaise-noedelsoep", name: "Thai-style Noodle Soup",
    group: "coconut-noodle-soup", format: "soup", protein: "chicken", carb: "noodles",
    effort: "quick", time: "15 min", calories: 470, tags: ["asian"], mealPrep: false,
    steps: [
      "Cut the chicken into strips. Heat the sunflower oil in a soup pot and stir-fry the chicken for 2 minutes.",
      "Peel and finely chop the ginger and turmeric, and add with the shallots, coriander, cumin, cardamom, and chili flakes; stir-fry for 1 minute more.",
      "Add the coconut milk and enough water to make a soup; bring to the boil and simmer for 5 minutes.",
      "Break the egg noodles into the pot and cook according to the package time; add the bok choy for the final 2 minutes.",
      "Squeeze in the lime juice and stir through the fish sauce, sugar, and cilantro; season with ¼ tsp black pepper."
    ],
    use: [["ginger",30],["freshturmeric",23],["shallot",4],["groundcoriander",1],["groundcumin",1],["groundcardamom",1],["chiliflakes",2],["chicken",225],["sunfloweroil",34],["coconutmilk",1],["eggnoodles",188],["boksoy",2],["lime",1],["freshcilantro",11],["soy",22.5],["fishsauce",1.5],["sugar",1],["blackpepper",0.25]] },

  { id: "mealprep-tofu-noedels", name: "Mealprep Noodles with 5-Spice Tofu & Edamame",
    meals: ["lunch", "dinner"], format: "noodles", protein: "tofu", carb: "noodles",
    effort: "moderate", time: "50 min", calories: 630, tags: ["asian", "lunchbox"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C. Cut the pointed cabbage into quarters, remove the core, and slice into strips; slice the onion into half rings. Toss both with a quarter of the sunflower oil, ½ tsp salt and ¼ tsp black pepper, spread on a lined baking tray, and roast for 35 minutes, stirring halfway.",
      "Meanwhile, prepare the rice noodles according to the package instructions, rinse under cold water, and toss with the sesame oil.",
      "Crumble the tofu and pat dry. Heat the remaining oil in a wok and fry the tofu over medium-high heat for about 20 minutes until crisp, stirring in the five-spice seasoning after 10 minutes.",
      "Let the tofu and roasted vegetables cool.",
      "Divide the noodles, tofu, roasted vegetables, and edamame between airtight containers; keeps in the fridge for up to 3 days and can be eaten cold or reheated."
    ],
    use: [["edamame",150],["pointedcabbage",500],["onion",2],["sunfloweroil",30],["ricenoodles",175],["sesameoil",1],["tofu",400],["fivespice",0.5],["salt",0.5],["blackpepper",0.25]] },

  { id: "macaronischotel-mozzarella", name: "Macaroni Bake with Mozzarella & Vegetables",
    format: "bake", protein: "meat-sub", carb: "pasta",
    effort: "moderate", time: "55 min", calories: 670, tags: ["cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C. Slice the onion into thin half rings; heat the olive oil in a pan and fry the onion for 5-7 minutes.",
      "Add the plant-based mince and diced mixed vegetables and fry for 5 minutes.",
      "Add the canned tomatoes and a splash of water; bring to the boil and simmer for 10 minutes.",
      "Stir in the uncooked macaroni, cream cheese spread, and basil; season with 1 tsp dried oregano and ¼ tsp black pepper and transfer to a baking dish.",
      "Tear the mozzarella over the top, cover with foil, and bake for 25 minutes; remove the foil and bake for a further 5 minutes until golden."
    ],
    use: [["onion",2],["oliveoil",3],["veganmince",131],["pastaveg",338],["tomatoes",2],["freshbasil",8],["wholewheatmacaroni",225],["creamcheesespread",75],["mozzarella",150],["oregano",1],["blackpepper",0.25]] },

  { id: "franse-uiensoep", name: "French Onion Soup",
    format: "soup", protein: "cheese", carb: "bread",
    effort: "moderate", time: "60 min", calories: 380, tags: ["french", "fancy"], mealPrep: true,
    steps: [
      "Slice the onions into thin half rings. Melt the butter in a large, heavy-bottomed pot and caramelize the onions over medium-high heat for 30 minutes, stirring regularly.",
      "Sprinkle over the flour, season with ¼ tsp black pepper, and cook for 3 minutes, stirring.",
      "Dissolve the stock cubes in boiling water and add to the pot with the cognac, thyme leaves and 1 bay leaf; bring to the boil.",
      "Simmer gently for 20 minutes.",
      "Slice the baguette diagonally, grill until golden, and float a slice in each bowl topped with the gruyère; grill briefly until the cheese melts."
    ],
    use: [["parbakedbaguette",1],["onion",6],["butter",38],["wheatflour",2],["beefstockcube",2],["cognac",3],["freshthyme",3],["gruyere",113],["bayleaves",1],["blackpepper",0.25]] },

  { id: "patatje-kapsalon", name: "Kapsalon (Fries, Shoarma & Cheese)",
    format: "fried", protein: "pork", carb: "potato",
    effort: "moderate", time: "45 min", calories: 675, tags: ["dutch"], mealPrep: false,
    steps: [
      "Bake the fries according to the package instructions until golden and crisp.",
      "Meanwhile, fry the shoarma strips in a hot, dry pan for 6-8 minutes until crisp at the edges.",
      "Layer the fries in an oven dish, top with the shoarma, and scatter over the gouda.",
      "Grill under a hot oven grill for a few minutes until the cheese melts.",
      "Top with the sliced cucumber, tomato, and iceberg lettuce, and finish with the garlic sauce."
    ],
    use: [["frenchfries",525],["shoarmastrips",375],["goudacheese",75],["cucumber",0.5],["freshtomato",2],["iceberglettuce",75],["garlicsauce",75]] },

  { id: "upside-down-preitaart", name: "Upside-Down Leek Tart",
    meals: ["lunch", "dinner"], format: "pie", protein: "cheese", carb: "pastry",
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
    format: "bowl", protein: "fish", carb: "grain",
    effort: "moderate", time: "30 min", calories: 660, tags: ["fancy"], mealPrep: false,
    steps: [
      "Cook the quinoa according to the package instructions.",
      "Toast the hazelnuts in a dry pan for 2-3 minutes until fragrant; roughly chop.",
      "Slice the courgette and grill in a hot griddle pan with a little olive oil, a few minutes per side, until charred and tender.",
      "Season the salmon with ½ tsp salt and ¼ tsp black pepper and pan-fry or grill for about 6 minutes total, until just cooked through and flaking.",
      "Divide the quinoa, courgette, rucola, and garlic between bowls, top with the flaked salmon and hazelnuts, and finish with lemon juice and a drizzle of olive oil."
    ],
    use: [["quinoa",225],["hazelnuts",30],["courgette",2],["oliveoil",2],["salmon",230],["garlic",1],["freshparsley",4],["lemon",1],["rucola",75],["salt",0.5],["blackpepper",0.25]] },

  { id: "green-goddess-pasta", name: "Green Goddess Pasta",
    format: "pasta", protein: "beans", carb: "pasta",
    effort: "quick", time: "25 min", calories: 520, tags: ["cheap", "high-volume-low-cal"], mealPrep: false,
    steps: [
      "Cook the pasta according to the package instructions; drain, reserving a cup of the cooking water.",
      "Cook the peas and green beans for 4-5 minutes until tender; drain.",
      "Heat a little of the olive oil and soften the onion for 2 minutes, add the garlic for another minute, then add the spinach in batches and let it wilt.",
      "Blend the spinach mixture with the cream cheese spread, half the peas and beans, the basil, lemon juice, and chili flakes into a smooth sauce, loosening with the reserved cooking water as needed.",
      "Toss the sauce through the pasta with the remaining peas and beans and the white beans; warm through for 2-3 minutes and season with ½ tsp salt and ¼ tsp black pepper."
    ],
    use: [["wholewheatpenne",225],["greenbeans",263],["peas",263],["onion",1],["garlic",2],["oliveoil",2],["spinach",150],["lemon",0.5],["whitebeans",1],["freshbasil",17],["creamcheesespread",75],["chiliflakes",1],["salt",0.5],["blackpepper",0.25]] },

  { id: "penne-gehaktballetjes-broccoli", name: "Penne with Meatballs & Broccoli Sauce",
    format: "pasta", protein: "beef", carb: "pasta",
    effort: "quick", time: "25 min", calories: 615, tags: ["cheap"], mealPrep: true,
    steps: [
      "Zest and juice the lemon; mix the beef tartare with the lemon zest, half the cottage cheese, thyme, ½ tsp salt and ¼ tsp black pepper, and roll into small meatballs.",
      "Heat a little olive oil and fry the meatballs for about 10 minutes until browned and cooked through.",
      "Meanwhile, cook the penne according to the package instructions.",
      "Boil the broccoli florets (and peeled, chopped stalk) for 5 minutes until tender; drain, reserving the cooking water, then blend the broccoli with the reserved water and lemon juice into a sauce, and stir in the remaining cottage cheese.",
      "Grill the sliced courgette in a hot pan for a few minutes per side, then toss the sauce through the drained pasta and serve topped with the meatballs and courgette."
    ],
    use: [["lemon",1],["beeftartare",225],["cottagecheese",150],["driedthyme",2],["oliveoil",2],["wholewheatpenne",225],["broccoli",450],["courgette",1],["salt",0.5],["blackpepper",0.25]] },

  { id: "pasta-pesto-kip", name: "Pasta Pesto with Chicken",
    meals: ["lunch", "dinner"], group: "pesto-pasta", format: "pasta", protein: "chicken", carb: "pasta",
    effort: "quick", time: "15 min", calories: 435, tags: ["dutch", "cheap", "lunchbox"], mealPrep: false,
    steps: [
      "Cook the penne according to the package instructions; drain, reserving a splash of the cooking water.",
      "Meanwhile, halve the cherry tomatoes and slice the chicken.",
      "Warm the chicken through in a pan if needed.",
      "Mix the pesto, chicken, and reserved cooking water through the hot pasta.",
      "Fold through the cherry tomatoes and rucola, season with ¼ tsp salt and ¼ tsp black pepper, and serve."
    ],
    use: [["penne",225],["cherrytomatoes",375],["pesto",71],["rucola",65],["chicken",150],["oliveoil",2],["salt",0.25],["blackpepper",0.25]] },

  { id: "vegan-pasta-al-funghi", name: "Vegan Pasta al Funghi",
    format: "pasta", protein: "none", carb: "pasta",
    effort: "quick", time: "20 min", calories: 450, tags: ["italian"], mealPrep: false,
    steps: [
      "Cook the spaghetti according to the package instructions.",
      "Meanwhile, slice the mushrooms and chestnut mushrooms, and finely chop the garlic and shallot.",
      "Heat a little of the olive oil and soften the shallot and garlic for 2 minutes, stirring; add the rest of the oil and the mushrooms and fry for 8 minutes on medium-high heat.",
      "Add the plant-based cooking cream, drained spaghetti, and crumbled stock cube to the mushrooms; warm through for 2 minutes, stirring.",
      "Season generously with ½ tsp black pepper, and scatter over the parsley and nutritional yeast to serve."
    ],
    use: [["spaghetti",225],["mushroommix",150],["chestnutmushrooms",300],["garlic",1],["shallot",1],["oliveoil",1],["freshparsley",11],["plantcookingcream",188],["veganstockcube",0.5],["nutritionalyeast",2],["blackpepper",0.5]] },

  // ---- Indian ----
  { id: "butter-chicken", name: "Butter Chicken with Rice",
    group: "creamy-tomato-chicken-curry", format: "curry", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 830, tags: ["indian"], mealPrep: true,
    steps: [
      "Season the chicken with ¾ tsp salt and 1 tsp paprika and pan-fry in a little of the butter until browned, about 8 minutes; set aside.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes.",
      "Stir in the garam masala, curry powder and ¼ tsp cayenne pepper and cook for 1 minute until fragrant.",
      "Add the tomato puree and cooking cream, return the chicken, and simmer for 10-12 minutes until the chicken is cooked through.",
      "Stir in the remaining butter and serve over cooked rice."
    ],
    use: [["chicken",450],["butter",40],["onion",2],["garlic",3],["ginger",20],["garammasala",2],["currypowder",1],["tomatopuree",70],["cookingcream",150],["rice",250],["salt",0.75],["paprika",1],["cayenne",0.25]] },

  { id: "chana-masala", name: "Chana Masala",
    group: "chickpea-curry", format: "curry", protein: "chickpeas", carb: "bread",
    effort: "quick", time: "30 min", calories: 590, tags: ["indian", "vegetarian"], mealPrep: true,
    steps: [
      "Heat the olive oil and soften the onion and garlic with the ginger for 4-5 minutes.",
      "Stir in the garam masala, curry powder, 1 tsp ground cumin and ½ tsp ground turmeric and cook for 1 minute.",
      "Add the canned tomatoes and chickpeas, and simmer for 15-20 minutes until thickened, mashing some chickpeas for texture.",
      "Season with ¼ tsp black pepper.",
      "Warm the naan and serve alongside."
    ],
    use: [["chickpeas",2],["onion",2],["garlic",3],["ginger",15],["tomatoes",1],["garammasala",2],["currypowder",1],["oliveoil",2],["naan",3],["groundcumin",0.33],["groundturmeric",0.5],["blackpepper",0.25]] },

  { id: "palak-paneer", name: "Palak Paneer",
    format: "curry", protein: "cheese", carb: "rice",
    effort: "moderate", time: "35 min", calories: 750, tags: ["indian", "vegetarian"], mealPrep: true,
    steps: [
      "Cube the paneer and pan-fry in a little olive oil until golden on all sides; set aside.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes.",
      "Add the spinach in batches and let it wilt down.",
      "Blend the spinach mixture smooth (or leave chunky), stir in the garam masala, 1 tsp ground cumin, ½ tsp salt and the cooking cream, and simmer for 5 minutes.",
      "Return the paneer to warm through, and serve over cooked rice."
    ],
    use: [["paneer",300],["spinach",450],["onion",1],["garlic",3],["ginger",15],["garammasala",1],["cookingcream",100],["oliveoil",2],["rice",250],["groundcumin",0.33],["salt",0.5]] },

  { id: "dal-tadka", name: "Dal Tadka",
    group: "dal", format: "curry", protein: "lentils", carb: "rice",
    effort: "quick", time: "30 min", calories: 650, tags: ["indian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Rinse the red lentils. Heat the olive oil and soften the onion and garlic with the ginger for 4-5 minutes.",
      "Stir in the ground cumin, 1 tsp cumin seeds and ¼ tsp chili flakes, and add the lentils, canned tomatoes, and enough water to cover.",
      "Simmer for 20-25 minutes, stirring occasionally, until the lentils have broken down and thickened.",
      "Meanwhile, cook the rice.",
      "Season the dal with ¾ tsp salt and ¼ tsp black pepper and serve over the rice."
    ],
    use: [["redlentils",300],["onion",1],["garlic",3],["ginger",15],["groundcumin",1],["freshturmeric",15],["tomatoes",1],["oliveoil",2],["rice",200],["cuminseeds",1],["chiliflakes",0.25],["salt",0.75],["blackpepper",0.25]] },

  { id: "chicken-tikka-masala", name: "Chicken Tikka Masala",
    group: "creamy-tomato-chicken-curry", format: "curry", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 750, tags: ["indian"], mealPrep: true,
    steps: [
      "Marinate the chicken in the yogurt with half the garam masala for 15 minutes if time allows, then season with ¾ tsp salt and pan-fry until browned, about 8 minutes.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes; stir in the remaining garam masala, the curry powder, 1 tsp paprika and 1 tsp ground cumin.",
      "Add the tomato puree and cooking cream and simmer for 5 minutes.",
      "Return the chicken and simmer for 10 minutes until cooked through.",
      "Serve over cooked rice."
    ],
    use: [["chicken",450],["plainyogurt",150],["garammasala",2],["currypowder",1],["tomatopuree",70],["onion",2],["garlic",3],["ginger",20],["cookingcream",100],["rice",250],["salt",0.75],["paprika",1],["groundcumin",0.33]] },

  { id: "aloo-gobi", name: "Aloo Gobi",
    format: "curry", protein: "none", carb: "potato",
    effort: "quick", time: "30 min", calories: 480, tags: ["indian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cut the potatoes and cauliflower into bite-sized pieces.",
      "Heat the olive oil and soften the onion and garlic with the ginger for 3-4 minutes.",
      "Stir in the curry powder, turmeric and 1 tsp ground cumin, add the potatoes and cauliflower, and toss to coat.",
      "Add a splash of water, cover, and cook for 15-18 minutes, stirring occasionally, until tender.",
      "Season with ½ tsp salt and ¼ tsp black pepper and serve with warmed naan."
    ],
    use: [["potatoes",450],["cauliflower",450],["onion",1],["garlic",2],["ginger",15],["currypowder",1],["freshturmeric",10],["oliveoil",2],["naan",3],["groundcumin",0.33],["salt",0.5],["blackpepper",0.25]] },

  { id: "lamb-biryani", name: "Lamb Biryani",
    group: "spiced-meat-pilaf", format: "rice-dish", protein: "lamb", carb: "rice",
    effort: "involved", time: "90 min", calories: 800, tags: ["indian", "fancy"], mealPrep: true,
    steps: [
      "Brown the lamb mince in a dry pan, breaking it up, about 6-8 minutes; set aside.",
      "In the same pan, soften the onion and garlic with the ginger for 4-5 minutes, then stir in the garam masala, curry powder, ½ tsp ground turmeric and 1 bay leaf.",
      "Return the lamb, add the rice and enough water to cook it according to the package instructions, and stir together.",
      "Cover and simmer until the rice is tender and the liquid absorbed, about 15-18 minutes.",
      "Stir through most of the cilantro, season with ¾ tsp salt and ¼ tsp black pepper, and serve with a dollop of yogurt and the remaining cilantro on top."
    ],
    use: [["lambmince",450],["rice",300],["onion",2],["garlic",3],["ginger",20],["garammasala",2],["currypowder",1],["freshcilantro",11],["plainyogurt",100],["groundturmeric",0.5],["bayleaves",1],["salt",0.75],["blackpepper",0.25]] },

  // ---- Thai / Vietnamese ----
  { id: "green-curry-chicken", name: "Thai Green Curry with Chicken",
    format: "curry", protein: "chicken", carb: "rice",
    effort: "moderate", time: "30 min", calories: 850, tags: ["thai"], mealPrep: true,
    steps: [
      "Cut the chicken into bite-sized pieces.",
      "Heat a little oil and fry the curry paste for 1 minute until fragrant.",
      "Add the chicken and cook for 3-4 minutes, then stir in the coconut milk, onion, and pepper.",
      "Simmer for 12-15 minutes until the chicken is cooked through.",
      "Stir in the fish sauce, sugar, and basil, and serve over cooked rice."
    ],
    use: [["chicken",400],["thaigreencurrypaste",3],["coconutmilk",1],["onion",1],["pepper",1],["freshbasil",10],["fishsauce",1],["sugar",1],["rice",250]] },

  { id: "massaman-curry", name: "Massaman Beef Curry",
    format: "curry", protein: "beef", carb: "rice",
    effort: "involved", time: "100 min", calories: 900, tags: ["thai", "fancy"], mealPrep: true,
    steps: [
      "Brown the ground beef in a hot pan, breaking it up, about 5 minutes.",
      "Stir in the curry paste, ½ tsp ground cinnamon and ¼ tsp ground cardamom and cook for 1 minute, then add the coconut milk and potatoes.",
      "Simmer, covered, for 25-30 minutes until the beef and potatoes are tender.",
      "Stir in the peanuts, tamarind paste, and sugar.",
      "Serve over cooked rice."
    ],
    use: [["beef",350],["coconutmilk",1],["thairedcurrypaste",3],["potatoes",300],["peanuts",30],["tamarindpaste",1],["sugar",1],["rice",200],["groundcinnamon",0.5],["groundcardamom",0.25]] },

  { id: "pad-thai", name: "Pad Thai with Chicken",
    format: "noodles", protein: "chicken", carb: "noodles",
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
    format: "soup", protein: "seafood", carb: "noodles",
    effort: "quick", time: "25 min", calories: 340, tags: ["thai", "high-volume-low-cal"], mealPrep: false,
    steps: [
      "Bring the chicken stock to the boil with the bruised lemongrass and curry paste.",
      "Add the mushrooms and simmer for 5 minutes.",
      "Add the rice noodles and cook according to the package time.",
      "Add the prawns for the final 2-3 minutes, until pink and cooked through.",
      "Stir in the fish sauce and lime juice, and top with cilantro."
    ],
    use: [["prawns",200],["chickenstockliquid",600],["lemongrass",2],["lime",1],["freshcilantro",11],["thairedcurrypaste",2],["mushroommix",150],["fishsauce",1],["ricenoodles",150]] },

  { id: "thai-basil-beef", name: "Thai Basil Beef",
    format: "stir-fry", protein: "beef", carb: "rice",
    effort: "quick", time: "20 min", calories: 700, tags: ["thai"], mealPrep: false,
    steps: [
      "Heat a little oil in a wok over high heat and stir-fry the beef in batches until browned, a few minutes each.",
      "Add the garlic and chili flakes and stir-fry for 30 seconds.",
      "Stir in the soy sauce, fish sauce, and sugar, and toss to coat.",
      "Remove from the heat and stir through the basil until just wilted.",
      "Fry the eggs separately and serve on top of the beef with rice."
    ],
    use: [["beef",400],["garlic",3],["freshbasil",15],["soy",30],["fishsauce",1],["sugar",1],["chiliflakes",1],["rice",250],["eggs",3]] },

  { id: "pho-bo", name: "Pho Bo (Vietnamese Beef Noodle Soup)",
    format: "soup", protein: "beef", carb: "noodles",
    effort: "involved", time: "90 min", calories: 650, tags: ["vietnamese"], mealPrep: true,
    steps: [
      "Char the onion halves in a dry pot for a few minutes, then add the beef stock, star anise, cinnamon, and ginger.",
      "Simmer for 30 minutes to infuse, then strain if you like a clear broth.",
      "Thinly slice the beef and cook the rice noodles according to the package instructions.",
      "Bring the broth back to a simmer and cook the beef slices in it for 1-2 minutes until just cooked.",
      "Divide the noodles between bowls, ladle over the broth and beef, and top with bean sprouts, mint, cilantro, and a squeeze of lime."
    ],
    use: [["beef",400],["beefstockliquid",900],["staranise",4],["cinnamonstick",2],["ginger",30],["onion",2],["ricenoodles",250],["beansprouts",150],["freshmint",10],["freshcilantro",15],["lime",1]] },

  { id: "banh-mi", name: "Banh Mi Sandwich with Pork",
    meals: ["lunch", "dinner"], format: "sandwich", protein: "pork", carb: "bread",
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
    format: "noodles", protein: "pork", carb: "noodles",
    effort: "moderate", time: "40 min", calories: 690, tags: ["vietnamese"], mealPrep: false,
    steps: [
      "Pan-fry the pork until browned and cooked through, about 8-10 minutes; stir in the fish sauce, sugar and ½ tsp black pepper.",
      "Cook the rice noodles according to the package instructions.",
      "Toss the garlic through the pork for the last minute of cooking.",
      "Divide the noodles between bowls and top with the pork.",
      "Scatter over the mint, cilantro, and peanuts, and finish with a squeeze of lime."
    ],
    use: [["pork",400],["ricenoodles",250],["freshmint",10],["freshcilantro",11],["garlic",2],["fishsauce",2],["sugar",1],["lime",1],["peanuts",20],["blackpepper",0.5]] },

  // ---- Chinese ----
  { id: "kung-pao-chicken", name: "Kung Pao Chicken",
    format: "stir-fry", protein: "chicken", carb: "rice",
    effort: "quick", time: "25 min", calories: 720, tags: ["chinese"], mealPrep: true,
    steps: [
      "Cut the chicken into bite-sized pieces and toss with the cornstarch.",
      "Heat a little oil in a wok and stir-fry the chicken until browned and cooked through, about 6 minutes; set aside.",
      "Add the pepper, garlic, ginger, and chili flakes to the wok and stir-fry for 2 minutes.",
      "Return the chicken, add the soy sauce and oyster sauce, and toss to coat.",
      "Stir through the cashews and serve over cooked rice."
    ],
    use: [["chicken",450],["cashews",60],["pepper",1],["springonion",3],["soy",30],["oystersauce",1],["cornstarch",1],["garlic",3],["ginger",15],["chiliflakes",1],["rice",250]] },

  { id: "sweet-sour-pork", name: "Sweet & Sour Pork",
    format: "stir-fry", protein: "pork", carb: "rice",
    effort: "moderate", time: "35 min", calories: 720, tags: ["chinese"], mealPrep: true,
    steps: [
      "Cut the pork into bite-sized pieces and toss with half the cornstarch and ¼ tsp salt.",
      "Heat the olive oil in a wok and stir-fry the pork until browned and cooked through, about 6-8 minutes; set aside.",
      "Stir-fry the onion and pepper for 3-4 minutes.",
      "Mix the remaining cornstarch with the tomato puree, ketjap asin, and sugar and a splash of water; add to the wok and simmer until thickened.",
      "Return the pork, toss to coat, and serve over cooked rice."
    ],
    use: [["pork",450],["pepper",1],["onion",1],["cornstarch",2],["ketjapasin",30],["sugar",2],["tomatopuree",40],["oliveoil",2],["rice",250],["salt",0.25]] },

  { id: "mapo-tofu", name: "Mapo Tofu",
    format: "stir-fry", protein: "tofu", carb: "rice",
    effort: "quick", time: "25 min", calories: 680, tags: ["chinese", "cheap"], mealPrep: true,
    steps: [
      "Cube the tofu and set aside.",
      "Brown the ground beef in a wok, breaking it up, about 5 minutes.",
      "Add the garlic, ginger, and spring onion, and stir-fry for 1 minute.",
      "Stir in the soy sauce, oyster sauce, sambal oelek and 1 tsp chili flakes, then gently fold in the tofu.",
      "Thicken with the cornstarch mixed into a splash of water, and serve over cooked rice."
    ],
    use: [["tofu",400],["beef",200],["garlic",3],["ginger",15],["springonion",3],["soy",30],["oystersauce",1],["sambaloelek",1],["cornstarch",1],["rice",250],["chiliflakes",1]] },

  { id: "chow-mein", name: "Chicken Chow Mein",
    group: "fried-noodles", format: "noodles", protein: "chicken", carb: "noodles",
    effort: "quick", time: "20 min", calories: 540, tags: ["chinese", "cheap"], mealPrep: false,
    steps: [
      "Cook the egg noodles according to the package instructions; drain.",
      "Heat the sesame oil in a wok and stir-fry the chicken until cooked through, about 5-6 minutes; set aside.",
      "Stir-fry the cabbage, pepper, and spring onion for 3-4 minutes.",
      "Add the garlic, noodles, and chicken back to the wok.",
      "Stir in the soy sauce, oyster sauce and ¼ tsp black pepper and toss everything together over high heat for 2 minutes."
    ],
    use: [["eggnoodles",250],["chicken",300],["pointedcabbage",300],["pepper",1],["springonion",3],["soy",30],["oystersauce",1],["garlic",2],["sesameoil",1],["blackpepper",0.25]] },

  { id: "dumpling-soup", name: "Chinese Dumpling Soup",
    format: "soup", protein: "pork", carb: "dumpling",
    effort: "moderate", time: "40 min", calories: 480, tags: ["chinese"], mealPrep: true,
    steps: [
      "Brown the pork in a pan, breaking it up, about 5 minutes; stir in the ginger, spring onion, and soy sauce.",
      "Spoon small portions of the filling into the dumpling wrappers, wet the edges, and fold to seal.",
      "Bring the chicken stock to a simmer in a pot.",
      "Add the cabbage and dumplings and simmer for 6-8 minutes until the dumplings float and are cooked through.",
      "Finish with a drizzle of sesame oil."
    ],
    use: [["dumplingwrappers",21],["pork",300],["springonion",3],["ginger",15],["soy",15],["chickenstockliquid",700],["pointedcabbage",200],["sesameoil",1]] },

  // ---- Japanese ----
  { id: "teriyaki-salmon", name: "Teriyaki Salmon with Rice",
    format: "bowl", protein: "fish", carb: "rice",
    effort: "quick", time: "25 min", calories: 570, tags: ["japanese"], mealPrep: false,
    steps: [
      "Cook the rice according to the package instructions.",
      "Pan-fry or grill the salmon skin-side down for 4-5 minutes, then flip and cook for another 2-3 minutes.",
      "Brush or spoon over the teriyaki sauce for the last minute of cooking, turning to glaze.",
      "Steam or boil the broccoli for 4-5 minutes until tender.",
      "Serve the salmon and broccoli over rice, sprinkled with sesame seeds and sliced spring onion."
    ],
    use: [["salmon",350],["teriyakisauce",3],["rice",250],["sesameseeds",1],["springonion",2],["broccoli",200]] },

  { id: "chicken-katsu-curry", name: "Chicken Katsu Curry",
    format: "curry", protein: "chicken", carb: "rice",
    effort: "moderate", time: "40 min", calories: 800, tags: ["japanese"], mealPrep: true,
    steps: [
      "Season the chicken with ½ tsp salt and ¼ tsp black pepper, coat in flour, beaten egg, then panko breadcrumbs.",
      "Shallow-fry in the sunflower oil for 3-4 minutes per side until golden and cooked through; drain and slice.",
      "Meanwhile, soften the onion and garlic in a little oil, stir in the curry powder, and add water to make a sauce; simmer for 8-10 minutes until thickened.",
      "Cook the rice according to the package instructions.",
      "Serve the sliced katsu chicken over rice with the curry sauce spooned over."
    ],
    use: [["chicken",450],["panko",100],["eggs",2],["wheatflour",2],["sunfloweroil",30],["currypowder",1.5],["onion",1],["garlic",2],["rice",250],["salt",0.5],["blackpepper",0.25]] },

  { id: "yakisoba", name: "Yakisoba (Japanese Fried Noodles)",
    group: "fried-noodles", format: "noodles", protein: "pork", carb: "noodles",
    effort: "quick", time: "20 min", calories: 480, tags: ["japanese", "cheap"], mealPrep: false,
    steps: [
      "Pan-fry the pork until browned and cooked through, about 6-8 minutes; set aside.",
      "Stir-fry the cabbage, spring onion, and garlic in the same pan for 3-4 minutes.",
      "Add the wok noodles and toss to break them up and heat through.",
      "Return the pork, add the oyster sauce, ketjap manis, and sugar, and toss everything together for 2 minutes.",
      "Serve immediately."
    ],
    use: [["woknoodles",250],["pork",300],["pointedcabbage",300],["springonion",3],["garlic",2],["oystersauce",2],["ketjapmanis",30],["sugar",1]] },

  { id: "miso-ramen", name: "Miso Ramen with Egg",
    group: "ramen", format: "soup", protein: "chicken", carb: "noodles",
    effort: "moderate", time: "35 min", calories: 540, tags: ["japanese"], mealPrep: false,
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
    format: "bowl", protein: "beef", carb: "rice",
    effort: "moderate", time: "40 min", calories: 660, tags: ["korean"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Brown the ground beef in a hot pan, breaking it up, about 6 minutes; season with ¼ tsp salt and ¼ tsp black pepper and set aside.",
      "Quickly stir-fry the spinach and bean sprouts separately with a little garlic and sesame oil, a minute or two each.",
      "Fry the eggs sunny-side up.",
      "Divide the rice between bowls, arrange the beef and vegetables on top, add a fried egg, and finish with gochujang and sesame seeds."
    ],
    use: [["rice",250],["beef",300],["spinach",150],["beansprouts",150],["eggs",3],["gochujang",2],["sesameoil",1],["sesameseeds",1],["garlic",2],["salt",0.25],["blackpepper",0.25]] },

  { id: "korean-fried-chicken-bowl", name: "Korean Fried Chicken Rice Bowl",
    format: "bowl", protein: "chicken", carb: "rice",
    effort: "moderate", time: "40 min", calories: 800, tags: ["korean"], mealPrep: true,
    steps: [
      "Cut the chicken into bite-sized pieces and toss with the cornstarch and ¼ tsp black pepper.",
      "Shallow-fry in the sunflower oil until golden and cooked through, about 6-8 minutes; drain.",
      "Whisk together the gochujang, soy sauce, sugar, and garlic in a small pan and warm through.",
      "Toss the fried chicken through the sauce.",
      "Cook the rice, and serve the chicken over it, topped with sesame seeds."
    ],
    use: [["chicken",450],["cornstarch",3],["sunfloweroil",60],["gochujang",2],["soy",15],["sugar",1],["garlic",2],["sesameseeds",1],["rice",250],["blackpepper",0.25]] },

  { id: "kimchi-jjigae", name: "Kimchi Jjigae (Kimchi Stew)",
    format: "stew", protein: "pork", carb: "rice",
    effort: "quick", time: "30 min", calories: 700, tags: ["korean"], mealPrep: true,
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
    group: "fried-rice", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "quick", time: "25 min", calories: 670, tags: ["indonesian", "cheap"], mealPrep: true,
    steps: [
      "Cook the rice ahead of time and let it cool.",
      "Heat a little oil in a wok and scramble the eggs; set aside.",
      "Stir-fry the chicken until cooked through, about 5-6 minutes, then add the onion and garlic for 2 minutes.",
      "Add the rice, breaking up any clumps, and stir-fry for 3-4 minutes; stir in the ketjap manis and sambal oelek.",
      "Return the egg, top with fried onions, and serve."
    ],
    use: [["rice",300],["chicken",300],["eggs",3],["ketjapmanis",45],["sambaloelek",1],["onion",1],["garlic",2],["friedonions",20]] },

  { id: "rendang", name: "Beef Rendang",
    format: "curry", protein: "beef", carb: "rice",
    effort: "involved", time: "120 min", calories: 880, tags: ["indonesian", "fancy"], mealPrep: true,
    steps: [
      "Brown the ground beef in a dry pan, breaking it up, about 5 minutes.",
      "Soften the onion, garlic, and ginger in the same pan for 3-4 minutes.",
      "Bruise the lemongrass and add with the turmeric, 1 tsp ground coriander, ½ tsp ground cinnamon, 1 tsp chili flakes, ¾ tsp salt, the coconut milk and the sugar.",
      "Simmer uncovered for 30-35 minutes, stirring occasionally, until the sauce has reduced and thickened.",
      "Serve over cooked rice."
    ],
    use: [["beef",400],["coconutmilk",1],["onion",2],["garlic",3],["ginger",20],["lemongrass",2],["freshturmeric",15],["sugar",1],["rice",250],["groundcoriander",0.33],["groundcinnamon",0.5],["chiliflakes",1],["salt",0.75]] },

  { id: "gado-gado", name: "Gado-Gado (Indonesian Vegetable Salad with Peanut Sauce)",
    format: "salad", protein: "tofu", carb: "potato",
    effort: "quick", time: "25 min", calories: 480, tags: ["indonesian", "vegetarian"], mealPrep: false,
    steps: [
      "Boil the potatoes in water with ¼ tsp salt until tender, about 12-15 minutes; slice.",
      "Blanch the cabbage and green beans for 2-3 minutes; drain.",
      "Boil the eggs to your liking and halve.",
      "Pan-fry the tofu cubes until golden on all sides.",
      "Arrange the potatoes, cabbage, green beans, tofu, and eggs on plates, spoon over the peanut sauce, and serve with cassava crackers."
    ],
    use: [["pointedcabbage",300],["beansprouts",150],["greenbeans",200],["eggs",3],["tofu",200],["peanutsauce",200],["cassavecrackers",40],["potatoes",200],["salt",0.25]] },

  // ---- Mexican ----
  { id: "chicken-enchiladas", name: "Chicken Enchiladas",
    format: "bake", protein: "chicken", carb: "tortilla",
    effort: "moderate", time: "45 min", calories: 720, tags: ["mexican"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Cook the chicken (poach or pan-fry) until cooked through, then shred; mix with 1 tsp ground cumin, a little of the enchilada sauce, cheese, and diced onion.",
      "Roll the mixture into the tortillas and place seam-side down in a baking dish.",
      "Pour over the remaining enchilada sauce and scatter with the rest of the cheese.",
      "Bake for 20 minutes until bubbling, and top with jalapeños and a dollop of sour cream."
    ],
    use: [["chicken",400],["tortillas",6],["enchiladasauce",300],["cheese",150],["onion",1],["jalapenos",30],["sourcream",60],["groundcumin",0.33]] },

  { id: "beef-chili-con-carne", name: "Chili Con Carne",
    group: "chili", format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "50 min", calories: 760, tags: ["mexican", "cheap"], mealPrep: true,
    steps: [
      "Brown the ground beef in a large pot, breaking it up, about 6-8 minutes.",
      "Add the onion, garlic, and pepper, and cook for 4-5 minutes.",
      "Stir in the taco seasoning, 1 tsp ground cumin, canned tomatoes, and black beans; simmer for 25-30 minutes.",
      "Season with the chili flakes and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["beef",450],["blackbeans",2],["tomatoes",2],["onion",1],["garlic",2],["pepper",1],["tacoseasoning",1],["chiliflakes",1],["rice",200],["groundcumin",0.33],["blackpepper",0.25]] },

  { id: "burrito-bowl", name: "Chicken Burrito Bowl",
    format: "bowl", protein: "chicken", carb: "rice",
    effort: "quick", time: "25 min", calories: 800, tags: ["mexican"], mealPrep: true,
    steps: [
      "Cook the rice according to the package instructions.",
      "Cut the chicken into strips and pan-fry with 1 tsp ground cumin, 1 tsp smoked paprika and ¼ tsp salt until cooked through, about 6-7 minutes.",
      "Warm the black beans through.",
      "Divide the rice between bowls and top with the chicken, beans, salsa, cheese, and jalapeños.",
      "Slice the avocado and add on top with a squeeze of lime."
    ],
    use: [["rice",250],["chicken",350],["blackbeans",1],["avocado",1],["salsa",100],["cheese",80],["jalapenos",20],["lime",1],["groundcumin",0.33],["smokedpaprika",1],["salt",0.25]] },

  { id: "beef-fajitas", name: "Beef Fajitas",
    group: "filled-tortillas", format: "wrap", protein: "beef", carb: "tortilla",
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
    format: "sandwich", protein: "pork", carb: "bread",
    effort: "involved", time: "150 min", calories: 700, tags: ["american"], mealPrep: true,
    steps: [
      "Preheat the oven to 150°C.",
      "Rub the pork with ½ tsp salt, ½ tsp black pepper, 2 tsp smoked paprika and 1 tsp garlic powder, place in a covered ovenproof dish with a splash of water, and slow-roast for about 2-2½ hours until it shreds easily with a fork.",
      "Shred the pork and toss with the BBQ sauce.",
      "Slice the onion thinly.",
      "Pile the pulled pork onto the burger buns with the iceberg lettuce and raw onion."
    ],
    use: [["pork",500],["bbqsauce",4],["burgerbuns",3],["onion",1],["iceberglettuce",75],["salt",0.5],["blackpepper",0.5],["smokedpaprika",2],["garlicpowder",1]] },

  { id: "mac-and-cheese", name: "Classic Mac and Cheese",
    format: "pasta", protein: "cheese", carb: "pasta",
    effort: "quick", time: "25 min", calories: 800, tags: ["american", "vegetarian"], mealPrep: true,
    steps: [
      "Cook the macaroni according to the package instructions; drain.",
      "Melt the butter in a pan, whisk in the flour, and cook for 1 minute.",
      "Gradually whisk in the milk and cook, stirring, until thickened, about 4-5 minutes.",
      "Stir in the cheese, ¼ tsp nutmeg and ¼ tsp black pepper until melted, then fold through the macaroni.",
      "Scatter over the breadcrumbs and grill briefly until golden, if you like."
    ],
    use: [["wholewheatmacaroni",300],["cheese",200],["butter",40],["wheatflour",2],["milk",400],["breadcrumbs",30],["nutmeg",0.25],["blackpepper",0.25]] },

  { id: "meatloaf-mash", name: "Meatloaf with Mashed Potatoes",
    format: "bake", protein: "beef", carb: "potato",
    effort: "moderate", time: "60 min", calories: 760, tags: ["american", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C.",
      "Mix the ground beef with the breadcrumbs, egg, diced onion, ½ tsp salt, ½ tsp black pepper, 1 tsp paprika and a spoonful of BBQ sauce; shape into a loaf in a baking dish and brush with more BBQ sauce.",
      "Bake for 45-50 minutes until cooked through.",
      "Meanwhile, boil the potatoes until tender, about 15-18 minutes; drain and mash with the butter, milk and ¼ tsp nutmeg.",
      "Slice the meatloaf and serve with the mash."
    ],
    use: [["beef",500],["breadcrumbs",50],["eggs",2],["onion",1],["bbqsauce",2],["potatoes",700],["butter",30],["milk",100],["salt",0.5],["blackpepper",0.5],["paprika",1],["nutmeg",0.25]] },

  { id: "classic-burger", name: "Classic Cheeseburger with Fries",
    format: "sandwich", protein: "beef", carb: "potato",
    effort: "quick", time: "25 min", calories: 1050, tags: ["american"], mealPrep: false,
    steps: [
      "Shape the ground beef into patties and season with ¼ tsp salt and ¼ tsp black pepper.",
      "Bake the fries according to the package instructions.",
      "Pan-fry or grill the patties for 3-4 minutes per side, topping with cheese for the last minute to melt.",
      "Toast the burger buns.",
      "Build the burgers with lettuce, tomato, and onion, and serve with the fries."
    ],
    use: [["beef",450],["burgerbuns",3],["cheese",90],["iceberglettuce",60],["freshtomato",2],["onion",1],["frenchfries",450],["salt",0.25],["blackpepper",0.25]] },

  // ---- German ----
  { id: "bratwurst-sauerkraut", name: "Bratwurst with Sauerkraut & Mash",
    format: "potato-plate", protein: "pork", carb: "potato",
    effort: "moderate", time: "40 min", calories: 520, tags: ["german", "cheap"], mealPrep: true,
    steps: [
      "Boil the potatoes until tender, about 15-18 minutes; drain and mash with the butter, milk and ¼ tsp nutmeg.",
      "Meanwhile, pan-fry the bratwurst for 10-12 minutes, turning, until browned and cooked through.",
      "Warm the sauerkraut through in a small pan with the diced onion.",
      "Serve the bratwurst with the mash and sauerkraut."
    ],
    use: [["bratwurst",3],["sauerkraut",300],["potatoes",600],["butter",30],["onion",1],["milk",100],["nutmeg",0.25]] },

  { id: "currywurst", name: "Currywurst with Fries",
    format: "fried", protein: "pork", carb: "potato",
    effort: "quick", time: "25 min", calories: 640, tags: ["german"], mealPrep: false,
    steps: [
      "Bake the fries according to the package instructions.",
      "Pan-fry the bratwurst for 10-12 minutes until browned and cooked through; slice into bite-sized pieces.",
      "Warm the tomato puree with the curry powder, sugar, 1 tsp paprika and a splash of water into a sauce.",
      "Spoon the sauce over the sliced bratwurst.",
      "Serve with the fries and a dusting of extra curry powder."
    ],
    use: [["bratwurst",3],["tomatopuree",100],["currypowder",2],["sugar",1],["frenchfries",450],["paprika",1]] },

  // ---- Moroccan ----
  { id: "chicken-tagine", name: "Chicken Tagine with Apricots",
    format: "stew", protein: "chicken", carb: "couscous",
    effort: "involved", time: "90 min", calories: 780, tags: ["moroccan", "fancy"], mealPrep: true,
    steps: [
      "Heat the olive oil in a pot and brown the chicken pieces for 5-6 minutes; set aside.",
      "Soften the onion and garlic in the same pot for 4-5 minutes.",
      "Stir in the ras el hanout, harissa, ½ tsp ground cinnamon, 1 tsp ground ginger and ¾ tsp salt, return the chicken, add the apricots and enough water to almost cover.",
      "Cover and simmer for 45-50 minutes until the chicken is very tender.",
      "Cook the couscous according to the package instructions and serve the tagine over it."
    ],
    use: [["chicken",500],["driedapricots",80],["onion",2],["garlic",2],["raselhanout",2],["harissa",1],["couscous",250],["oliveoil",2],["groundcinnamon",0.5],["groundginger",1],["salt",0.75]] },

  { id: "veggie-couscous", name: "Moroccan Vegetable Couscous",
    format: "grain-dish", protein: "chickpeas", carb: "couscous",
    effort: "quick", time: "30 min", calories: 580, tags: ["moroccan", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cook the couscous according to the package instructions.",
      "Heat the olive oil and soften the onion for 3-4 minutes.",
      "Add the courgette and pepper and cook for 5-6 minutes.",
      "Stir in the ras el hanout, 1 tsp ground cumin, ¾ tsp salt, the chickpeas, and apricots, and warm through for 3-4 minutes.",
      "Fluff the couscous and serve the vegetables over it."
    ],
    use: [["couscous",300],["chickpeas",1],["courgette",2],["pepper",1],["onion",1],["raselhanout",2],["oliveoil",2],["driedapricots",40],["groundcumin",0.33],["salt",0.75]] },

  // ---- British ----
  { id: "fish-and-chips", name: "Fish and Chips",
    format: "fried", protein: "fish", carb: "potato",
    effort: "moderate", time: "40 min", calories: 790, tags: ["british"], mealPrep: false,
    steps: [
      "Bake the fries according to the package instructions.",
      "Make a simple batter with the flour, ½ tsp salt and a splash of cold water; coat the cod fillets.",
      "Shallow-fry the cod in the sunflower oil for 3-4 minutes per side until golden and cooked through.",
      "Boil the peas for 3-4 minutes.",
      "Serve the fish with the fries, peas, and a wedge of lemon."
    ],
    use: [["codfillet",450],["wheatflour",10],["sunfloweroil",60],["frenchfries",500],["peas",200],["lemon",1],["salt",0.5]] },

  { id: "shepherds-pie", name: "Shepherd's Pie",
    format: "bake", protein: "lamb", carb: "potato",
    effort: "moderate", time: "60 min", calories: 700, tags: ["british", "cheap"], mealPrep: true,
    steps: [
      "Preheat the oven to 200°C.",
      "Brown the lamb mince in a pan, breaking it up, about 6-8 minutes; add the onion, garlic, 1 tsp dried rosemary and ½ tsp black pepper and cook for 4 minutes.",
      "Stir in the beef stock and peas, and simmer for 10 minutes; transfer to a baking dish.",
      "Boil the potatoes until tender, about 15-18 minutes; drain and mash with the butter, milk and ½ tsp salt.",
      "Spread the mash over the lamb, and bake for 20-25 minutes until golden on top."
    ],
    use: [["lambmince",450],["potatoes",700],["onion",1],["garlic",2],["peas",150],["beefstockliquid",200],["butter",30],["milk",80],["driedrosemary",1],["blackpepper",0.5],["salt",0.5]] },

  // ---- Greek ----
  { id: "greek-moussaka", name: "Moussaka",
    format: "bake", protein: "beef", carb: "none",
    effort: "involved", time: "100 min", calories: 600, tags: ["greek", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Slice the courgette and grill or pan-fry until lightly browned, a few minutes per side; set aside.",
      "Brown the ground beef with the onion and garlic, about 8 minutes, then stir in the canned tomatoes, ½ tsp ground cinnamon, 1 tsp dried oregano, ½ tsp salt and ¼ tsp black pepper and simmer for 10 minutes.",
      "Layer the beef sauce and courgette in a baking dish. Whisk the eggs with the cooking cream, parmesan and ¼ tsp nutmeg, and pour over the top.",
      "Bake for 30-35 minutes until set and golden."
    ],
    use: [["beef",400],["courgette",2],["onion",1],["garlic",2],["tomatoes",1],["cookingcream",150],["eggs",2],["parmesan",40],["oliveoil",3],["groundcinnamon",0.5],["oregano",1],["salt",0.5],["blackpepper",0.25],["nutmeg",0.25]] },

  { id: "greek-souvlaki", name: "Chicken Souvlaki with Pita",
    group: "chicken-pita", format: "wrap", protein: "chicken", carb: "bread",
    effort: "quick", time: "30 min", calories: 520, tags: ["greek"], mealPrep: false,
    steps: [
      "Cut the chicken into cubes and toss with the garlic, oregano, olive oil, ½ tsp salt, ¼ tsp black pepper and a squeeze of lemon; skewer if you like.",
      "Pan-fry or grill the chicken for 8-10 minutes, turning, until cooked through.",
      "Warm the pita bread.",
      "Mix the yogurt with a little lemon juice for a quick sauce.",
      "Fill the pita with the chicken, sliced cucumber and tomato, and the yogurt sauce."
    ],
    use: [["chicken",450],["lemon",1],["oregano",1],["garlic",2],["oliveoil",2],["pita",3],["plainyogurt",100],["cucumber",1],["freshtomato",2],["salt",0.5],["blackpepper",0.25]] },

  { id: "greek-salad-chicken", name: "Greek Salad with Grilled Chicken",
    meals: ["lunch", "dinner"], format: "salad", protein: "chicken", carb: "bread",
    effort: "quick", time: "20 min", calories: 645, tags: ["greek"], mealPrep: false,
    steps: [
      "Season the chicken with ¼ tsp black pepper and pan-fry or grill until cooked through, about 8-10 minutes; slice.",
      "Dice the cucumber and tomatoes.",
      "Toss the cucumber, tomatoes, and olives with the olive oil and oregano.",
      "Crumble over the feta.",
      "Top the salad with the sliced chicken and serve with warmed pita."
    ],
    use: [["chicken",350],["feta",150],["olives",60],["cucumber",1],["freshtomato",3],["oliveoil",2],["oregano",1],["pita",3],["blackpepper",0.25]] },

  { id: "spanakopita", name: "Spanakopita (Spinach & Feta Pie)",
    group: "filo-pie", format: "pie", protein: "cheese", carb: "pastry",
    effort: "involved", time: "75 min", calories: 460, tags: ["greek", "vegetarian"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Wilt the spinach in a dry pan, then let it cool and squeeze out excess liquid; mix with the crumbled feta, beaten eggs, diced onion, ¼ tsp nutmeg and ¼ tsp black pepper.",
      "Layer the puff pastry sheets in a baking dish, brushing lightly with oil between layers.",
      "Spread the spinach mixture over the pastry and fold over or top with remaining pastry, sealing the edges.",
      "Brush with oil and bake for 30-35 minutes until golden and crisp; scatter with dried thyme before serving."
    ],
    use: [["spinach",450],["feta",200],["puffpastry",5],["eggs",3],["onion",1],["oliveoil",2],["driedthyme",1],["nutmeg",0.25],["blackpepper",0.25]] },

  // ---- Spanish ----
  { id: "seafood-paella", name: "Seafood Paella",
    format: "rice-dish", protein: "seafood", carb: "rice",
    effort: "involved", time: "80 min", calories: 790, tags: ["spanish", "fancy"], mealPrep: false,
    steps: [
      "Heat the olive oil in a wide, shallow pan and brown the chorizo for 2-3 minutes; set aside.",
      "Soften the onion, garlic, and pepper in the same pan for 4-5 minutes.",
      "Add the rice, canned tomatoes, saffron, 1 tsp smoked paprika and the chicken stock; bring to the boil, then simmer without stirring for about 15 minutes.",
      "Nestle the mussels and prawns into the rice for the final 5-6 minutes, until the mussels open and the prawns are pink.",
      "Return the chorizo, discard any unopened mussels, and serve straight from the pan."
    ],
    use: [["rice",300],["mussels",400],["prawns",200],["chorizo",150],["saffron",4],["pepper",1],["onion",1],["garlic",2],["tomatoes",1],["chickenstockliquid",500],["smokedpaprika",1]] },

  { id: "spanish-tortilla", name: "Spanish Tortilla (Potato Omelette)",
    meals: ["breakfast", "lunch", "dinner"], group: "potato-egg", format: "egg-dish", protein: "egg", carb: "potato",
    effort: "moderate", time: "40 min", calories: 540, tags: ["spanish", "vegetarian", "cheap", "lunchbox"], mealPrep: true,
    steps: [
      "Thinly slice the potatoes and onion.",
      "Heat the olive oil in a non-stick pan and gently cook the potatoes and onion, covered, for 15-18 minutes, until tender but not browned, stirring occasionally.",
      "Whisk the eggs with ¾ tsp salt and ¼ tsp black pepper, then stir in the potato mixture.",
      "Pour back into the pan and cook over low heat for 8-10 minutes until mostly set.",
      "Flip (using a plate) and cook for another 3-4 minutes on the other side; serve warm or at room temperature."
    ],
    use: [["potatoes",600],["eggs",8],["onion",1],["oliveoil",4],["salt",0.75],["blackpepper",0.25]] },

  { id: "chorizo-bean-stew", name: "Chorizo & White Bean Stew",
    group: "smoky-white-bean-stew", format: "stew", protein: "pork", carb: "bread",
    effort: "moderate", time: "40 min", calories: 610, tags: ["spanish", "cheap"], mealPrep: true,
    steps: [
      "Slice the chorizo and brown in a pot for 3-4 minutes.",
      "Add the onion and garlic and cook for 4-5 minutes.",
      "Stir in the canned tomatoes, white beans, and smoked paprika, and simmer for 20 minutes.",
      "Season with ¼ tsp black pepper.",
      "Serve with slices of warmed baguette."
    ],
    use: [["chorizo",250],["whitebeans",2],["onion",1],["garlic",2],["tomatoes",1],["smokedpaprika",1],["parbakedbaguette",2],["blackpepper",0.25]] },

  { id: "gazpacho-with-bread", name: "Gazpacho with Crusty Bread",
    meals: ["lunch", "dinner"], format: "soup", protein: "cheese", carb: "bread",
    effort: "quick", time: "20 min", calories: 560, tags: ["spanish", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Roughly chop the tomatoes, cucumber, pepper, onion, and garlic.",
      "Blend everything with the olive oil until smooth (add a splash of water if too thick).",
      "Season with ¼ tsp black pepper and chill for at least 30 minutes if time allows.",
      "Crumble the feta over each bowl.",
      "Serve cold with slices of the baguette."
    ],
    use: [["tomatoes",3],["cucumber",1],["pepper",1],["onion",1],["garlic",2],["oliveoil",3],["parbakedbaguette",3],["feta",100],["blackpepper",0.25]] },

  // ---- French ----
  { id: "coq-au-vin", name: "Coq au Vin",
    format: "stew", protein: "chicken", carb: "none",
    effort: "involved", time: "90 min", calories: 720, tags: ["french", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken pieces in a pot for 5-6 minutes; set aside.",
      "Fry the bacon lardons until crisp, then soften the onion and garlic in the same fat for 4-5 minutes.",
      "Stir in the flour, then add the red wine and return the chicken; bring to a simmer.",
      "Add the mushrooms and 2 bay leaves, cover, and simmer for 35-40 minutes until the chicken is very tender.",
      "Stir through the thyme leaves and season with ¾ tsp salt and ½ tsp black pepper before serving."
    ],
    use: [["chicken",600],["redwine",300],["baconlardons",100],["mushroommix",200],["onion",2],["garlic",2],["wheatflour",2],["freshthyme",3],["bayleaves",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "ratatouille", name: "Ratatouille with Crusty Bread",
    format: "stew", protein: "none", carb: "bread",
    effort: "moderate", time: "50 min", calories: 510, tags: ["french", "vegetarian"], mealPrep: true,
    steps: [
      "Dice the courgette, pepper, and onion.",
      "Heat the olive oil in a pot and soften the onion and garlic for 4-5 minutes.",
      "Add the courgette and pepper and cook for 5-6 minutes.",
      "Stir in the canned tomatoes and Italian herbs, and simmer for 20-25 minutes until soft and thickened.",
      "Season with ¼ tsp black pepper and serve with slices of warmed baguette."
    ],
    use: [["courgette",2],["pepper",2],["onion",1],["garlic",2],["tomatoes",2],["oliveoil",3],["parbakedbaguette",3],["italianherbs",1],["blackpepper",0.25]] },

  { id: "quiche-lorraine", name: "Quiche Lorraine",
    group: "quiche", format: "pie", protein: "pork", carb: "pastry",
    effort: "moderate", time: "70 min", calories: 800, tags: ["french", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C. Line a tart tin with the puff pastry sheets, overlapping to cover the base and sides.",
      "Fry the bacon lardons and diced onion until the bacon is crisp, about 5 minutes; scatter over the pastry base.",
      "Whisk the eggs with the cooking cream and season with ¼ tsp black pepper and ¼ tsp nutmeg.",
      "Scatter over the gruyère, then pour in the egg mixture.",
      "Bake for 30-35 minutes until set and golden."
    ],
    use: [["puffpastry",5],["eggs",5],["baconlardons",150],["cookingcream",200],["gruyere",100],["onion",1],["blackpepper",0.25],["nutmeg",0.25]] },

  { id: "croque-monsieur", name: "Croque Monsieur",
    meals: ["lunch", "dinner"], group: "toasted-ham-cheese", format: "sandwich", protein: "pork", carb: "bread",
    effort: "quick", time: "20 min", calories: 710, tags: ["french"], mealPrep: false,
    steps: [
      "Make a quick white sauce: melt the butter, whisk in the flour, cook 1 minute, then gradually whisk in the milk until thickened; season with ¼ tsp nutmeg and ¼ tsp black pepper.",
      "Stir most of the gruyère into the sauce until melted.",
      "Layer ham and a little cheese sauce between two slices of bread; repeat for each sandwich.",
      "Spread the remaining sauce over the top and sprinkle with the rest of the cheese.",
      "Grill or bake at 200°C for 8-10 minutes until golden and bubbling."
    ],
    use: [["bread",9],["ham",200],["gruyere",150],["butter",40],["wheatflour",2],["milk",200],["nutmeg",0.25],["blackpepper",0.25]] },

  // ---- Mediterranean / Middle Eastern ----
  { id: "shakshuka", name: "Shakshuka (Eggs in Tomato Sauce)",
    meals: ["breakfast", "dinner"], group: "eggs-in-tomato", format: "egg-dish", protein: "egg", carb: "bread",
    effort: "quick", time: "25 min", calories: 610, tags: ["mediterranean", "vegetarian"], mealPrep: false,
    steps: [
      "Heat a little oil in a pan and soften the onion, pepper, and garlic for 5 minutes.",
      "Add the canned tomatoes, smoked paprika, cumin, ¼ tsp chili flakes and ¼ tsp black pepper, and simmer for 10 minutes until thickened.",
      "Make wells in the sauce and crack in the eggs.",
      "Cover and cook for 6-8 minutes until the eggs are set to your liking.",
      "Crumble over the feta and serve with slices of warmed baguette."
    ],
    use: [["eggs",6],["tomatoes",2],["onion",1],["pepper",1],["garlic",2],["smokedpaprika",1],["groundcumin",1],["feta",80],["parbakedbaguette",3],["chiliflakes",0.25],["blackpepper",0.25]] },

  { id: "falafel-wrap", name: "Falafel Wrap with Tahini", effort: "moderate", time: "40 min",
    meals: ["lunch", "dinner"], format: "wrap", protein: "chickpeas", carb: "tortilla",
    calories: 680, tags: ["mediterranean", "vegetarian"], mealPrep: false,
    steps: [
      "Roughly blend the chickpeas, garlic, cilantro, cumin, flour, 1 tsp ground coriander and ¼ tsp salt into a coarse paste; shape into small balls or patties.",
      "Shallow-fry in the sunflower oil for 2-3 minutes per side until golden and crisp.",
      "Warm the tortillas.",
      "Mix the tahini with a splash of water and lemon juice for a quick sauce.",
      "Fill the tortillas with falafel, shredded lettuce, cucumber, and the tahini sauce."
    ],
    use: [["chickpeas",2],["garlic",3],["freshcilantro",15],["groundcumin",1],["wheatflour",2],["sunfloweroil",60],["tortillas",6],["tahini",3],["cucumber",1],["iceberglettuce",60],["groundcoriander",0.33],["salt",0.25]] },

  { id: "lamb-koftas", name: "Lamb Koftas with Tahini Sauce",
    group: "grilled-mince-skewers", format: "grill", protein: "lamb", carb: "bread",
    effort: "moderate", time: "35 min", calories: 630, tags: ["mediterranean", "fancy"], mealPrep: false,
    steps: [
      "Mix the lamb mince with the garlic, cumin, smoked paprika, ½ tsp salt, ¼ tsp black pepper, ½ tsp ground cinnamon and half the parsley; shape into small sausage-shaped koftas.",
      "Pan-fry or grill for 8-10 minutes, turning, until browned and cooked through.",
      "Mix the tahini with a squeeze of lemon juice and a splash of water into a sauce.",
      "Warm the pita bread.",
      "Serve the koftas in the pita with the tahini sauce and remaining parsley."
    ],
    use: [["lambmince",450],["garlic",3],["groundcumin",1],["smokedpaprika",1],["freshparsley",15],["tahini",2],["lemon",1],["pita",3],["salt",0.5],["blackpepper",0.25],["groundcinnamon",0.5]] },

  { id: "hummus-bowl-chicken", name: "Hummus Bowl with Grilled Chicken",
    format: "bowl", protein: "chicken", carb: "bread",
    effort: "quick", time: "25 min", calories: 760, tags: ["mediterranean"], mealPrep: false,
    steps: [
      "Blend the chickpeas, tahini, garlic, lemon juice, and a splash of olive oil into a smooth hummus.",
      "Season the chicken with ¼ tsp salt, 1 tsp paprika and 1 tsp ground cumin and pan-fry or grill for 8-10 minutes until cooked through; slice.",
      "Warm the pita bread.",
      "Halve the cherry tomatoes.",
      "Spread the hummus in bowls, top with the sliced chicken and cherry tomatoes, and serve with the warmed pita."
    ],
    use: [["chickpeas",2],["tahini",2],["lemon",1],["garlic",2],["oliveoil",3],["chicken",350],["cherrytomatoes",150],["pita",3],["salt",0.25],["paprika",1],["groundcumin",0.33]] },

  { id: "lamb-kebabs-rice", name: "Lamb Kebabs with Spiced Rice",
    group: "grilled-mince-skewers", format: "grill", protein: "lamb", carb: "rice",
    effort: "moderate", time: "40 min", calories: 740, tags: ["mediterranean", "fancy"], mealPrep: true,
    steps: [
      "Mix the lamb mince with the garlic, cumin, coriander, ½ tsp salt and ¼ tsp black pepper; shape into small kebabs or patties.",
      "Pan-fry or grill for 8-10 minutes, turning, until browned and cooked through.",
      "Meanwhile, cook the rice with the diced onion, ½ tsp ground turmeric, 1 bay leaf and ¼ tsp salt according to the package instructions.",
      "Mix the yogurt with the chopped mint.",
      "Serve the kebabs over the rice with the minted yogurt."
    ],
    use: [["lambmince",450],["groundcumin",1],["groundcoriander",1],["garlic",2],["onion",1],["rice",250],["plainyogurt",100],["freshmint",10],["salt",0.75],["blackpepper",0.25],["groundturmeric",0.5],["bayleaves",1]] },

  // ---- Vegetarian / vegan ----
  { id: "lentil-soup", name: "Hearty Red Lentil Soup",
    meals: ["lunch", "dinner"], format: "soup", protein: "lentils", carb: "bread",
    effort: "quick", time: "35 min", calories: 600, tags: ["vegetarian", "cheap", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Rinse the red lentils. Heat a little oil and soften the onion and garlic for 3-4 minutes.",
      "Stir in the cumin, then add the lentils, canned tomatoes, crumbled stock cube, and enough water to cover generously.",
      "Simmer for 20-25 minutes, stirring occasionally, until the lentils have broken down.",
      "Blend smooth if you like a creamy soup, or leave chunky.",
      "Season with ¼ tsp black pepper and serve with slices of warmed baguette."
    ],
    use: [["redlentils",300],["onion",1],["garlic",2],["groundcumin",1],["tomatoes",1],["veganstockcube",1],["parbakedbaguette",2],["blackpepper",0.25]] },

  { id: "veggie-chili", name: "Vegetarian Chili",
    group: "chili", format: "stew", protein: "meat-sub", carb: "rice",
    effort: "moderate", time: "40 min", calories: 720, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion, pepper, and garlic for 5 minutes.",
      "Add the plant-based mince and cook for 3-4 minutes, breaking it up.",
      "Stir in the taco seasoning, 1 tsp ground cumin, canned tomatoes, black beans, and white beans; simmer for 20-25 minutes.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Serve the chili over the rice."
    ],
    use: [["blackbeans",2],["whitebeans",1],["tomatoes",2],["onion",1],["pepper",1],["garlic",2],["tacoseasoning",1],["veganmince",175],["rice",250],["groundcumin",0.33]] },

  { id: "buddha-bowl", name: "Quinoa Buddha Bowl",
    meals: ["lunch", "dinner"], format: "bowl", protein: "chickpeas", carb: "grain",
    effort: "quick", time: "25 min", calories: 560, tags: ["vegetarian", "high-volume-low-cal"], mealPrep: true,
    steps: [
      "Cook the quinoa according to the package instructions and let it cool slightly.",
      "Drain and rinse the chickpeas.",
      "Halve the cherry tomatoes and dice the cucumber.",
      "Mix the tahini with a squeeze of lemon juice and a splash of water and ½ tsp salt for a dressing.",
      "Divide the quinoa, chickpeas, spinach, tomatoes, cucumber, and sliced avocado between bowls, and drizzle with the dressing."
    ],
    use: [["quinoa",225],["chickpeas",1],["avocado",1],["cherrytomatoes",150],["cucumber",1],["spinach",100],["tahini",2],["lemon",1],["salt",0.5]] },

  { id: "veggie-jalfrezi", name: "Vegetable Jalfrezi",
    format: "curry", protein: "chickpeas", carb: "rice",
    effort: "quick", time: "30 min", calories: 480, tags: ["indian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Cut the cauliflower into small florets.",
      "Heat a little oil and soften the onion, garlic, and pepper for 4-5 minutes.",
      "Stir in the curry powder, turmeric, 1 tsp ground cumin, ½ tsp chili flakes and ¾ tsp salt, add the cauliflower and canned tomatoes, and simmer for 12-15 minutes until tender.",
      "Stir in the chickpeas and warm through.",
      "Cook the rice and serve the curry over it."
    ],
    use: [["cauliflower",300],["pepper",2],["onion",1],["garlic",2],["chickpeas",1],["currypowder",1],["freshturmeric",10],["tomatoes",1],["rice",250],["groundcumin",0.33],["chiliflakes",0.5],["salt",0.75]] },

  // ---- Caribbean / African / Surinamese ----
  { id: "jerk-chicken-rice-peas", name: "Jerk Chicken with Rice & Peas",
    group: "caribbean-rice-peas", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 900, tags: ["caribbean", "fancy"], mealPrep: true,
    steps: [
      "Season the chicken with the allspice, chili flakes, garlic, ½ tsp salt, ½ tsp black pepper and ¼ tsp nutmeg, and a squeeze of lime; pan-fry or grill for 10-12 minutes until cooked through.",
      "Meanwhile, cook the rice with ¼ tsp salt and the coconut milk in place of some of the cooking water, according to the package instructions.",
      "Stir the white beans through the rice for the last few minutes of cooking.",
      "Slice the chicken.",
      "Serve the chicken over the coconut rice and beans."
    ],
    use: [["chicken",400],["allspice",2],["chiliflakes",1],["garlic",3],["lime",1],["coconutmilk",1],["whitebeans",1],["rice",250],["salt",0.75],["blackpepper",0.5],["nutmeg",0.25]] },

  { id: "jollof-rice", name: "Jollof Rice with Chicken",
    format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 750, tags: ["african", "cheap"], mealPrep: true,
    steps: [
      "Heat the sunflower oil in a pot and soften the onion, garlic, and pepper for 4-5 minutes.",
      "Stir in the tomato puree, canned tomatoes, 1 tsp curry powder, 2 bay leaves, ¼ tsp cayenne pepper and ¾ tsp salt and cook for 5 minutes.",
      "Add the rice and enough water to cook it according to the package instructions; stir well.",
      "Nestle the chicken pieces into the rice, cover, and simmer for 20-25 minutes until the rice is tender and the chicken cooked through.",
      "Fluff with a fork before serving."
    ],
    use: [["rice",300],["chicken",400],["tomatoes",2],["onion",2],["pepper",1],["garlic",2],["tomatopuree",60],["sunfloweroil",30],["currypowder",0.33],["bayleaves",2],["cayenne",0.25],["salt",0.75]] },

  { id: "roti-kip", name: "Surinamese Chicken Roti",
    format: "flatbread", protein: "chicken", carb: "bread",
    effort: "involved", time: "90 min", calories: 860, tags: ["surinamese", "fancy"], mealPrep: true,
    steps: [
      "Season the chicken with the cumin, turmeric, garlic, allspice, ¾ tsp salt and ¼ tsp black pepper, and pan-fry or simmer in a little water until cooked through and tender, about 20-25 minutes; shred or cube.",
      "Boil the potatoes until just tender, about 12 minutes; add to the chicken.",
      "Make a simple flatbread dough with the wheat flour, ¼ tsp salt, and enough water to form a soft dough; rest for 10 minutes, then roll thin and dry-fry in the sunflower oil for 1-2 minutes per side until puffed and golden.",
      "Warm the chicken and potato filling through.",
      "Serve the roti alongside the chicken and potato filling, or wrapped around it."
    ],
    use: [["chicken",500],["wheatflour",20],["potatoes",300],["groundcumin",1],["freshturmeric",15],["garlic",3],["onion",1],["allspice",2],["sunfloweroil",60],["salt",1],["blackpepper",0.25]] },

  // ---- User-submitted ----
  { id: "ramen-en-somen", name: "Ramen en Somen (Chashu Pork Ramen)",
    group: "ramen", format: "soup", protein: "pork", carb: "noodles",
    effort: "moderate", time: "30 min", calories: 520, tags: ["japanese"], mealPrep: false,
    steps: [
      "Thinly slice the roasted pork (chashu) and cut the corn kernels off the cobs with a sharp knife.",
      "Cook the ramen in plenty of boiling water for about 4 minutes; drain and rinse under cold water.",
      "Heat the peanut oil in a large saucepan over high heat and stir-fry the ginger for 1 minute; add the chicken stock and mirin and bring to the boil, then lower the heat and let the soup simmer for 8 minutes.",
      "Add the pork to the soup and cook for about 5 minutes, then add the corn kernels and spring onion and simmer for a further 5 minutes, until the corn is tender.",
      "Rinse the noodles under hot water to loosen the strands and divide between deep bowls. Ladle over the soup, top each bowl with a little butter, and garnish with spring onion. Serve immediately."
    ],
    use: [["pork",150],["corncob",1.5],["driedramen",150],["peanutoil",1.5],["ginger",4],["chickenstockliquid",1125],["mirin",1.5],["springonion",1.5],["butter",42]] },

  { id: "five-spice-beef", name: "Five-Spice Braised Beef (Chinese Cold Cut)",
    format: "stew", protein: "beef", carb: "none",
    effort: "involved", time: "300 min", calories: 370, tags: ["chinese", "fancy"], mealPrep: true,
    steps: [
      "Cut the beef into 2-3 long strips and place in a pot with the spring onion, ginger, and cognac; add the beef stock, bring to the boil, and skim off any foam.",
      "Cover and simmer gently for 15-20 minutes.",
      "Stir in the light and dark soy sauce, five-spice powder, and rock candy sugar; bring back to the boil, then cover and simmer for a further 25-30 minutes.",
      "Let the beef cool in the braising liquid for 1 hour, then remove and drain, letting it cool completely for a further 3-4 hours.",
      "Just before serving, slice the beef thinly against the grain and scatter over the extra spring onion and a drizzle of sesame oil. The braising liquid can be strained and reused as a base for future batches."
    ],
    use: [["stewingbeef",281],["springonion",1],["ginger",6],["cognac",1.5],["beefstockliquid",563],["soy",23],["darksoysauce",1],["fivespice",0.5],["rockcandysugar",56],["sesameoil",0.5]] },

  // ---- "National home dishes" batch — recipes researched online per country, ingredients
  // substituted for closest NL supermarket/toko availability where the authentic item
  // isn't reasonably obtainable. Several traditional dishes were simplified (e.g. no
  // vine-leaf pilota meatballs in Escudella, no yeasted dumplings in Svíčková) to stay
  // home-cookable; see individual recipe steps for what was streamlined.
  { id: "afghan-naan-dal", name: "Naan-e-Afghani with Red Lentil Dal",
    group: "dal", format: "curry", protein: "lentils", carb: "bread",
    effort: "moderate", time: "90 min", calories: 560, tags: ["afghan", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Mix the wheat flour with the yeast, ¼ tsp salt, yogurt, olive oil, and nigella seeds; knead in warm water until a soft dough forms. Cover and let rise for 45 minutes.",
      "Meanwhile, rinse the red lentils and simmer with the onion, garlic, and cumin in plenty of water for 20-25 minutes until soft and thickened.",
      "Stir the canned tomatoes into the lentils and season with ¾ tsp salt, ½ tsp ground turmeric and ¼ tsp black pepper; simmer for a further 10 minutes.",
      "Divide the dough into pieces, stretch into oval flatbreads, and bake in a very hot oven (or dry, hot pan) for 3-4 minutes per side until puffed and golden.",
      "Serve the warm naan alongside the dal."
    ],
    use: [["wheatflour",20],["yeast",1],["plainyogurt",50],["oliveoil",1],["nigellaseeds",1],["redlentils",200],["onion",1],["garlic",2],["groundcumin",1],["tomatoes",1],["salt",1],["groundturmeric",0.5],["blackpepper",0.25]] },

  { id: "albanian-tave-kosi", name: "Tavë Kosi (Albanian Baked Lamb & Rice in Yogurt)",
    format: "bake", protein: "lamb", carb: "rice",
    effort: "involved", time: "100 min", calories: 700, tags: ["albanian", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C. Brown the lamb in the butter with the garlic, oregano, ½ tsp salt and ¼ tsp black pepper, about 8 minutes.",
      "Stir in the rice and enough water to just cover; simmer for 10 minutes, then transfer to a baking dish.",
      "Whisk the yogurt with the eggs, flour, ¼ tsp salt and ¼ tsp nutmeg until smooth.",
      "Pour the yogurt mixture over the lamb and rice.",
      "Bake for 40-45 minutes until golden and set."
    ],
    use: [["lambmince",400],["rice",60],["butter",30],["garlic",2],["oregano",1],["plainyogurt",400],["eggs",3],["wheatflour",2],["salt",0.75],["blackpepper",0.25],["nutmeg",0.25]] },

  { id: "algerian-couscous", name: "Algerian Couscous with Lamb & Vegetable Stew",
    format: "grain-dish", protein: "lamb", carb: "couscous",
    effort: "moderate", time: "55 min", calories: 620, tags: ["algerian"], mealPrep: true,
    steps: [
      "Brown the lamb in the olive oil with the onion for 5-6 minutes.",
      "Add the carrot, potatoes, tomato puree, cumin, smoked paprika, cinnamon stick, ¾ tsp salt, ½ tsp black pepper and enough water to cover; simmer for 25-30 minutes.",
      "Stir in the chickpeas and simmer for a further 10 minutes.",
      "Cook the couscous according to the package instructions.",
      "Fluff the couscous, ladle the stew and vegetables over the top, and scatter with parsley."
    ],
    use: [["lambmince",350],["onion",1],["carrot",150],["potatoes",300],["chickpeas",1],["tomatopuree",40],["groundcumin",1],["smokedpaprika",1],["cinnamonstick",1],["couscous",250],["oliveoil",2],["freshparsley",8],["salt",0.75],["blackpepper",0.5]] },

  { id: "andorran-escudella", name: "Escudella i Carn d'Olla (Catalan Winter Stew)",
    format: "soup", protein: "chicken", carb: "potato",
    effort: "involved", time: "110 min", calories: 580, tags: ["andorran", "fancy"], mealPrep: true,
    steps: [
      "Place the chicken, chorizo, and bacon lardons in a large pot with plenty of water, 2 bay leaves and ½ tsp black pepper; bring to the boil and skim off any foam.",
      "Add the carrot, turnip, and potatoes and simmer, partly covered, for 40 minutes.",
      "Add the cabbage and chickpeas and simmer for a further 15 minutes.",
      "Lift out the meats, slice, and set aside; add the vermicelli to the broth and cook for 5 minutes.",
      "Serve the broth and vermicelli first, followed by the meats and vegetables, and a scatter of garlic and parsley."
    ],
    use: [["chicken",300],["chorizo",100],["baconlardons",100],["carrot",150],["turnip",1],["potatoes",300],["pointedcabbage",200],["chickpeas",1],["vermicelli",75],["garlic",1],["freshparsley",5],["bayleaves",2],["blackpepper",0.5]] },

  { id: "angolan-funge-moamba", name: "Funge with Moamba de Galinha (Angolan Chicken Stew)",
    group: "palm-oil-chicken", format: "porridge", protein: "chicken", carb: "maize",
    effort: "moderate", time: "55 min", calories: 640, tags: ["angolan", "fancy"], mealPrep: true,
    steps: [
      "Heat the palm oil in a pot and brown the chicken pieces, seasoned with ¾ tsp salt and ¼ tsp black pepper, for 5-6 minutes.",
      "Add the onion, garlic, and chili and cook for 3-4 minutes, then add the tomatoes and okra with enough water to just cover; simmer for 30-35 minutes until the chicken is tender.",
      "Meanwhile, bring water with ¼ tsp salt to the boil in a separate pot and gradually whisk in the cornmeal, stirring constantly until it forms a smooth, thick, elastic dough, about 10 minutes.",
      "Shape the funge into a mound on each plate.",
      "Serve the chicken stew spooned over and around the funge."
    ],
    use: [["chicken",450],["palmoil",2],["onion",1],["garlic",2],["chilipepper",1],["tomatoes",1],["okra",100],["cornmeal",200],["salt",1],["blackpepper",0.25]] },

  { id: "antiguan-fungee-pepperpot", name: "Fungee and Pepperpot (Antigua & Barbuda)",
    format: "porridge", protein: "pork", carb: "maize",
    effort: "moderate", time: "50 min", calories: 560, tags: ["antiguan"], mealPrep: true,
    steps: [
      "Brown the pork and bacon in a pot for 5 minutes; add the onion, garlic, thyme, chili, ¾ tsp salt and ¼ tsp black pepper and cook for 3-4 minutes.",
      "Add the spinach and half the okra with enough water to cover; simmer for 25-30 minutes until the meat is tender.",
      "Bring a separate pot of water to the boil with the remaining okra and ¼ tsp salt; gradually whisk in the cornmeal, stirring constantly until thick and smooth, about 10 minutes; stir in the butter.",
      "Shape the fungee (cornmeal dough) into mounds on plates.",
      "Ladle the pepperpot stew alongside."
    ],
    use: [["pork",300],["bacon",50],["spinach",200],["okra",150],["onion",1],["garlic",2],["freshthyme",3],["chilipepper",1],["cornmeal",150],["butter",20],["salt",1],["blackpepper",0.25]] },

  { id: "argentinian-milanesa", name: "Milanesa (Argentinian Breaded Beef Cutlets)",
    group: "breaded-cutlet", format: "fried", protein: "beef", carb: "potato",
    effort: "quick", time: "25 min", calories: 650, tags: ["argentinian", "cheap"], mealPrep: false,
    steps: [
      "Pound the steaks thin between sheets of cling film.",
      "Whisk the eggs with the garlic, parsley, ½ tsp salt and ¼ tsp black pepper; dip each steak in the egg mixture, then coat in breadcrumbs.",
      "Heat the olive oil in a pan and fry the cutlets for 3-4 minutes per side until golden and cooked through.",
      "Meanwhile, cut the potatoes into wedges and roast or fry with ¼ tsp salt until golden.",
      "Serve the milanesas with the potatoes and a squeeze of lemon."
    ],
    use: [["beefsteak",2],["eggs",2],["breadcrumbs",100],["garlic",2],["freshparsley",8],["oliveoil",2],["lemon",1],["potatoes",500],["salt",0.75],["blackpepper",0.25]] },

  { id: "armenian-khorovats", name: "Khorovats (Armenian Grilled Meat Skewers)",
    group: "grilled-mince-skewers", format: "grill", protein: "lamb", carb: "bread",
    effort: "moderate", time: "40 min", calories: 620, tags: ["armenian"], mealPrep: false,
    steps: [
      "Mix the lamb with half the onion (grated), garlic, smoked paprika, cumin, ½ tsp salt, ½ tsp black pepper and a little olive oil; shape onto skewers or into patties and marinate for at least 30 minutes.",
      "Grill or pan-fry the skewers for 8-10 minutes, turning, until browned and cooked through.",
      "Thinly slice the remaining onion and toss with a squeeze of lemon.",
      "Warm the pita bread.",
      "Serve the skewers with the pita, pickled onion, and parsley."
    ],
    use: [["lambmince",450],["onion",2],["garlic",2],["smokedpaprika",1],["groundcumin",1],["oliveoil",2],["lemon",1],["freshparsley",8],["pita",3],["salt",0.5],["blackpepper",0.5]] },

  { id: "australian-roast-lamb", name: "Sunday Roast Lamb with Vegetables",
    group: "sunday-roast", format: "grill", protein: "lamb", carb: "potato",
    effort: "involved", time: "90 min", calories: 680, tags: ["australian", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 200°C. Rub the lamb with olive oil, crushed garlic, thyme, lemon zest, ½ tsp salt and ½ tsp black pepper.",
      "Roast for 20 minutes, then reduce the heat to 180°C and roast for a further 45-50 minutes until cooked to your liking.",
      "Toss the potatoes and carrot in a little oil with ¼ tsp salt and 1 tsp dried rosemary and roast alongside for the last 40 minutes, turning once.",
      "Boil the peas for the last 4-5 minutes.",
      "Rest the lamb for 10 minutes before carving and serve with the roasted vegetables."
    ],
    use: [["lambleg",1000],["garlic",4],["freshthyme",4],["lemon",1],["oliveoil",2],["potatoes",600],["carrot",200],["peas",150],["salt",0.75],["blackpepper",0.5],["driedrosemary",1]] },

  { id: "austrian-wiener-schnitzel", name: "Wiener Schnitzel with Potato Salad",
    group: "breaded-cutlet", format: "fried", protein: "beef", carb: "potato",
    effort: "quick", time: "30 min", calories: 700, tags: ["austrian", "cheap"], mealPrep: false,
    steps: [
      "Pound the veal thin, season with ½ tsp salt and ¼ tsp black pepper, and coat in flour, then beaten egg, then breadcrumbs.",
      "Fry in the butter for 2-3 minutes per side until golden and cooked through.",
      "Meanwhile, boil the potatoes until tender, about 15 minutes; slice while warm.",
      "Toss the warm potatoes with the mustard, olive oil, thinly sliced onion and ¼ tsp salt.",
      "Serve the schnitzel with the potato salad and a lemon wedge."
    ],
    use: [["veal",260],["wheatflour",6],["eggs",2],["breadcrumbs",100],["butter",30],["potatoes",500],["mustard",1],["oliveoil",2],["onion",1],["lemon",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "azerbaijani-shah-plov", name: "Shah Plov (Azerbaijani Saffron Rice with Chicken)",
    group: "spiced-meat-pilaf", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "55 min", calories: 720, tags: ["azerbaijani", "fancy"], mealPrep: true,
    steps: [
      "Soak the saffron in a spoonful of hot water.",
      "Season the chicken with ¼ tsp salt and ½ tsp ground cinnamon and brown it in half the butter with the onion for 8-10 minutes until cooked through; set aside.",
      "Cook the rice with ½ tsp salt according to the package instructions, stirring in the saffron water for the last few minutes so it turns golden.",
      "Melt the remaining butter and gently warm the dried apricots, raisins, and walnuts for 2-3 minutes.",
      "Serve the saffron rice topped with the chicken and the fruit-and-nut mixture."
    ],
    use: [["chicken",400],["rice",250],["butter",40],["saffron",4],["onion",1],["driedapricots",50],["raisins",40],["walnuts",30],["salt",0.75],["groundcinnamon",0.5]] },

  { id: "bahamian-peas-rice", name: "Bahamian Peas 'n' Rice with Chicken",
    group: "caribbean-rice-peas", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 650, tags: ["bahamian", "cheap"], mealPrep: true,
    steps: [
      "Fry the bacon in a pot for 3-4 minutes, then brown the chicken pieces for 6-8 minutes.",
      "Add the onion and cook for 3-4 minutes, then stir in the tomato puree, canned tomatoes, thyme, ¾ tsp salt and ¼ tsp black pepper.",
      "Add the pigeon peas, rice, and enough water to cook the rice according to the package instructions.",
      "Cover and simmer until the rice is tender and the liquid absorbed, about 18-20 minutes.",
      "Fluff with a fork before serving."
    ],
    use: [["chicken",400],["pigeonpeas",1],["rice",250],["bacon",50],["onion",1],["tomatopuree",30],["freshthyme",3],["tomatoes",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "bahraini-machboos", name: "Chicken Machboos (Bahraini Spiced Rice)",
    group: "spiced-meat-pilaf", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "55 min", calories: 700, tags: ["bahraini", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken in the butter for 6-8 minutes; set aside.",
      "Soften the onion and garlic in the same pot for 4-5 minutes, then stir in the tomato puree, baharat, cinnamon stick, ½ tsp ground turmeric and ¾ tsp salt.",
      "Return the chicken, add the pierced dried limes and enough water to cook the rice according to the package instructions.",
      "Add the rice, cover, and simmer until tender and the liquid is absorbed, about 18-20 minutes.",
      "Fluff and serve with the chicken on top."
    ],
    use: [["chicken",450],["rice",250],["onion",1],["garlic",2],["tomatopuree",40],["baharat",2],["driedlime",2],["cinnamonstick",1],["butter",20],["groundturmeric",0.5],["salt",0.75]] },

  { id: "bangladeshi-chicken-pulao", name: "Morog Pulao (Bangladeshi Chicken Pulao)",
    group: "spiced-meat-pilaf", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 680, tags: ["bangladeshi", "fancy"], mealPrep: true,
    steps: [
      "Marinate the chicken in the yogurt with the garlic and ginger for 15 minutes if time allows.",
      "Melt the butter and soften the onion with the cinnamon stick, cardamom and 2 bay leaves for 4-5 minutes.",
      "Add the chicken and cook for 6-8 minutes, then add the rice, ¾ tsp salt and enough water to cook it according to the package instructions.",
      "Stir in the raisins and cashews, cover, and simmer until the rice is tender, about 18 minutes.",
      "Fluff with a fork before serving."
    ],
    use: [["chicken",400],["rice",250],["onion",1],["garlic",2],["ginger",15],["cinnamonstick",1],["groundcardamom",1],["plainyogurt",100],["raisins",30],["cashews",30],["butter",20],["bayleaves",2],["salt",0.75]] },

  { id: "barbadian-rice-peas", name: "Bajan Rice and Peas with Chicken",
    group: "caribbean-rice-peas", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 690, tags: ["barbadian", "cheap"], mealPrep: true,
    steps: [
      "Season the chicken with the five spice, ½ tsp salt and ¼ tsp black pepper and pan-fry for 6-8 minutes until browned and cooked through.",
      "In a pot, soften the onion and garlic for 3-4 minutes, then add the pigeon peas, coconut milk, thyme, and rice.",
      "Add ¼ tsp salt and enough water to cook the rice according to the package instructions; cover and simmer until tender, about 18-20 minutes.",
      "Fluff the rice and peas.",
      "Serve topped with the chicken."
    ],
    use: [["chicken",400],["pigeonpeas",1],["rice",250],["coconutmilk",1],["onion",1],["garlic",2],["freshthyme",3],["fivespice",0.5],["salt",0.75],["blackpepper",0.25]] },

  { id: "belarusian-draniki", name: "Draniki (Belarusian Potato Pancakes)",
    group: "potato-pancakes", format: "potato-plate", protein: "none", carb: "potato",
    effort: "quick", time: "30 min", calories: 480, tags: ["belarusian", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Coarsely grate the potatoes and onion; squeeze out as much liquid as possible.",
      "Mix with the eggs and cornstarch, and season with ¾ tsp salt and ¼ tsp black pepper.",
      "Heat the olive oil in a pan and fry spoonfuls of the mixture, flattened, for 3-4 minutes per side until golden and crisp.",
      "Drain on paper towels.",
      "Serve hot with a dollop of sour cream."
    ],
    use: [["potatoes",600],["onion",1],["eggs",2],["cornstarch",2],["oliveoil",3],["sourcream",60],["salt",0.75],["blackpepper",0.25]] },

  { id: "belgian-carbonnade", name: "Carbonnade Flamande with Frites",
    format: "stew", protein: "beef", carb: "potato",
    effort: "moderate", time: "140 min", calories: 720, tags: ["belgian", "fancy"], mealPrep: true,
    steps: [
      "Brown the beef in batches in a pot; set aside.",
      "Soften the onion in the same pot for 6-8 minutes, then return the beef and add the beer, thyme, sugar, 2 bay leaves, ¾ tsp salt and ½ tsp black pepper.",
      "Stir in the mustard and bring to a simmer.",
      "Cover and simmer gently for 90-100 minutes until the beef is very tender, stirring occasionally.",
      "Bake the frites according to the package instructions and serve alongside."
    ],
    use: [["stewingbeef",450],["darkbeer",500],["onion",2],["mustard",1],["driedthyme",2],["sugar",1],["frenchfries",450],["bayleaves",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "belizean-stew-chicken", name: "Belizean Stew Chicken with Coconut Rice & Beans",
    format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 700, tags: ["belizean"], mealPrep: true,
    steps: [
      "Marinate the chicken in lime juice, cumin, thyme, smoked paprika, ½ tsp salt and ½ tsp black pepper for 15 minutes if time allows.",
      "Heat the sugar in a pot until it just starts to caramelize, then add the chicken and brown for 5-6 minutes.",
      "Add the onion and garlic and enough water to make a sauce; cover and simmer for 20-25 minutes until the chicken is cooked through.",
      "Meanwhile, cook the rice with the coconut milk, black beans and ¼ tsp salt according to the rice package instructions.",
      "Serve the stewed chicken over the coconut rice and beans."
    ],
    use: [["chicken",450],["lime",1],["groundcumin",1],["freshthyme",3],["smokedpaprika",1],["sugar",1],["oliveoil",2],["rice",250],["coconutmilk",1],["blackbeans",1],["onion",1],["garlic",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "beninese-amiwo", name: "Amiwo (Beninese Corn Dough with Tomato Sauce)",
    format: "porridge", protein: "seafood", carb: "maize",
    effort: "moderate", time: "40 min", calories: 480, tags: ["beninese", "cheap"], mealPrep: true,
    steps: [
      "Heat the oil in a pan and soften the onion and garlic for 3-4 minutes.",
      "Stir in the tomato puree, chili, ½ tsp salt and ¼ tsp black pepper, add the prawns, and cook for 3-4 minutes until pink.",
      "In a separate pot, bring water with ¼ tsp salt to the boil and gradually whisk in the cornmeal, stirring constantly until it forms a smooth, thick dough, about 10 minutes.",
      "Stir half the tomato-prawn sauce through the cornmeal dough.",
      "Serve the cornmeal mounded on plates with the remaining sauce spooned over."
    ],
    use: [["prawns",150],["tomatopuree",70],["onion",1],["garlic",2],["chilipepper",1],["cornmeal",250],["oliveoil",2],["salt",0.75],["blackpepper",0.25]] },

  { id: "bhutanese-ema-datshi", name: "Ema Datshi (Bhutanese Chili Cheese Stew)",
    format: "stew", protein: "cheese", carb: "rice",
    effort: "quick", time: "25 min", calories: 520, tags: ["bhutanese", "vegetarian"], mealPrep: false,
    steps: [
      "Halve the chilies lengthwise (deseed for less heat) and slice the onion.",
      "Melt the butter in a pan and soften the onion and garlic for 3-4 minutes.",
      "Add the chilies and tomato with a splash of water; simmer for 8-10 minutes until the chilies are tender.",
      "Crumble in the feta and stir gently until it softens into the sauce, about 3-4 minutes.",
      "Scatter with spring onion and serve over cooked rice."
    ],
    use: [["chilipepper",6],["onion",1],["garlic",2],["butter",20],["feta",200],["freshtomato",2],["springonion",2],["rice",250]] },

  { id: "bolivian-sopa-de-mani", name: "Sopa de Maní (Bolivian Peanut Soup)",
    format: "soup", protein: "beef", carb: "potato",
    effort: "moderate", time: "40 min", calories: 560, tags: ["bolivian"], mealPrep: true,
    steps: [
      "Brown the beef in a pot for 5-6 minutes; add the onion, carrot, celery, pepper, and garlic and cook for 5 minutes.",
      "Stir in the cumin, then add the chicken stock and potatoes; simmer for 15 minutes.",
      "Whisk the peanut butter with a ladle of the hot broth until smooth, then stir back into the pot.",
      "Add the peas and simmer for a further 5-8 minutes until the potatoes are tender.",
      "Season with ¼ tsp black pepper and serve hot."
    ],
    use: [["beef",300],["onion",1],["carrot",150],["celery",50],["pepper",1],["garlic",2],["potatoes",300],["peanutbutter",6],["groundcumin",1],["chickenstockliquid",600],["peas",100],["blackpepper",0.25]] },

  { id: "botswanan-seswaa-pap", name: "Seswaa with Pap (Botswanan Shredded Beef & Maize Porridge)",
    format: "porridge", protein: "beef", carb: "maize",
    effort: "moderate", time: "75 min", calories: 560, tags: ["botswanan", "cheap"], mealPrep: true,
    steps: [
      "Place the beef in a pot with the onion and enough water to cover; bring to the boil and simmer, partly covered, for 60 minutes until very tender.",
      "Remove the beef and shred or pound it coarsely with two forks; season with ¾ tsp salt and ¼ tsp black pepper and moisten with a little of the cooking liquid.",
      "Bring fresh water with ¼ tsp salt to the boil in a separate pot and gradually whisk in the cornmeal, stirring constantly until thick and smooth, about 10 minutes.",
      "Shape the pap into mounds.",
      "Serve the shredded beef alongside the pap."
    ],
    use: [["stewingbeef",450],["onion",1],["cornmeal",250],["salt",1],["blackpepper",0.25]] },

  { id: "bosnian-burek", name: "Burek (Bosnian Meat-Filled Filo Pie)",
    group: "filo-pie", format: "pie", protein: "beef", carb: "pastry",
    effort: "moderate", time: "60 min", calories: 620, tags: ["bosnian", "fancy"], mealPrep: true,
    steps: [
      "Preheat the oven to 190°C.",
      "Mix the raw ground beef with the finely diced onion, parsley, ¼ tsp salt and ½ tsp black pepper. Do not cook it first.",
      "Layer the puff pastry sheets in a round baking dish, brushing lightly with oil between layers, then spread the raw meat filling over.",
      "Roll or fold the pastry over the filling into a coil or layered pie shape.",
      "Brush with oil and bake for 35-40 minutes until golden and the meat is cooked through."
    ],
    use: [["beef",350],["onion",1],["puffpastry",5],["oliveoil",2],["freshparsley",8],["salt",0.25],["blackpepper",0.5]] },

  { id: "brazilian-feijoada", name: "Feijoada-Style Black Beans and Rice",
    group: "black-beans-rice", format: "rice-dish", protein: "beans", carb: "rice",
    effort: "moderate", time: "45 min", calories: 680, tags: ["brazilian", "cheap"], mealPrep: true,
    steps: [
      "Fry the bacon and chorizo in a pot for 5-6 minutes until browned.",
      "Add the onion and garlic and cook for 4-5 minutes.",
      "Stir in the black beans with their liquid, 2 bay leaves and ¼ tsp black pepper, and simmer for 20-25 minutes, mashing some beans for a thicker sauce.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Serve the beans over the rice with the diced fresh tomato on top."
    ],
    use: [["blackbeans",3],["bacon",100],["chorizo",100],["onion",1],["garlic",3],["rice",250],["freshtomato",2],["bayleaves",2],["blackpepper",0.25]] },

  { id: "bruneian-nasi-lemak", name: "Nasi Lemak (Coconut Rice with Sambal & Anchovies)",
    format: "rice-dish", protein: "egg", carb: "rice",
    effort: "moderate", time: "40 min", calories: 620, tags: ["bruneian", "fancy"], mealPrep: false,
    steps: [
      "Cook the rice with the coconut milk, ginger, and ¼ tsp salt according to the package instructions.",
      "Fry the dried anchovies in a dry pan until crisp; set aside, then toast the peanuts in the same pan.",
      "Soften the onion in a little oil and stir in the sambal oelek to make a quick sambal sauce.",
      "Boil or fry the eggs to your liking.",
      "Serve the coconut rice with the sambal, fried anchovies, peanuts, egg, and sliced cucumber arranged alongside."
    ],
    use: [["rice",250],["coconutmilk",1],["ginger",10],["driedanchovies",30],["peanuts",30],["eggs",3],["cucumber",1],["sambaloelek",2],["onion",1],["salt",0.25]] },

  { id: "bulgarian-banitsa", name: "Banitsa (Bulgarian Cheese & Yogurt Filo Pie)",
    group: "filo-pie", format: "pie", protein: "cheese", carb: "pastry",
    effort: "moderate", time: "50 min", calories: 560, tags: ["bulgarian", "vegetarian"], mealPrep: true,
    steps: [
      "Preheat the oven to 180°C and melt the butter.",
      "Crumble the feta and whisk with the eggs and yogurt into a loose mixture.",
      "Brush a baking dish and each pastry sheet with butter; scrunch or layer the sheets loosely into the dish, spooning the cheese mixture between layers.",
      "Pour any remaining mixture over the top.",
      "Bake for 30-35 minutes until golden and puffed."
    ],
    use: [["puffpastry",6],["feta",250],["eggs",4],["plainyogurt",150],["butter",30]] },

  { id: "burkinabe-to", name: "Tô with Peanut Sauce (Burkinabé Millet Porridge)",
    group: "millet-peanut-sauce", format: "porridge", protein: "none", carb: "millet",
    effort: "quick", time: "35 min", calories: 520, tags: ["burkinabe", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat the oil and soften the onion, garlic, and chili for 3-4 minutes.",
      "Add the canned tomatoes and simmer for 8-10 minutes, then whisk in the peanut butter until smooth.",
      "Stir in the spinach and ¾ tsp salt, and simmer for a further 5 minutes.",
      "Bring water to the boil in a separate pot and gradually whisk in the millet flour, stirring constantly until it forms a smooth, thick dough, about 8-10 minutes.",
      "Shape the tô into mounds and serve with the peanut sauce."
    ],
    use: [["milletflour",250],["peanutbutter",6],["tomatoes",1],["onion",1],["garlic",2],["spinach",150],["chilipepper",1],["salt",0.75]] },

  { id: "burundian-ugali-beans", name: "Ugali with Bean Stew (Burundian Ibiharage)",
    group: "maize-porridge-beans", format: "porridge", protein: "beans", carb: "maize",
    effort: "quick", time: "35 min", calories: 480, tags: ["burundian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion and garlic for 3-4 minutes.",
      "Add the canned tomatoes and kidney beans with their liquid; simmer for 15-20 minutes until thickened.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Bring water to the boil in a separate pot and gradually whisk in the cornmeal, stirring constantly until thick and smooth, about 10 minutes.",
      "Shape the ugali into mounds and serve with the bean stew."
    ],
    use: [["kidneybeans",2],["onion",1],["tomatoes",1],["garlic",2],["cornmeal",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "caboverdean-cachupa", name: "Cachupa (Cabo Verdean Corn & Bean Stew)",
    format: "stew", protein: "pork", carb: "maize",
    effort: "involved", time: "90 min", calories: 620, tags: ["caboverdean", "fancy"], mealPrep: true,
    steps: [
      "Brown the pork and chorizo in a large pot for 6-8 minutes.",
      "Add the onion and garlic and cook for 4-5 minutes, then add the canned tomatoes, 2 bay leaves and enough water to cover generously.",
      "Simmer for 30 minutes, then add the sweet potato and simmer for 15 minutes more.",
      "Stir in the sweetcorn, kidney beans, and cabbage, and simmer for a further 15-20 minutes until everything is tender.",
      "Season with ¼ tsp black pepper and serve in deep bowls."
    ],
    use: [["pork",300],["chorizo",100],["sweetcorn",1],["kidneybeans",2],["onion",1],["garlic",2],["sweetpotato",250],["pointedcabbage",200],["tomatoes",1],["bayleaves",2],["blackpepper",0.25]] },

  { id: "cambodian-samlor-korko", name: "Samlor Korko (Cambodian Mixed Vegetable & Pork Soup)",
    format: "soup", protein: "pork", carb: "rice",
    effort: "moderate", time: "45 min", calories: 560, tags: ["cambodian"], mealPrep: true,
    steps: [
      "Bruise the lemongrass and blend or finely chop with the turmeric, garlic, and shallot into a rough paste.",
      "Brown the pork in a pot with the paste for 5-6 minutes.",
      "Add enough water to make a soup, then add the pumpkin and simmer for 10 minutes.",
      "Add the green beans and diced eggplant and simmer for a further 10-12 minutes until all the vegetables are tender.",
      "Stir in the fish sauce and a cornstarch slurry to thicken slightly; serve with rice."
    ],
    use: [["pork",300],["lemongrass",2],["freshturmeric",10],["garlic",2],["shallot",2],["pumpkin",300],["greenbeans",200],["eggplant",1],["fishsauce",2],["cornstarch",1],["rice",250]] },

  { id: "cameroonian-ndole", name: "Ndolé (Cameroonian Peanut & Spinach Stew)",
    group: "peanut-stew", format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "45 min", calories: 620, tags: ["cameroonian"], mealPrep: true,
    steps: [
      "Brown the beef in a pot for 5-6 minutes; add the onion, garlic, ginger, and chili and cook for 4-5 minutes.",
      "Stir in the peanut butter with enough water to make a thick sauce; simmer for 15 minutes.",
      "Add the spinach and prawns and simmer for a further 8-10 minutes until the spinach is tender and the prawns pink.",
      "Season with ½ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["beef",300],["prawns",100],["spinach",400],["peanutbutter",8],["onion",1],["garlic",2],["ginger",10],["chilipepper",1],["rice",250],["salt",0.5],["blackpepper",0.25]] },

  { id: "canadian-tourtiere", name: "Tourtière (Québécois Spiced Pork Pie)",
    group: "meat-pie", format: "pie", protein: "pork", carb: "pastry",
    effort: "involved", time: "1 hr 15 min", calories: 720, tags: ["canadian", "hearty"], mealPrep: true,
    steps: [
      "Boil the peeled, diced potatoes until very soft, about 15 minutes; drain and mash roughly.",
      "Meanwhile, brown the finely chopped pork and the ground beef with the onion and garlic for 8-10 minutes, breaking it up.",
      "Stir in the crushed allspice, cinnamon and cloves and about 100 ml water; simmer for 10 minutes until the liquid is absorbed.",
      "Mix in the mashed potato and season with ½ tsp salt and ½ tsp black pepper; let the filling cool slightly.",
      "Line a baking dish with puff pastry, spoon in the filling and cover with a pastry lid; cut a small vent in the top.",
      "Bake at 200°C for 30-35 minutes until deep golden."
    ],
    use: [["pork",300],["beef",200],["potatoes",300],["onion",1],["garlic",2],["allspice",2],["groundcinnamon",1],["cloves",1],["puffpastry",3],["salt",0.5],["blackpepper",0.5]] },

  { id: "centralafrican-poulet-moambe", name: "Poulet Moambé (Central African Peanut Chicken Stew)",
    group: "peanut-stew", format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 680, tags: ["centralafrican", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken in a pot for 6-8 minutes; add the onion, garlic, ginger, and chili and cook for 4-5 minutes.",
      "Stir in the tomato puree and peanut butter with enough water to make a sauce; simmer for 20-25 minutes until the chicken is cooked through.",
      "Add the spinach and simmer for a further 5 minutes until wilted.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["chicken",450],["peanutbutter",8],["onion",1],["garlic",2],["ginger",10],["chilipepper",1],["tomatopuree",40],["spinach",150],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "chadian-boule-sauce", name: "Boule with Peanut Sauce (Chadian Millet Dough)",
    group: "millet-peanut-sauce", format: "porridge", protein: "none", carb: "millet",
    effort: "quick", time: "35 min", calories: 500, tags: ["chadian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion and chili for 3-4 minutes.",
      "Add the canned tomatoes and diced sweet potato; simmer for 12-15 minutes until the sweet potato is tender.",
      "Whisk in the peanut butter and ¾ tsp salt until smooth and simmer for a further 3-4 minutes.",
      "Bring water to the boil in a separate pot and gradually whisk in the millet flour, stirring constantly until thick and smooth, about 8-10 minutes.",
      "Shape the boule into mounds and serve with the peanut sauce."
    ],
    use: [["milletflour",250],["peanutbutter",6],["sweetpotato",200],["tomatoes",1],["onion",1],["chilipepper",1],["salt",0.75]] },

  { id: "chilean-porotos-con-riendas", name: "Porotos con Riendas (Chilean Bean & Spaghetti Stew)",
    format: "stew", protein: "pork", carb: "pasta",
    effort: "moderate", time: "45 min", calories: 580, tags: ["chilean", "cheap"], mealPrep: true,
    steps: [
      "Brown the chorizo in a pot for 3-4 minutes; add the onion and cook for 4-5 minutes.",
      "Add the pumpkin, white beans, oregano, and smoked paprika with the chicken stock; simmer for 15-18 minutes until the pumpkin is tender.",
      "Break the spaghetti into short lengths and add to the pot.",
      "Simmer for a further 10-12 minutes until the pasta is cooked.",
      "Season with ¼ tsp black pepper and serve hot."
    ],
    use: [["whitebeans",2],["chorizo",150],["pumpkin",250],["onion",1],["oregano",1],["smokedpaprika",1],["spaghetti",150],["chickenstockliquid",400],["blackpepper",0.25]] },

  { id: "chinese-tomato-egg-rice", name: "Stir-Fried Tomato and Egg with Rice",
    format: "stir-fry", protein: "egg", carb: "rice",
    effort: "quick", time: "15 min", calories: 480, tags: ["chinese", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Cook the rice according to the package instructions.",
      "Whisk the eggs with ¼ tsp black pepper; scramble in a hot, oiled wok until just set, then remove.",
      "Cut the tomatoes into wedges and stir-fry in the same wok for 2-3 minutes until softened.",
      "Stir in the soy sauce and sugar, return the egg, and toss gently to combine, breaking the egg into large curds.",
      "Drizzle with sesame oil, scatter with spring onion, and serve over rice."
    ],
    use: [["eggs",6],["freshtomato",4],["springonion",2],["soy",15],["sesameoil",1],["sugar",1],["rice",250],["blackpepper",0.25]] },

  { id: "colombian-ajiaco", name: "Ajiaco (Colombian Chicken & Potato Soup)",
    format: "soup", protein: "chicken", carb: "potato",
    effort: "moderate", time: "50 min", calories: 560, tags: ["colombian"], mealPrep: true,
    steps: [
      "Simmer the chicken with the onion, garlic, oregano, and chicken stock for 20 minutes until cooked through; shred the chicken and return to the pot.",
      "Add the potatoes and simmer for 15-18 minutes, mashing some of the potato against the side of the pot to thicken the soup.",
      "Add the corn kernels (cut from the cob) and simmer for a further 5 minutes.",
      "Season with ¼ tsp black pepper.",
      "Serve with a spoonful of sour cream, capers, and sliced avocado on the side."
    ],
    use: [["chicken",400],["potatoes",500],["corncob",1.5],["onion",1],["garlic",2],["oregano",1],["chickenstockliquid",700],["sourcream",60],["capers",20],["avocado",1],["blackpepper",0.25]] },

  { id: "comorian-fish-coconut-curry", name: "Comorian Coconut Fish Curry",
    group: "coconut-fish-curry", format: "curry", protein: "fish", carb: "rice",
    effort: "quick", time: "30 min", calories: 540, tags: ["comorian"], mealPrep: false,
    steps: [
      "Heat a little oil and soften the onion, garlic, and ginger for 3-4 minutes.",
      "Add the tomato, turmeric, 1 tsp curry powder and ¾ tsp salt and cook for 3-4 minutes, then add the coconut milk and diced potatoes; simmer for 12-15 minutes until the potatoes are tender.",
      "Cut the cod into chunks and gently simmer in the sauce for 6-8 minutes until just cooked through.",
      "Meanwhile, cook the rice according to the package instructions.",
      "Serve the fish curry over the rice."
    ],
    use: [["codfillet",450],["coconutmilk",1],["onion",1],["garlic",2],["ginger",10],["freshtomato",2],["freshturmeric",10],["potatoes",300],["rice",250],["currypowder",0.33],["salt",0.75]] },

  { id: "congolese-pondu", name: "Pondu (Congolese Spinach & Peanut Stew)",
    group: "peanut-stew", format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "40 min", calories: 560, tags: ["congolese"], mealPrep: true,
    steps: [
      "Heat the palm oil and brown the beef for 5 minutes; add the onion, garlic, and chili and cook for 4-5 minutes.",
      "Add the spinach in batches with a splash of water and let it wilt down, about 8-10 minutes.",
      "Whisk in the peanut butter and simmer for a further 5-8 minutes until well combined.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["spinach",500],["palmoil",2],["onion",1],["garlic",2],["peanutbutter",6],["beef",200],["chilipepper",1],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "congo-republic-moambe", name: "Moambe Chicken with Rice (Republic of the Congo)",
    group: "palm-oil-chicken", format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 650, tags: ["congorepublic", "fancy"], mealPrep: true,
    steps: [
      "Heat the palm oil and brown the chicken pieces for 6-8 minutes.",
      "Add the onion, garlic, and chili and cook for 4-5 minutes, then stir in the tomato puree and enough water to make a sauce.",
      "Add the diced eggplant and simmer for 20-25 minutes until the chicken is cooked through and the eggplant tender.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["chicken",450],["palmoil",2],["onion",1],["garlic",2],["chilipepper",1],["tomatopuree",40],["eggplant",1],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "costarican-gallo-pinto", name: "Gallo Pinto (Costa Rican Rice and Beans)",
    group: "black-beans-rice", format: "rice-dish", protein: "beans", carb: "rice",
    effort: "quick", time: "20 min", calories: 480, tags: ["costarican", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat the olive oil and soften the onion, pepper, and garlic for 4-5 minutes.",
      "Add the black beans with a little of their liquid and simmer for 5 minutes.",
      "Stir in the cooked rice and Worcestershire sauce, and fry together for 5-6 minutes until well combined and lightly toasted.",
      "Season with ¼ tsp salt and ¼ tsp black pepper.",
      "Scatter with cilantro and serve, traditionally with eggs on the side."
    ],
    use: [["blackbeans",2],["rice",300],["onion",1],["pepper",1],["garlic",2],["freshcilantro",10],["worcestershiresauce",2],["oliveoil",2],["salt",0.25],["blackpepper",0.25]] },

  { id: "ivorian-attieke-poisson", name: "Attiéké with Grilled Fish (Ivorian Cassava Couscous)",
    format: "grain-dish", protein: "fish", carb: "couscous",
    effort: "quick", time: "30 min", calories: 480, tags: ["ivorian"], mealPrep: false,
    steps: [
      "Season the fish with garlic, ¾ tsp salt, ¼ tsp black pepper and a squeeze of lime juice; let marinate for 10 minutes.",
      "Grill or pan-fry the fish for 4-5 minutes per side until cooked through and lightly charred.",
      "Steam the attiéké according to the package instructions (or microwave with a splash of water for 3-4 minutes) until fluffy.",
      "Dice the tomatoes, cucumber, and onion, and toss with chili and a squeeze of lime for a fresh side salad.",
      "Serve the attiéké with the grilled fish and salad."
    ],
    use: [["codfillet",450],["lime",1],["garlic",2],["attieke",300],["freshtomato",3],["cucumber",1],["onion",1],["chilipepper",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "croatian-cevapi-potato-salad", name: "Grilled Ćevapi with Potato Salad",
    group: "grilled-mince-skewers", format: "grill", protein: "beef", carb: "potato",
    effort: "quick", time: "35 min", calories: 620, tags: ["croatian", "cheap"], mealPrep: false,
    steps: [
      "Mix the ground beef with the garlic, smoked paprika, ¾ tsp salt and ½ tsp black pepper; shape into small finger-shaped sausages.",
      "Boil the potatoes until tender, about 15-18 minutes; drain and slice while warm.",
      "Toss the warm potatoes with the thinly sliced onion, olive oil, ¼ tsp salt and a splash of lemon juice.",
      "Grill or pan-fry the ćevapi for 8-10 minutes, turning, until browned and cooked through.",
      "Serve the ćevapi with the warm potato salad."
    ],
    use: [["beef",400],["garlic",3],["smokedpaprika",1],["potatoes",600],["onion",1],["oliveoil",3],["salt",1],["blackpepper",0.5]] },

  { id: "cuban-moros-y-cristianos", name: "Moros y Cristianos (Cuban Black Beans and Rice)",
    group: "black-beans-rice", format: "rice-dish", protein: "beans", carb: "rice",
    effort: "moderate", time: "40 min", calories: 580, tags: ["cuban", "cheap"], mealPrep: true,
    steps: [
      "Fry the bacon in a pot for 3-4 minutes; add the onion, pepper, and garlic and cook for 4-5 minutes.",
      "Stir in the oregano, cumin and 1 bay leaf, then add the black beans with their liquid and simmer for 10 minutes.",
      "Add the rice, ¾ tsp salt and enough water to cook it according to the package instructions.",
      "Cover and simmer until the rice is tender, about 18 minutes.",
      "Fluff with a fork and serve with a squeeze of lime."
    ],
    use: [["blackbeans",2],["rice",250],["bacon",60],["onion",1],["pepper",1],["garlic",2],["oregano",1],["groundcumin",1],["lime",1],["bayleaves",1],["salt",0.75]] },

  { id: "cypriot-koupepia", name: "Koupepia (Cypriot Stuffed Vine Leaves)",
    group: "stuffed-leaves-veg", format: "stuffed", protein: "beef", carb: "rice",
    effort: "involved", time: "75 min", calories: 560, tags: ["cypriot", "fancy"], mealPrep: true,
    steps: [
      "Rinse the vine leaves. Mix the ground beef with the rice, grated onion, parsley, mint, cinnamon, ¾ tsp salt and ½ tsp black pepper.",
      "Place a spoonful of filling on each vine leaf and roll up tightly, tucking in the sides.",
      "Layer the rolls snugly in a pot, pour over the canned tomatoes and enough water to just cover, and weigh down with a small plate.",
      "Cover and simmer gently for 45-50 minutes until the rice is cooked and the leaves tender.",
      "Serve warm with a squeeze of lemon."
    ],
    use: [["vineleaves",200],["beef",350],["rice",100],["onion",1],["freshparsley",10],["freshmint",8],["groundcinnamon",1],["tomatoes",1],["lemon",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "czech-svickova", name: "Svíčková (Czech Braised Beef in Cream Sauce)",
    format: "stew", protein: "beef", carb: "bread",
    effort: "involved", time: "100 min", calories: 620, tags: ["czech", "fancy"], mealPrep: true,
    steps: [
      "Brown the beef in the butter for 6-8 minutes; add the carrot, celery, and onion and cook for 6-8 minutes.",
      "Add the allspice, cinnamon stick, 2 bay leaves and enough water to cover; cover and simmer gently for 60-70 minutes until the beef is very tender.",
      "Lift out the beef and blend the vegetables and cooking liquid smooth with a stick blender.",
      "Whisk the flour into the cooking cream, stir into the sauce, and simmer for 5 minutes until thickened; season with ½ tsp salt and ¼ tsp black pepper.",
      "Slice the beef, spoon over the sauce, and serve with slices of bread in place of traditional dumplings."
    ],
    use: [["stewingbeef",450],["carrot",200],["celery",50],["onion",1],["cookingcream",200],["wheatflour",4],["allspice",1],["cinnamonstick",1],["bread",6],["butter",20],["bayleaves",2],["salt",0.5],["blackpepper",0.25]] },

  // ---- "National home dishes" batch 2 (Denmark–Finland) ----
  { id: "danish-stegt-flaesk", name: "Stegt Flæsk med Persillesovs (Danish Crispy Pork & Parsley Sauce)",
    format: "fried", protein: "pork", carb: "potato",
    effort: "quick", time: "35 min", calories: 720, tags: ["danish", "cheap"], mealPrep: false,
    steps: [
      "Cut the pork into thick strips (or use ready-sliced belly), sprinkle with ½ tsp salt and pan-fry in a dry pan for 8-10 minutes per side until golden and crisp.",
      "Meanwhile, boil the potatoes in water with ¼ tsp salt until tender, about 15-18 minutes.",
      "Melt the butter in a small pan, whisk in the flour, and cook for 1 minute.",
      "Gradually whisk in the milk and simmer, stirring, until thickened, about 5 minutes; season with ¼ tsp black pepper.",
      "Stir the parsley through the sauce and serve with the crispy pork and boiled potatoes."
    ],
    use: [["pork",450],["potatoes",600],["butter",30],["wheatflour",4],["milk",300],["freshparsley",15],["salt",0.75],["blackpepper",0.25]] },

  { id: "djiboutian-lahoh-fahfah", name: "Lahoh with Fah-fah (Djiboutian Spongy Bread & Lamb Stew)",
    format: "flatbread", protein: "lamb", carb: "bread",
    effort: "moderate", time: "70 min", calories: 620, tags: ["djiboutian"], mealPrep: true,
    steps: [
      "Whisk the millet flour, wheat flour, and yeast with ¼ tsp salt and enough warm water to make a smooth, pourable batter; let stand for 30 minutes until bubbly.",
      "Meanwhile, brown the lamb in a pot for 5-6 minutes; add the onion, garlic, chili, spices, ¾ tsp salt and ½ tsp ground turmeric and cook for 3-4 minutes.",
      "Add the cabbage, potatoes, and enough water to cover; simmer for 25-30 minutes until the lamb and potatoes are tender.",
      "Ladle the batter onto a hot, lightly oiled non-stick pan in a thin layer; cook for 2-3 minutes until bubbles form and set, without flipping.",
      "Serve the spongy lahoh alongside the stew for scooping."
    ],
    use: [["milletflour",200],["wheatflour",3],["yeast",1],["lambmince",350],["pointedcabbage",200],["potatoes",200],["onion",1],["garlic",2],["groundcardamom",1],["groundcumin",1],["cloves",1],["cinnamonstick",1],["chilipepper",1],["salt",1],["groundturmeric",0.5]] },

  { id: "dominica-callaloo", name: "Callaloo Soup with Dumplings & Prawns",
    format: "soup", protein: "seafood", carb: "none",
    effort: "moderate", time: "40 min", calories: 480, tags: ["dominica"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion and celery for 4-5 minutes.",
      "Add the spinach in batches and let it wilt, then add the coconut milk, thyme, chili, ½ tsp salt and ¼ tsp black pepper with enough water to make a soup; simmer for 15 minutes.",
      "Blend smooth with a stick blender.",
      "Mix the flour with ¼ tsp salt and a little water into a stiff dough, pinch off small dumplings, and drop into the soup with the prawns.",
      "Simmer for a further 8-10 minutes until the dumplings and prawns are cooked through."
    ],
    use: [["spinach",500],["coconutmilk",1],["onion",1],["celery",50],["freshthyme",3],["chilipepper",1],["prawns",150],["wheatflour",4],["salt",0.75],["blackpepper",0.25]] },

  { id: "dominicanrepublic-la-bandera", name: "La Bandera Dominicana (Rice, Beans & Stewed Chicken)",
    format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 680, tags: ["dominican", "cheap"], mealPrep: true,
    steps: [
      "Brown the chicken with half the onion and garlic for 8-10 minutes; add the canned tomatoes, oregano, ½ tsp salt and ¼ tsp black pepper and simmer for 15-18 minutes until cooked through.",
      "Meanwhile, soften the remaining onion, pepper, and garlic in a separate pot; add the kidney beans, ¼ tsp salt and a little water and simmer for 10-12 minutes until thickened.",
      "Cook the rice according to the package instructions.",
      "Scatter the cilantro over the beans and stewed chicken.",
      "Serve the rice, beans, and chicken together on one plate with lime and sliced avocado."
    ],
    use: [["chicken",400],["kidneybeans",2],["rice",250],["onion",1],["pepper",1],["garlic",2],["tomatoes",1],["oregano",1],["freshcilantro",8],["lime",1],["avocado",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "ecuadorian-encebollado", name: "Encebollado (Ecuadorian Tuna & Cassava Stew)",
    format: "soup", protein: "fish", carb: "root",
    effort: "moderate", time: "40 min", calories: 460, tags: ["ecuadorian"], mealPrep: false,
    steps: [
      "Peel and cube the cassava; boil in water with ½ tsp salt for 20-25 minutes until tender.",
      "Meanwhile, thinly slice one onion and toss with lime juice and ¼ tsp salt; set aside to pickle.",
      "Soften the remaining onion with the tomato and cumin in a little oil for 5-6 minutes, then add enough water to make a broth; simmer for 10 minutes.",
      "Flake in the tuna and simmer for 3-4 minutes to warm through.",
      "Add the cooked cassava to the broth, and serve topped with the pickled onion, cilantro, and chili."
    ],
    use: [["tuna",390],["cassava",400],["onion",2],["freshtomato",2],["freshcilantro",10],["lime",2],["groundcumin",1],["chilipepper",1],["salt",0.75]] },

  { id: "egyptian-ful-medames", name: "Ful Medames (Egyptian Stewed Fava Beans)",
    meals: ["breakfast", "dinner"], format: "stew", protein: "beans", carb: "bread",
    effort: "quick", time: "25 min", calories: 480, tags: ["egyptian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Warm the fava beans in a pan with a splash of their liquid; lightly mash some of them with a fork, leaving others whole.",
      "Stir in the garlic, cumin, and a squeeze of lemon juice.",
      "Season with ½ tsp salt and ¼ tsp black pepper and drizzle generously with olive oil.",
      "Top with diced tomato and parsley.",
      "Serve warm with pita bread for scooping."
    ],
    use: [["favabeans",900],["garlic",3],["lemon",1],["oliveoil",3],["groundcumin",1],["freshtomato",2],["freshparsley",8],["pita",3],["salt",0.5],["blackpepper",0.25]] },

  { id: "salvadoran-pupusas", name: "Pupusas (Salvadoran Stuffed Corn Cakes)",
    format: "flatbread", protein: "beans", carb: "maize",
    effort: "moderate", time: "45 min", calories: 560, tags: ["salvadoran", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Mix the cornmeal with warm water and ½ tsp salt into a soft, pliable dough; let rest for 10 minutes.",
      "Divide into balls, flatten each into a disc, place a spoonful of cheese and refried beans in the center, and fold the dough around the filling; flatten again into a thick patty.",
      "Cook on a hot, lightly oiled griddle or pan for 4-5 minutes per side until golden with browned spots.",
      "Meanwhile, toss the shredded cabbage with the diced tomato and a little oil for a quick slaw.",
      "Serve the pupusas hot with the slaw alongside."
    ],
    use: [["cornmeal",300],["mozzarella",200],["refriedbeans",1],["pointedcabbage",200],["freshtomato",2],["oliveoil",2],["salt",0.5]] },

  { id: "equatoguinean-pepesup", name: "Pepesup (Equatoguinean Spicy Fish Soup)",
    format: "soup", protein: "fish", carb: "rice",
    effort: "quick", time: "30 min", calories: 420, tags: ["equatoguinean"], mealPrep: false,
    steps: [
      "Heat a little oil and soften the onion, pepper, garlic, and ginger for 4-5 minutes.",
      "Add the tomato and chili and cook for 3-4 minutes, then add enough water to make a broth; simmer for 10 minutes.",
      "Cut the cod into chunks and simmer in the broth for 6-8 minutes until just cooked through.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve the spicy soup over cooked rice."
    ],
    use: [["codfillet",450],["onion",1],["freshtomato",2],["pepper",1],["chilipepper",2],["garlic",2],["ginger",10],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "eritrean-zigni", name: "Zigni with Flatbread (Eritrean Berbere Beef Stew)",
    format: "stew", protein: "beef", carb: "bread",
    effort: "moderate", time: "1 hr 30 min", calories: 580, tags: ["eritrean", "hearty"], mealPrep: true,
    steps: [
      "Cut the beef into small cubes.",
      "Cook the finely chopped onions in a dry pot over medium heat for 8-10 minutes, stirring, until soft and starting to colour, then add the olive oil and garlic.",
      "Stir in the berbere and tomato puree and cook for 2 minutes.",
      "Add the beef and stir to coat, then add about 400 ml water.",
      "Cover and simmer gently for 1 hour 15 minutes, stirring now and then, until the beef is tender and the sauce is thick; add a splash of water if it gets dry.",
      "Season with ½ tsp salt and serve with warmed pita for scooping."
    ],
    use: [["stewingbeef",500],["onion",2],["garlic",3],["oliveoil",2],["berbere",3],["tomatopuree",40],["pita",4],["salt",0.5]] },

  { id: "estonian-hakklihakaste", name: "Hakklihakaste with Potatoes (Estonian Minced Meat Gravy)",
    format: "potato-plate", protein: "beef", carb: "potato",
    effort: "quick", time: "35 min", calories: 640, tags: ["estonian", "cheap"], mealPrep: true,
    steps: [
      "Boil the potatoes until tender, about 15-18 minutes, then drain.",
      "Meanwhile, melt the butter in a deep pan and brown the beef with the diced onion and grated carrot, breaking it up, for 6-8 minutes.",
      "Sprinkle over the flour and stir for 1 minute.",
      "Gradually stir in about 300 ml water and simmer for 10 minutes until it thickens into a gravy.",
      "Take off the heat, stir in the sour cream and season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve the gravy over the boiled potatoes."
    ],
    use: [["beef",400],["onion",1],["carrot",150],["butter",20],["wheatflour",2],["sourcream",125],["potatoes",700],["salt",0.75],["blackpepper",0.25]] },

  { id: "eswatini-sishwala", name: "Sishwala with Bean Stew (Eswatini Maize Porridge)",
    group: "maize-porridge-beans", format: "porridge", protein: "beans", carb: "maize",
    effort: "quick", time: "35 min", calories: 480, tags: ["eswatini", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat a little oil and soften the onion, ginger, and chili for 3-4 minutes.",
      "Add the tomato and kidney beans with a little water; simmer for 15 minutes until thickened.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Bring water to the boil in a separate pot and gradually whisk in the cornmeal, stirring constantly until thick and smooth, about 10 minutes.",
      "Shape the sishwala into mounds and serve with the bean stew."
    ],
    use: [["cornmeal",250],["kidneybeans",2],["onion",1],["freshtomato",2],["ginger",8],["chilipepper",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "ethiopian-shiro-wat", name: "Shiro Wat with Rice (Ethiopian Spiced Chickpea Stew)",
    format: "stew", protein: "chickpeas", carb: "rice",
    effort: "quick", time: "30 min", calories: 460, tags: ["ethiopian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Heat the olive oil and soften the onion and garlic for 4-5 minutes.",
      "Stir in the tomato puree, berbere, cardamom and ¾ tsp salt and cook for 2 minutes.",
      "Whisk the chickpea flour into a cup of water until smooth, then stir into the pot with more water to make a thick, pourable stew.",
      "Simmer, stirring frequently, for 10-12 minutes until thickened.",
      "Serve over cooked rice."
    ],
    use: [["chickpeaflour",100],["onion",1],["garlic",3],["tomatopuree",40],["berbere",2],["groundcardamom",1],["oliveoil",2],["rice",250],["salt",0.75]] },

  { id: "fijian-palusami", name: "Palusami (Fijian Beef & Coconut Baked Greens)",
    format: "bake", protein: "beef", carb: "rice",
    effort: "moderate", time: "40 min", calories: 520, tags: ["fijian"], mealPrep: false,
    steps: [
      "Preheat the oven to 180°C.",
      "Brown the beef in a pan for 5 minutes with the onion, garlic, ¾ tsp salt and ¼ tsp black pepper.",
      "Wilt the spinach briefly, then layer it in a small baking dish with the beef mixture and pour over the coconut milk.",
      "Cover with foil and bake for 20-25 minutes until bubbling.",
      "Serve with cooked rice."
    ],
    use: [["spinach",500],["coconutmilk",1],["beef",250],["onion",1],["garlic",1],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "finnish-lohikeitto", name: "Lohikeitto (Finnish Creamy Salmon Soup)",
    format: "soup", protein: "fish", carb: "potato",
    effort: "quick", time: "30 min", calories: 560, tags: ["finnish", "fancy"], mealPrep: false,
    steps: [
      "Melt the butter in a pot and soften the sliced leek for 4-5 minutes.",
      "Add the chicken stock, diced potatoes, and allspice; simmer for 12-15 minutes until the potatoes are tender.",
      "Cut the salmon into chunks and add to the pot; simmer gently for 5-6 minutes until just cooked through.",
      "Stir in the cooking cream and warm through without boiling.",
      "Season with ¼ tsp black pepper and scatter with fresh dill before serving."
    ],
    use: [["salmon",350],["potatoes",400],["leek",1],["butter",20],["cookingcream",150],["freshdill",10],["allspice",1],["chickenstockliquid",600],["blackpepper",0.25]] },

  // ---- "National home dishes" batch 3 (Gabon–Jordan) ----
  // Germany, Greece, India, Indonesia, and Italy already have matching
  // recipes from earlier batches, so this round skips them to avoid
  // duplication.
  { id: "gabonese-poulet-nyembwe", name: "Poulet Nyembwé (Gabonese Chicken in Palm Nut Sauce)",
    group: "palm-oil-chicken", format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 680, tags: ["gabonese", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken in the palm oil for 6-8 minutes.",
      "Add the onion, garlic, and chili and cook for 4-5 minutes.",
      "Stir in the canned tomatoes and enough water to make a thick sauce; simmer for 25-30 minutes until the chicken is very tender.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["chicken",450],["palmoil",3],["onion",1],["garlic",2],["chilipepper",1],["tomatoes",1],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "gambian-domoda", name: "Domoda (Gambian Peanut Stew)",
    group: "peanut-stew", format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "45 min", calories: 640, tags: ["gambian"], mealPrep: true,
    steps: [
      "Brown the beef in a pot for 5-6 minutes.",
      "Add the sweet potato, carrot, canned tomatoes, and chili with enough water to cover; simmer for 20 minutes.",
      "Whisk the peanut butter with a ladle of the hot liquid until smooth, then stir back into the pot.",
      "Simmer for a further 10-15 minutes until the vegetables are tender and the sauce has thickened.",
      "Season with ¾ tsp salt and a squeeze of lime and serve over cooked rice."
    ],
    use: [["beef",350],["peanutbutter",8],["sweetpotato",250],["carrot",150],["tomatoes",1],["chilipepper",1],["lime",1],["rice",250],["salt",0.75]] },

  { id: "georgian-khachapuri", name: "Khachapuri (Georgian Cheese Bread)",
    format: "flatbread", protein: "cheese", carb: "bread",
    effort: "moderate", time: "75 min", calories: 700, tags: ["georgian", "vegetarian", "fancy"], mealPrep: false,
    steps: [
      "Mix the flour, yeast, milk, and half the butter with a pinch of salt into a soft dough; knead for 5 minutes and let rise for 45 minutes.",
      "Crumble the feta and mix with the grated mozzarella.",
      "Roll the dough into oval shapes with raised edges, like a boat, and fill with the cheese mixture.",
      "Bake at 220°C for 15-18 minutes until the crust is golden.",
      "Crack an egg into the center of each hot khachapuri and dot with the remaining butter; return to the oven for 2-3 minutes until the egg is just set, and serve immediately."
    ],
    use: [["wheatflour",20],["yeast",1],["milk",100],["butter",30],["mozzarella",200],["feta",150],["eggs",4]] },

  { id: "ghanaian-groundnut-soup-fufu", name: "Groundnut Soup with Fufu (Ghanaian Peanut Chicken Stew)",
    group: "peanut-stew", format: "porridge", protein: "chicken", carb: "root",
    effort: "moderate", time: "50 min", calories: 680, tags: ["ghanaian", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken in a pot for 6-8 minutes; add the onion, ginger, and chili and cook for 3-4 minutes.",
      "Add the canned tomatoes, ¾ tsp salt and enough water to cover; simmer for 20 minutes until the chicken is cooked through.",
      "Whisk the peanut butter with a ladle of the hot liquid until smooth, then stir back into the pot; simmer for a further 10 minutes.",
      "Meanwhile, peel and boil the cassava and plantain together until very soft, about 20-25 minutes; drain and pound or mash into a smooth, stretchy dough.",
      "Shape the fufu into mounds and serve with the groundnut soup ladled over."
    ],
    use: [["chicken",400],["peanutbutter",8],["tomatoes",1],["onion",1],["ginger",10],["chilipepper",1],["cassava",300],["plantain",2],["salt",0.75]] },

  { id: "grenadian-oil-down", name: "Oil Down (Grenadian Coconut Vegetable & Pork Stew)",
    format: "stew", protein: "pork", carb: "potato",
    effort: "moderate", time: "55 min", calories: 620, tags: ["grenadian", "fancy"], mealPrep: true,
    steps: [
      "Brown the pork in a pot for 5-6 minutes; add the onion, garlic, turmeric, and chili and cook for 3-4 minutes.",
      "Layer in the pumpkin, potatoes, and cabbage, and pour over the coconut milk with enough water to almost cover.",
      "Add the thyme, cover, and simmer without stirring for 30-35 minutes, until the liquid has mostly reduced and the vegetables are tender.",
      "Gently fold everything together.",
      "Season with 1 tsp salt and ¼ tsp black pepper and serve hot."
    ],
    use: [["pork",250],["pumpkin",300],["potatoes",300],["coconutmilk",1],["pointedcabbage",200],["freshturmeric",10],["chilipepper",1],["freshthyme",3],["onion",1],["garlic",2],["salt",1],["blackpepper",0.25]] },

  { id: "guatemalan-pepian", name: "Pepián (Guatemalan Spiced Chicken Stew)",
    format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 660, tags: ["guatemalan", "fancy"], mealPrep: true,
    steps: [
      "Brown the chicken in a pot for 6-8 minutes; set aside.",
      "Toast the pumpkin seeds and sesame seeds in a dry pan for 2-3 minutes until fragrant, then blend with the canned tomatoes, chili, cinnamon, allspice, cloves, and oregano into a smooth sauce.",
      "Return the chicken to the pot, pour over the sauce, and add ½ tsp salt and enough water to cover; simmer for 25-30 minutes until the chicken is tender and the sauce has thickened.",
      "Meanwhile, cook the rice according to the package instructions and warm the tortillas.",
      "Serve the chicken and sauce with the rice and tortillas."
    ],
    use: [["chicken",450],["pumpkinseeds",40],["sesameseeds",3],["tomatoes",1],["chilipepper",1],["cinnamonstick",1],["allspice",1],["cloves",0.5],["oregano",1],["tortillas",6],["rice",200],["salt",0.5]] },

  { id: "guinean-kansiye", name: "Kansiye (Guinean Peanut & Okra Beef Stew)",
    group: "peanut-stew", format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "40 min", calories: 620, tags: ["guinean"], mealPrep: true,
    steps: [
      "Brown the beef in a pot for 5-6 minutes; add the onion and cook for 4-5 minutes.",
      "Add the canned tomatoes and enough water to cover; simmer for 15 minutes.",
      "Whisk in the peanut butter until smooth, then add the okra and simmer for a further 10-12 minutes until the beef is tender.",
      "Season with the chili, ¾ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["beef",350],["peanutbutter",8],["tomatoes",1],["onion",1],["okra",150],["chilipepper",1],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "guineabissauan-fish-stew", name: "Guinea-Bissauan Okra Fish Stew with Rice",
    group: "okra-fish-stew", format: "stew", protein: "fish", carb: "rice",
    effort: "quick", time: "30 min", calories: 480, tags: ["guineabissauan"], mealPrep: false,
    steps: [
      "Heat the palm oil and soften the onion and garlic for 4-5 minutes.",
      "Add the canned tomatoes and okra and simmer for 8-10 minutes.",
      "Cut the cod into chunks and gently simmer in the sauce for 6-8 minutes until just cooked through.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve over cooked rice."
    ],
    use: [["codfillet",450],["okra",150],["tomatoes",1],["onion",1],["palmoil",2],["garlic",2],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "guyanese-cookup-rice", name: "Guyanese Cook-Up Rice with Chicken & Pigeon Peas",
    group: "caribbean-rice-peas", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 680, tags: ["guyanese", "cheap"], mealPrep: true,
    steps: [
      "Brown the chicken in a pot for 6-8 minutes.",
      "Add the onion, thyme, chili and ¼ tsp black pepper and cook for 3-4 minutes.",
      "Stir in the pigeon peas, rice, coconut milk and ¾ tsp salt with enough water to cook the rice according to the package instructions.",
      "Cover and simmer until the rice is tender and the liquid absorbed, about 18-20 minutes.",
      "Fluff with a fork, scatter with spring onion, and serve."
    ],
    use: [["chicken",350],["pigeonpeas",1],["rice",250],["coconutmilk",1],["onion",1],["freshthyme",3],["springonion",2],["chilipepper",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "haitian-griot-diri-kole", name: "Griot with Diri Kole (Haitian Crispy Pork & Rice and Beans)",
    format: "rice-dish", protein: "pork", carb: "rice",
    effort: "moderate", time: "50 min", calories: 700, tags: ["haitian", "fancy"], mealPrep: false,
    steps: [
      "Marinate the pork in the lime juice, garlic, parsley, thyme, chili, ½ tsp salt and ½ tsp black pepper for at least 20 minutes (longer if time allows).",
      "Simmer the pork in a little water for 20 minutes until tender, then drain and pan-fry in a hot, dry pan for 8-10 minutes until deeply browned and crisp.",
      "Meanwhile, soften the onion and remaining garlic in a pot, add the kidney beans, cloves, rice, ¼ tsp salt and enough water to cook the rice according to the package instructions.",
      "Cover and simmer until the rice is tender, about 18 minutes.",
      "Serve the crispy pork with the rice and beans."
    ],
    use: [["pork",450],["lime",1],["garlic",3],["freshparsley",10],["freshthyme",3],["chilipepper",1],["kidneybeans",2],["rice",250],["cloves",0.5],["onion",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "honduran-baleadas", name: "Baleadas (Honduran Bean & Cheese Tortillas)",
    group: "filled-tortillas", format: "wrap", protein: "beans", carb: "tortilla",
    effort: "quick", time: "15 min", calories: 480, tags: ["honduran", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Warm the tortillas in a dry pan or microwave.",
      "Heat the refried beans in a small pan until warmed through.",
      "Spread a generous layer of refried beans over half of each tortilla.",
      "Drizzle with sour cream and crumble over the feta.",
      "Fold the tortillas in half and serve warm."
    ],
    use: [["tortillas",6],["refriedbeans",1],["sourcream",60],["feta",150]] },

  { id: "hungarian-goulash", name: "Hungarian Goulash",
    format: "stew", protein: "beef", carb: "potato",
    effort: "involved", time: "100 min", calories: 580, tags: ["hungarian", "fancy"], mealPrep: true,
    steps: [
      "Brown the beef in a pot for 6-8 minutes; add the onion and garlic and cook for 4-5 minutes.",
      "Stir in the smoked paprika, 2 tsp paprika, the oregano and 1 tsp caraway seeds, then add the beef stock; cover and simmer gently for 60 minutes until the beef is tender.",
      "Add the potatoes, carrot, and pepper and simmer for a further 20-25 minutes until the vegetables are tender.",
      "Season with ¼ tsp black pepper.",
      "Serve hot in deep bowls."
    ],
    use: [["stewingbeef",450],["potatoes",400],["carrot",200],["pepper",1],["onion",1],["garlic",2],["smokedpaprika",2],["oregano",1],["beefstockliquid",500],["paprika",2],["caraway",1],["blackpepper",0.25]] },

  { id: "icelandic-plokkfiskur", name: "Plokkfiskur (Icelandic Fish & Potato Stew)",
    format: "stew", protein: "fish", carb: "potato",
    effort: "quick", time: "35 min", calories: 480, tags: ["icelandic"], mealPrep: true,
    steps: [
      "Boil the cod gently in water for 8-10 minutes until just cooked through; reserve the cooking liquid and flake the fish.",
      "Boil the potatoes until tender, about 15 minutes; roughly mash.",
      "Soften the onion in a little butter, whisk in the flour, and cook for 1 minute; gradually whisk in the milk and a little of the fish cooking liquid, and simmer until thickened.",
      "Stir in the curry powder, ½ tsp salt and ¼ tsp black pepper, then fold in the flaked fish and mashed potato.",
      "Sprinkle with cheese and serve hot, or grill briefly until the cheese melts."
    ],
    use: [["codfillet",450],["potatoes",500],["onion",1],["wheatflour",4],["milk",300],["currypowder",1],["cheese",60],["salt",0.5],["blackpepper",0.25]] },

  { id: "iranian-ghormeh-sabzi", name: "Ghormeh Sabzi (Persian Herb & Lamb Stew)",
    format: "stew", protein: "lamb", carb: "rice",
    effort: "involved", time: "70 min", calories: 620, tags: ["iranian", "fancy"], mealPrep: true,
    steps: [
      "Brown the lamb in a pot for 6-8 minutes; add the turmeric, ¾ tsp salt and ½ tsp black pepper and cook for 1 minute.",
      "Finely chop the spinach, parsley, and cilantro and add to the pot with enough water to cover; simmer for 15 minutes.",
      "Pierce the dried limes and add to the pot with the white beans.",
      "Cover and simmer gently for 30-35 minutes until the lamb is tender and the sauce has darkened and thickened.",
      "Serve over cooked rice."
    ],
    use: [["lambmince",400],["spinach",300],["freshparsley",20],["freshcilantro",15],["freshturmeric",10],["driedlime",3],["whitebeans",1],["rice",250],["salt",0.75],["blackpepper",0.5]] },

  { id: "iraqi-dolma", name: "Iraqi Dolma (Stuffed Peppers, Courgette & Tomatoes)",
    group: "stuffed-leaves-veg", format: "stuffed", protein: "beef", carb: "rice",
    effort: "involved", time: "80 min", calories: 560, tags: ["iraqi", "fancy"], mealPrep: true,
    steps: [
      "Mix the ground beef with the rice, grated onion, dill, parsley, allspice, cumin, ¾ tsp salt and ½ tsp black pepper.",
      "Hollow out the peppers, courgettes, and tomatoes, reserving the tomato tops, and stuff each with the filling.",
      "Arrange snugly in a pot, replace the tomato tops, and pour over the tomato puree diluted with water to come halfway up the vegetables.",
      "Cover and simmer gently for 45-50 minutes until the vegetables are tender and the rice is cooked.",
      "Serve warm."
    ],
    use: [["beef",350],["rice",100],["pepper",2],["courgette",2],["freshtomato",3],["onion",1],["tomatopuree",40],["freshdill",8],["freshparsley",8],["allspice",1],["groundcumin",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "irish-stew", name: "Irish Stew",
    format: "stew", protein: "lamb", carb: "potato",
    effort: "moderate", time: "60 min", calories: 560, tags: ["irish", "cheap"], mealPrep: true,
    steps: [
      "Brown the lamb in a pot for 6-8 minutes; add the onion and cook for 4-5 minutes.",
      "Add the beef stock and thyme; cover and simmer gently for 25 minutes.",
      "Add the potatoes and carrot and simmer for a further 20-25 minutes until the vegetables are tender and the stew has thickened.",
      "Season with ¼ tsp salt and ½ tsp black pepper.",
      "Scatter with parsley and serve hot."
    ],
    use: [["lambmince",450],["potatoes",500],["carrot",200],["onion",2],["freshparsley",8],["freshthyme",3],["beefstockliquid",400],["salt",0.25],["blackpepper",0.5]] },

  { id: "israeli-sabich", name: "Sabich (Israeli Fried Eggplant & Egg Pita)",
    meals: ["lunch", "dinner"], format: "wrap", protein: "egg", carb: "bread",
    effort: "quick", time: "30 min", calories: 620, tags: ["israeli", "vegetarian"], mealPrep: false,
    steps: [
      "Slice the eggplant, sprinkle with ¼ tsp salt and fry in the olive oil for 3-4 minutes per side until golden and soft.",
      "Boil the eggs for about 10 minutes, then cool, peel, and slice.",
      "Blend the chickpeas, tahini, garlic, and lemon juice with a little water into a smooth hummus.",
      "Dice the cucumber and tomato and toss with parsley for a quick salad.",
      "Warm the pita and fill with hummus, fried eggplant, egg, and the salad."
    ],
    use: [["eggplant",2],["eggs",6],["pita",3],["chickpeas",1],["tahini",3],["lemon",1],["garlic",1],["cucumber",1],["freshtomato",3],["freshparsley",8],["oliveoil",3],["salt",0.25]] },

  { id: "jamaican-brown-stew-chicken", name: "Brown Stew Chicken with Rice & Peas",
    group: "caribbean-rice-peas", format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 700, tags: ["jamaican", "fancy"], mealPrep: true,
    steps: [
      "Heat the sugar in a hot pan until it just starts to caramelize, then add the chicken and brown for 6-8 minutes, turning to coat.",
      "Add the onion, garlic, allspice, thyme, chili and ½ tsp black pepper, and enough water to make a sauce; stir in the soy sauce.",
      "Cover and simmer for 20-25 minutes until the chicken is cooked through and the sauce has thickened.",
      "Meanwhile, cook the rice with the coconut milk and kidney beans according to the rice package instructions.",
      "Serve the stewed chicken over the rice and peas."
    ],
    use: [["chicken",450],["sugar",1],["soy",30],["allspice",2],["freshthyme",3],["onion",1],["garlic",2],["chilipepper",1],["kidneybeans",1],["rice",250],["coconutmilk",1],["blackpepper",0.5]] },

  { id: "japanese-nikujaga", name: "Nikujaga (Japanese Meat & Potato Stew)",
    format: "stew", protein: "beef", carb: "potato",
    effort: "quick", time: "30 min", calories: 480, tags: ["japanese"], mealPrep: true,
    steps: [
      "Slice the beef thinly and brown in a pot for 3-4 minutes.",
      "Add the onion and carrot and cook for 3-4 minutes.",
      "Add the potatoes, soy sauce, mirin, sugar, and enough water to just cover; bring to a simmer.",
      "Cover and simmer gently for 15-18 minutes until the potatoes are tender.",
      "Stir in the peas for the last 3-4 minutes and serve."
    ],
    use: [["beef",350],["potatoes",500],["onion",1],["carrot",150],["soy",45],["mirin",5],["sugar",1],["peas",100]] },

  { id: "jordanian-mujadara", name: "Mujadara (Jordanian Lentils & Rice with Caramelized Onions)",
    format: "rice-dish", protein: "lentils", carb: "rice",
    effort: "moderate", time: "45 min", calories: 480, tags: ["jordanian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Rinse the lentils and simmer in plenty of water for 12-15 minutes until just tender but not mushy; drain.",
      "Thinly slice the onions and fry slowly in the olive oil for 20-25 minutes, stirring occasionally, until deeply caramelized.",
      "Set aside two-thirds of the caramelized onions; add the cumin, coriander, and smoked paprika and ½ tsp black pepper to the rest and stir for 1 minute.",
      "Add the rice, lentils, 1 tsp salt and enough water to cook the rice according to the package instructions; cover and simmer until tender, about 15-18 minutes.",
      "Fluff and top with the reserved caramelized onions."
    ],
    use: [["redlentils",200],["rice",200],["onion",3],["groundcumin",1],["groundcoriander",1],["smokedpaprika",1],["oliveoil",3],["salt",1],["blackpepper",0.5]] },

  // ---- "National home dishes" batch 4 (Kazakhstan-Luxembourg) ----
  // Kuwait skipped (Machboos duplicates the existing Bahraini machboos recipe).
  // Kyrgyzstan given Lagman instead of Beshbarmak (already used for Kazakhstan).
  // Lebanon given Kibbeh instead of Mujadara (already used for Jordan).
  { id: "kazakh-beshbarmak", name: "Beshbarmak (Kazakh Boiled Lamb with Noodles)",
    format: "noodles", protein: "lamb", carb: "noodles",
    effort: "moderate", time: "55 min", calories: 560, tags: ["kazakh", "hearty"], mealPrep: false,
    steps: [
      "Simmer the lamb with one roughly chopped onion, the carrot, celery, allspice, 2 bay leaves, 1 tsp salt and ½ tsp black pepper in plenty of water for 40-45 minutes, skimming occasionally, until the meat is tender.",
      "Lift out the lamb and strain the broth; keep both warm separately.",
      "Cook the egg noodles in the strained broth until tender, about 6-8 minutes.",
      "Thinly slice the second onion and soften it in a splash of the hot broth.",
      "Slice the lamb, toss the noodles with a ladle of broth, and top with the lamb and softened onion; scatter with parsley."
    ],
    use: [["lambleg",500],["onion",2],["carrot",200],["celery",100],["allspice",2],["eggnoodles",250],["freshparsley",15],["bayleaves",2],["salt",1],["blackpepper",0.5]] },

  { id: "kenyan-nyama-choma-sukuma", name: "Nyama Choma with Sukuma Wiki (Kenyan Grilled Beef & Greens)",
    group: "grilled-steak", format: "grill", protein: "beef", carb: "none",
    effort: "moderate", time: "35 min", calories: 520, tags: ["kenyan"], mealPrep: false,
    steps: [
      "Marinate the beef steaks in lemon juice, crushed garlic, cumin, smoked paprika, ¾ tsp salt, ½ tsp black pepper and a tablespoon of olive oil for 15 minutes.",
      "Pan-sear or grill the steaks over high heat, 3-4 minutes per side, then rest and slice.",
      "Meanwhile sauté the onion and chopped tomato in the remaining oil until soft.",
      "Stir in the spinach, used here in place of the collard greens traditional to sukuma wiki, and wilt for 3-4 minutes with ¼ tsp salt.",
      "Serve the sliced beef over the greens."
    ],
    use: [["beefsteak",2],["lemon",1],["garlic",3],["groundcumin",1],["smokedpaprika",1],["oliveoil",2],["spinach",300],["onion",1],["freshtomato",2],["salt",1],["blackpepper",0.5]] },

  { id: "kiribati-ika-mata", name: "Ika Mata (Kiribati Coconut Tuna Salad with Cassava Crisps)",
    group: "coconut-raw-fish", format: "salad", protein: "fish", carb: "none",
    effort: "quick", time: "20 min", calories: 430, tags: ["kiribati", "cheap"], mealPrep: false,
    steps: [
      "Drain the tuna and flake it into a bowl (canned tuna stands in for the fresh raw tuna used locally).",
      "Stir in the coconut milk, lime juice, chopped chili, cilantro and ½ tsp salt.",
      "Fold in the diced cucumber and tomato.",
      "Chill for 10 minutes to let the flavors meld.",
      "Serve with the cassava crackers for scooping."
    ],
    use: [["tuna",2],["coconutmilk",1],["lime",2],["freshcilantro",15],["chilipepper",1],["cucumber",1],["freshtomato",2],["cassavecrackers",75],["salt",0.5]] },

  { id: "kosovan-tave-dheu", name: "Tavë Dheu (Kosovan Baked Beef & Bean Stew with Feta)",
    group: "smoky-white-bean-stew", format: "bake", protein: "beef", carb: "bread",
    effort: "moderate", time: "55 min", calories: 540, tags: ["kosovan", "hearty"], mealPrep: true,
    steps: [
      "Brown the beef with the onion and garlic in a splash of oil.",
      "Add the sliced pepper, canned tomatoes, white beans, crumbled stock cube, thyme, 1 tsp paprika and ½ tsp black pepper.",
      "Cover and simmer 35-40 minutes until the beef is tender, topping up with a little water if it gets dry.",
      "Transfer to an oven dish, crumble the feta over the top, and grill or bake at 200°C for 8-10 minutes until bubbling.",
      "Serve with crusty bread."
    ],
    use: [["stewingbeef",400],["onion",2],["garlic",3],["pepper",1],["tomatoes",1],["whitebeans",1],["beefstockcube",1],["driedthyme",2],["feta",100],["bread",4],["paprika",1],["blackpepper",0.5]] },

  { id: "kyrgyz-lagman", name: "Lagman (Kyrgyz Beef & Noodle Soup)",
    format: "soup", protein: "beef", carb: "noodles",
    effort: "moderate", time: "40 min", calories: 560, tags: ["kyrgyz", "hearty"], mealPrep: true,
    steps: [
      "Slice the beef thinly and stir-fry with the garlic in hot oil for 2-3 minutes.",
      "Add the onion, carrot and pepper and cook 5 minutes until starting to soften.",
      "Stir in the tomato puree, cumin, coriander, chili flakes, 1 tsp salt and ½ tsp black pepper, then add enough water to make a light broth; simmer 15 minutes.",
      "Cook the egg noodles separately until tender and drain.",
      "Combine the noodles with the broth and top with fresh cilantro."
    ],
    use: [["beefsteak",2],["eggnoodles",250],["pepper",1],["carrot",150],["onion",2],["garlic",3],["groundcumin",1],["groundcoriander",1],["tomatopuree",40],["chiliflakes",1],["freshcilantro",15],["salt",1],["blackpepper",0.5]] },

  { id: "laotian-larb", name: "Larb (Laotian Minced Beef Salad)",
    format: "salad", protein: "beef", carb: "rice",
    effort: "quick", time: "25 min", calories: 420, tags: ["laotian", "cheap"], mealPrep: false,
    steps: [
      "Toast the raw rice in a dry pan over medium heat until golden, then grind to a coarse powder.",
      "Cook the ground beef in a dry pan, breaking it up, until browned through.",
      "Off the heat, stir in the fish sauce, lime juice, sugar, chili flakes and toasted rice powder.",
      "Fold in the mint, cilantro and spring onion.",
      "Serve in lettuce leaves or over rice."
    ],
    use: [["beef",400],["rice",30],["fishsauce",2],["lime",2],["sugar",1],["chiliflakes",1],["freshmint",20],["freshcilantro",15],["springonion",3],["iceberglettuce",100]] },

  { id: "latvian-grey-peas-bacon", name: "Pelēkie Zirņi ar Speķi (Latvian Peas with Bacon & Onion)",
    format: "stew", protein: "pork", carb: "none",
    effort: "moderate", time: "40 min", calories: 520, tags: ["latvian", "cheap", "hearty"], mealPrep: true,
    steps: [
      "Warm the chickpeas through with a splash of water (chickpeas stand in for Latvia's native grey peas, which aren't sold in the Netherlands).",
      "Fry the bacon lardons and chopped onion together until golden and crisp, about 12-15 minutes.",
      "Stir the bacon and onion through the warm peas.",
      "Season with ½ tsp black pepper and ¼ tsp salt.",
      "Serve with a dollop of sour cream and rye bread if you have it."
    ],
    use: [["chickpeas",2],["baconlardons",200],["onion",2],["sourcream",125],["blackpepper",0.5],["salt",0.25]] },

  { id: "lebanese-kibbeh", name: "Kibbeh (Lebanese Baked Bulgur & Lamb Pie)",
    format: "bake", protein: "lamb", carb: "grain",
    effort: "moderate", time: "55 min", calories: 540, tags: ["lebanese", "hearty"], mealPrep: true,
    steps: [
      "Soak the bulgur in warm water for 15 minutes, then drain very well, squeezing out excess water.",
      "Combine half the lamb mince with the bulgur, half the grated onion, cinnamon, allspice, ¾ tsp salt and ½ tsp black pepper into a smooth, paste-like shell mixture.",
      "Fry the remaining onion with the pine nuts and the rest of the lamb mince for the filling, seasoning with a little extra allspice.",
      "Press half the shell mixture into an oiled baking dish, spread the filling over it, then top with the remaining shell mixture; score into diamonds and drizzle with olive oil.",
      "Bake at 200°C for 30-35 minutes until browned; scatter with mint to serve."
    ],
    use: [["bulgur",200],["lambmince",400],["onion",2],["pinenuts",30],["groundcinnamon",1],["allspice",2],["freshmint",10],["oliveoil",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "lesotho-papa-moroho", name: "Papa le Moroho (Lesotho Maize Porridge with Greens)",
    format: "porridge", protein: "none", carb: "maize",
    effort: "quick", time: "35 min", calories: 480, tags: ["lesothan", "cheap", "vegetarian"], mealPrep: false,
    steps: [
      "Whisk the cornmeal into a pot of boiling water with ½ tsp salt, stirring constantly to avoid lumps.",
      "Keep stirring over low heat for 10-15 minutes until it forms a very thick, stiff porridge (papa).",
      "Meanwhile sauté the onion and chopped tomato until soft.",
      "Stir in the spinach and chili flakes and wilt for 3-4 minutes with ½ tsp salt (moroho).",
      "Serve the papa alongside the greens."
    ],
    use: [["cornmeal",300],["spinach",300],["onion",1],["freshtomato",2],["chiliflakes",1],["salt",1]] },

  { id: "liberian-palava-sauce", name: "Palava Sauce with Rice (Liberian Chicken & Greens Stew)",
    group: "peanut-stew", format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 560, tags: ["liberian", "hearty"], mealPrep: true,
    steps: [
      "Brown the chicken pieces in the palm oil.",
      "Add the onion, tomato, chili, ¾ tsp salt and ¼ tsp black pepper and cook until softened, about 5 minutes.",
      "Stir in the peanut butter and a splash of water, then simmer for 15 minutes.",
      "Fold in the spinach, filling in for the jute or cocoyam leaves used locally, and cook until wilted.",
      "Serve over steamed rice."
    ],
    use: [["chicken",400],["spinach",300],["palmoil",2],["onion",2],["freshtomato",3],["chilipepper",1],["peanutbutter",2],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "libyan-bazeen", name: "Bazeen-Style Beef & Barley Dough with Spiced Sauce (Libya)",
    format: "porridge", protein: "beef", carb: "millet",
    effort: "moderate", time: "50 min", calories: 540, tags: ["libyan", "hearty"], mealPrep: true,
    steps: [
      "Brown the beef with the onion, turmeric and smoked paprika.",
      "Stir in the tomato puree, ½ tsp salt and enough water to cover; simmer 30 minutes with the potatoes until both are tender.",
      "Meanwhile whisk the barley flour into a separate pot of boiling water with ½ tsp salt and beat vigorously with a wooden spoon until it forms a smooth, very thick dough.",
      "Mound the dough on a serving plate.",
      "Ladle the meat and potato sauce around the dough and scatter with chili flakes."
    ],
    use: [["barleyflour",250],["stewingbeef",400],["onion",2],["freshturmeric",10],["smokedpaprika",1],["tomatopuree",40],["potatoes",300],["chiliflakes",1],["salt",1]] },

  { id: "liechtenstein-kasknopfle", name: "Käsknöpfle (Liechtenstein Cheese Spätzle)",
    format: "pasta", protein: "cheese", carb: "pasta",
    effort: "moderate", time: "35 min", calories: 620, tags: ["liechtensteiner", "vegetarian", "hearty"], mealPrep: false,
    steps: [
      "Whisk the flour, eggs, milk and ¼ tsp salt and ¼ tsp nutmeg into a thick, sticky batter; let it rest 10 minutes.",
      "Press the batter through a spätzle press or colander into a pot of boiling water with ¼ tsp salt in batches, until the dumplings float; lift out with a slotted spoon.",
      "Layer the spätzle with the grated gruyère in a warm pan, stirring gently until melted.",
      "Melt the butter and drizzle over.",
      "Top with the crispy fried onions to serve."
    ],
    use: [["wheatflour",20],["eggs",3],["milk",100],["gruyere",150],["butter",20],["friedonions",50],["salt",0.5],["nutmeg",0.25]] },

  { id: "lithuanian-cepelinai", name: "Cepelinai (Lithuanian Potato Dumplings with Pork & Bacon)",
    group: "potato-dumplings", format: "dumplings", protein: "pork", carb: "potato",
    effort: "involved", time: "70 min", calories: 640, tags: ["lithuanian", "hearty"], mealPrep: true,
    steps: [
      "Finely grate half the potatoes and squeeze out as much liquid as possible, reserving the starchy sediment that settles at the bottom.",
      "Boil the remaining potatoes, mash them, and combine with the grated potato, reserved starch and flour to form a dough.",
      "Mix the minced pork with the grated onion, egg, ½ tsp salt and ¼ tsp black pepper for the filling.",
      "Shape the dough into ovals, enclose a spoonful of filling in each, and seal well.",
      "Simmer the dumplings in water with ½ tsp salt for 25-30 minutes until they float and firm up; meanwhile fry the bacon lardons until crisp, and serve the dumplings topped with the bacon and a dollop of sour cream."
    ],
    use: [["potatoes",1000],["pork",300],["onion",2],["eggs",1],["wheatflour",4],["baconlardons",150],["sourcream",125],["salt",1],["blackpepper",0.25]] },

  { id: "luxembourg-judd-gaardebounen", name: "Judd mat Gaardebounen (Luxembourg Smoky Bacon with Broad Beans)",
    format: "stew", protein: "pork", carb: "potato",
    effort: "moderate", time: "50 min", calories: 580, tags: ["luxembourgish", "hearty"], mealPrep: true,
    steps: [
      "Simmer the bacon lardons, a practical swap for Luxembourg's traditional smoked pork collar joint, with the leek, carrot, celery and onion in plenty of water with 2 bay leaves and ½ tsp black pepper for 25 minutes; drain, reserving a cup of the stock.",
      "Melt the butter in a pan and stir in the broad beans with a splash of the reserved stock; warm through gently.",
      "Boil the potatoes in water with ½ tsp salt until tender.",
      "Slice the bacon and vegetables.",
      "Serve the bacon and vegetables with the buttered broad beans and boiled potatoes."
    ],
    use: [["baconlardons",400],["leek",1],["carrot",200],["celery",100],["onion",1],["butter",20],["favabeans",2],["potatoes",500],["bayleaves",2],["blackpepper",0.5],["salt",0.5]] },

  // ---- "National home dishes" batch 5 (Madagascar-Oman) ----
  // Mali, Marshall Islands, Mauritania, Mexico, Micronesia, Monaco, Morocco, Nauru, Niger skipped
  // (either extensively covered already or too close to existing peanut-stew/Pacific-island/pap dishes).
  { id: "malagasy-romazava", name: "Romazava (Malagasy Beef & Greens Stew)",
    format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "50 min", calories: 520, tags: ["malagasy"], mealPrep: true,
    steps: [
      "Brown the beef with the onion and garlic in a little oil.",
      "Add the grated ginger and canned tomatoes with enough water to cover; simmer 35 minutes until the beef is tender.",
      "Stir in the spinach, which fills in here for Madagascar's anamamy leafy greens, and cook 5 minutes until wilted.",
      "Season with ¾ tsp salt.",
      "Serve over steamed rice."
    ],
    use: [["stewingbeef",400],["spinach",300],["tomatoes",1],["onion",2],["garlic",3],["ginger",15],["rice",250],["salt",0.75]] },

  { id: "malawian-nsima-ndiwo", name: "Nsima with Bean Ndiwo (Malawian Maize Porridge & Relish)",
    group: "maize-porridge-beans", format: "porridge", protein: "beans", carb: "maize",
    effort: "quick", time: "35 min", calories: 480, tags: ["malawian", "cheap", "vegetarian"], mealPrep: false,
    steps: [
      "Whisk the cornmeal into a pot of boiling water with ¼ tsp salt, stirring constantly to avoid lumps, until it forms a very thick porridge (nsima), about 10-15 minutes.",
      "Meanwhile sauté the onion and tomato until soft.",
      "Add the beans with a splash of water and simmer 10 minutes, mashing some of the beans to thicken the relish (ndiwo).",
      "Season with the chili pepper and ½ tsp salt.",
      "Serve the nsima alongside the relish."
    ],
    use: [["cornmeal",300],["whitebeans",2],["onion",1],["freshtomato",2],["chilipepper",1],["salt",0.75]] },

  { id: "malaysian-curry-laksa", name: "Curry Laksa (Malaysian Coconut Noodle Soup)",
    group: "coconut-noodle-soup", format: "soup", protein: "chicken", carb: "noodles",
    effort: "moderate", time: "35 min", calories: 560, tags: ["malaysian", "hearty"], mealPrep: false,
    steps: [
      "Sauté the shallot, garlic, ginger and lemongrass with the curry powder and sambal oelek for 2 minutes until fragrant.",
      "Add the chicken and cook until sealed on all sides.",
      "Pour in the coconut milk and stock; simmer 15 minutes until the chicken is cooked through.",
      "Cook the rice noodles separately and divide among bowls with the tofu and bean sprouts.",
      "Ladle the curry broth over and top with lime juice and cilantro."
    ],
    use: [["chicken",400],["currypowder",2],["sambaloelek",2],["coconutmilk",2],["chickenstockliquid",250],["ricenoodles",250],["tofu",200],["beansprouts",100],["lime",2],["freshcilantro",15],["lemongrass",1],["ginger",15],["garlic",3],["shallot",2]] },

  { id: "maldivian-mas-huni", name: "Mas Huni (Maldivian Tuna & Coconut Salad with Flatbread)",
    group: "coconut-raw-fish", format: "salad", protein: "fish", carb: "bread",
    effort: "quick", time: "15 min", calories: 400, tags: ["maldivian", "cheap"], mealPrep: false,
    steps: [
      "Drain the tuna and flake it into a bowl.",
      "Mix in the desiccated coconut, finely chopped onion, lime juice and chopped chili.",
      "Season with ½ tsp salt.",
      "Warm the pita bread, used here instead of Maldivian roshi flatbread.",
      "Serve the tuna salad with the warm flatbread for scooping."
    ],
    use: [["tuna",2],["desiccatedcoconut",60],["onion",1],["lime",2],["chilipepper",1],["pita",4],["salt",0.5]] },

  { id: "maltese-fenkata", name: "Stuffat tal-Fenek (Maltese Rabbit Stew)",
    format: "stew", protein: "rabbit", carb: "potato",
    effort: "involved", time: "90 min", calories: 560, tags: ["maltese", "hearty"], mealPrep: true,
    steps: [
      "Brown the rabbit pieces in a little oil, then set aside.",
      "Soften the onion and garlic in the same pan.",
      "Return the rabbit to the pan, add the canned tomatoes, red wine, thyme, 2 bay leaves, ¾ tsp salt and ½ tsp black pepper, and simmer covered for 45 minutes.",
      "Add the potatoes and carrot and cook a further 25-30 minutes until everything is tender.",
      "Stir in the peas for the final 5 minutes of cooking."
    ],
    use: [["rabbit",450],["onion",2],["garlic",3],["tomatoes",1],["redwine",150],["driedthyme",2],["potatoes",400],["carrot",200],["peas",150],["bayleaves",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "moldovan-mamaliga", name: "Mămăligă with Fried Pork, Egg & Cheese (Moldovan Polenta)",
    group: "cornmeal-cheese", format: "porridge", protein: "pork", carb: "maize",
    effort: "moderate", time: "40 min", calories: 600, tags: ["moldovan", "hearty"], mealPrep: false,
    steps: [
      "Whisk the cornmeal into a pot of boiling water with ¼ tsp salt and stir constantly for 10-15 minutes until it forms a very thick porridge.",
      "Pour it onto a board or plate and let it firm up slightly before slicing into wedges.",
      "Meanwhile season the pork with ¼ tsp salt and ¼ tsp black pepper and fry it in its own fat until browned and cooked through.",
      "Fry the eggs separately, sunny-side up.",
      "Serve the mămăligă topped with crumbled feta in place of brânză, plus sour cream, the fried pork and a fried egg."
    ],
    use: [["cornmeal",300],["pork",300],["eggs",3],["feta",100],["sourcream",125],["salt",0.5],["blackpepper",0.25]] },

  { id: "mongolian-buuz", name: "Buuz (Mongolian Steamed Meat Dumplings)",
    group: "meat-dumplings", format: "dumplings", protein: "lamb", carb: "dumpling",
    effort: "moderate", time: "45 min", calories: 520, tags: ["mongolian", "hearty"], mealPrep: true,
    steps: [
      "Mix the lamb mince with finely grated onion and garlic, ¾ tsp salt and ½ tsp black pepper, adding a splash of water until smooth.",
      "Place a spoonful of filling in the centre of each dumpling wrapper.",
      "Pinch the edges together at the top, leaving a small vent for steam to escape.",
      "Brush the base of each dumpling with a little oil to stop them sticking.",
      "Arrange in a steamer without touching and steam for 15-18 minutes until cooked through."
    ],
    use: [["lambmince",400],["onion",2],["garlic",2],["dumplingwrappers",24],["wokoil",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "montenegrin-kacamak", name: "Kačamak (Montenegrin Cornmeal & Cheese Porridge)",
    group: "cornmeal-cheese", format: "porridge", protein: "cheese", carb: "maize",
    effort: "quick", time: "40 min", calories: 560, tags: ["montenegrin", "vegetarian", "hearty"], mealPrep: false,
    steps: [
      "Boil the potatoes until tender, then mash roughly.",
      "Bring water with ½ tsp salt to the boil, melt in the butter, and whisk in the cornmeal, stirring constantly for 15-20 minutes until very thick.",
      "Beat the mashed potato into the cornmeal along with the grated gouda, a stand-in for kajmak, until stretchy and well combined.",
      "Season with ¼ tsp black pepper, and taste.",
      "Serve hot with a dollop of sour cream."
    ],
    use: [["cornmeal",250],["potatoes",300],["butter",30],["goudacheese",150],["sourcream",125],["salt",0.5],["blackpepper",0.25]] },

  { id: "mozambican-matapa", name: "Matapa (Mozambican Peanut & Coconut Greens Stew)",
    group: "peanut-stew", format: "stew", protein: "seafood", carb: "rice",
    effort: "moderate", time: "35 min", calories: 480, tags: ["mozambican"], mealPrep: true,
    steps: [
      "Sauté the onion and garlic until soft.",
      "Add the canned tomatoes and simmer 5 minutes.",
      "Stir in the peanut butter, coconut milk and ½ tsp salt until smooth.",
      "Add the spinach, used here for the young cassava leaves this dish traditionally calls for, and the prawns, and simmer 12-15 minutes until the greens are very soft and the sauce has thickened.",
      "Serve over rice."
    ],
    use: [["onion",1],["garlic",3],["tomatoes",1],["peanutbutter",3],["coconutmilk",1],["spinach",300],["prawns",150],["rice",250],["salt",0.5]] },

  { id: "burmese-mohinga", name: "Mohinga (Burmese Fish & Rice Noodle Soup)",
    format: "soup", protein: "fish", carb: "noodles",
    effort: "moderate", time: "40 min", calories: 500, tags: ["burmese"], mealPrep: false,
    steps: [
      "Simmer the cod with the lemongrass, ginger, garlic and shallot in plenty of water for 15 minutes until the fish flakes easily.",
      "Lift out the fish and flake it; whisk the chickpea flour and ½ tsp ground turmeric into the broth to thicken slightly.",
      "Season the broth with the fish sauce and ¼ tsp black pepper.",
      "Cook the rice noodles separately and divide among bowls.",
      "Ladle the broth and flaked fish over the noodles; top with a halved boiled egg, lime and cilantro."
    ],
    use: [["codfillet",300],["lemongrass",1],["ginger",15],["garlic",3],["shallot",2],["chickpeaflour",40],["fishsauce",2],["ricenoodles",250],["eggs",2],["lime",1],["freshcilantro",15],["groundturmeric",0.5],["blackpepper",0.25]] },

  { id: "namibian-kapana-pap", name: "Kapana with Pap (Namibian Grilled Beef & Maize Porridge)",
    format: "porridge", protein: "beef", carb: "maize",
    effort: "moderate", time: "35 min", calories: 540, tags: ["namibian", "hearty"], mealPrep: false,
    steps: [
      "Rub the beef strips with smoked paprika, chili flakes, cumin, grated ginger, garlic and ½ tsp salt.",
      "Sear hot and fast in a pan or on a grill until charred at the edges.",
      "Whisk the cornmeal into boiling water with ½ tsp salt, stirring constantly for 10-15 minutes to make the pap.",
      "Toss the onion and tomato into a quick salsa.",
      "Serve the beef over the pap with the salsa alongside."
    ],
    use: [["beefsteak",2],["smokedpaprika",1],["chiliflakes",1],["groundcumin",1],["ginger",10],["garlic",3],["cornmeal",300],["onion",1],["freshtomato",2],["salt",1]] },

  { id: "nepali-dal-bhat-tarkari", name: "Dal Bhat Tarkari (Nepali Lentils, Rice & Vegetable Curry)",
    group: "dal", format: "curry", protein: "lentils", carb: "rice",
    effort: "moderate", time: "40 min", calories: 520, tags: ["nepali", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Simmer the lentils with half the turmeric, ¾ tsp salt and plenty of water for 15-18 minutes until soft, then lightly mash for the dal.",
      "Sauté the onion and garlic with the ground cumin, 1 tsp cumin seeds, the remaining turmeric and ¼ tsp salt.",
      "Add the carrot and green beans and cook 8 minutes.",
      "Stir in the spinach and chili flakes until wilted for the tarkari.",
      "Cook the rice separately and serve the dal, tarkari and rice together."
    ],
    use: [["redlentils",200],["rice",250],["groundcumin",1],["freshturmeric",10],["chiliflakes",1],["greenbeans",200],["carrot",150],["spinach",150],["garlic",3],["onion",1],["salt",1],["cuminseeds",1]] },

  { id: "dutch-stamppot-boerenkool", name: "Boerenkool Stamppot met Rookworst (Dutch Kale Mash with Smoked Sausage)",
    format: "potato-plate", protein: "pork", carb: "potato",
    effort: "quick", time: "35 min", calories: 620, tags: ["dutch", "hearty", "cheap"], mealPrep: true,
    steps: [
      "Boil the potatoes until tender, about 20 minutes.",
      "Meanwhile heat the rookworst gently in a pan of hot water for 10-15 minutes.",
      "Drain the potatoes and mash with the butter, milk, ¼ tsp nutmeg and ¼ tsp black pepper.",
      "Stir the shredded kale through the hot mash so it wilts slightly.",
      "Slice the rookworst and serve on top of the mash with mustard."
    ],
    use: [["potatoes",800],["kale",300],["rookworst",1],["butter",30],["milk",80],["mustard",1],["nutmeg",0.25],["blackpepper",0.25]] },

  { id: "newzealand-mince-pie", name: "Kiwi Mince & Cheese Pie (New Zealand Meat Pie)",
    group: "meat-pie", format: "pie", protein: "beef", carb: "pastry",
    effort: "moderate", time: "50 min", calories: 640, tags: ["newzealand", "hearty"], mealPrep: true,
    steps: [
      "Brown the beef with the onion, garlic and ½ tsp black pepper.",
      "Stir in the flour and cook 1 minute, then add the tomato puree, Worcestershire sauce and beef stock.",
      "Simmer 15 minutes until thick, then stir in half the cheese.",
      "Line small pie dishes or a baking dish with puff pastry, spoon in the filling, and top with the remaining cheese and a pastry lid.",
      "Bake at 200°C for 20-25 minutes until golden."
    ],
    use: [["puffpastry",2],["beef",400],["onion",1],["garlic",2],["tomatopuree",40],["wheatflour",2],["worcestershiresauce",1],["beefstockliquid",150],["cheese",100],["blackpepper",0.5]] },

  { id: "nicaraguan-vigoron", name: "Vigorón (Nicaraguan Cassava with Pork & Cabbage Salad)",
    format: "salad", protein: "pork", carb: "root",
    effort: "moderate", time: "45 min", calories: 560, tags: ["nicaraguan", "cheap"], mealPrep: false,
    steps: [
      "Boil the cassava in water with ½ tsp salt for 20-25 minutes until tender.",
      "Meanwhile sprinkle the pork belly with ½ tsp salt and roast or fry it until deeply crisp, then chop into pieces; this takes the place of chicharrones.",
      "Toss the shredded cabbage with the chopped tomato, onion and rice vinegar for a quick curtido-style salad.",
      "Drain the cassava.",
      "Serve the cassava topped with the crispy pork and the cabbage salad."
    ],
    use: [["cassava",500],["pork",400],["pointedcabbage",300],["freshtomato",2],["onion",1],["ricevinegar",2],["salt",1]] },

  { id: "nigerian-egusi-soup", name: "Egusi Soup (Nigerian Melon Seed & Greens Soup)",
    format: "stew", protein: "beef", carb: "rice",
    effort: "moderate", time: "45 min", calories: 540, tags: ["nigerian", "hearty"], mealPrep: true,
    steps: [
      "Brown the beef in the palm oil.",
      "Add the onion, chili, ¾ tsp salt and ¼ tsp black pepper and cook until soft.",
      "Stir the egusi seeds into a little water to form a paste, then add to the pot along with the dried anchovies.",
      "Simmer 15-20 minutes, stirring occasionally, until the egusi has cooked through and thickened the soup.",
      "Fold in the spinach in place of ugu or bitter leaf, and cook a further 5 minutes; serve with rice."
    ],
    use: [["stewingbeef",400],["palmoil",2],["onion",1],["chilipepper",1],["egusiseeds",150],["driedanchovies",20],["spinach",300],["rice",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "northkorean-naengmyeon", name: "Naengmyeon-Style Cold Noodles (North Korean Chilled Beef Broth Noodles)",
    format: "soup", protein: "beef", carb: "noodles",
    effort: "moderate", time: "30 min (plus chilling)", calories: 460, tags: ["northkorean"], mealPrep: false,
    steps: [
      "Chill the beef stock in the fridge, seasoned with rice vinegar and sugar, until very cold.",
      "Cook the rice noodles, used here instead of the traditional buckwheat naengmyeon noodles, according to the pack, then rinse under cold water until chilled.",
      "Sear the beef steak and slice thinly once rested.",
      "Divide the noodles among bowls and ladle over the icy broth.",
      "Top with the sliced beef, cucumber ribbons and a halved boiled egg."
    ],
    use: [["beefsteak",1],["beefstockliquid",500],["ricevinegar",2],["sugar",1],["cucumber",1],["eggs",2],["ricenoodles",250]] },

  { id: "macedonian-tavce-gravce", name: "Tavče Gravče (North Macedonian Baked Beans)",
    group: "smoky-white-bean-stew", format: "bake", protein: "beans", carb: "none",
    effort: "moderate", time: "55 min", calories: 480, tags: ["macedonian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Sauté the onion and pepper in the olive oil until soft.",
      "Stir in the flour, smoked paprika and 1 tsp paprika and cook 1 minute.",
      "Add the beans with their liquid, a splash of water, the oregano, ¾ tsp salt and ½ tsp black pepper; simmer 15 minutes on the stove.",
      "Transfer to an oven dish.",
      "Bake at 200°C for 20-25 minutes until the top is lightly browned."
    ],
    use: [["whitebeans",3],["onion",2],["pepper",1],["smokedpaprika",1],["wheatflour",1],["oregano",1],["oliveoil",2],["paprika",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "norwegian-farikal", name: "Fårikål (Norwegian Lamb & Cabbage Stew)",
    format: "stew", protein: "lamb", carb: "potato",
    effort: "involved", time: "2 hr 15 min", calories: 520, tags: ["norwegian", "hearty"], mealPrep: true,
    steps: [
      "Layer the lamb and cabbage wedges in a large pot, seasoning the layers with 1 tsp salt, ½ tsp black pepper and the allspice berries.",
      "Add enough water to just cover.",
      "Bring to a simmer, cover, and cook gently for about 2 hours until the lamb is falling-apart tender.",
      "Add the potatoes for the final 25-30 minutes of cooking.",
      "Serve everything together in bowls with the broth."
    ],
    use: [["lambleg",500],["pointedcabbage",800],["potatoes",500],["allspice",2],["salt",1],["blackpepper",0.5]] },

  { id: "omani-shuwa", name: "Shuwa-Style Spiced Slow-Roasted Lamb (Oman)",
    format: "grill", protein: "lamb", carb: "rice",
    effort: "involved", time: "3 hr", calories: 580, tags: ["omani", "hearty"], mealPrep: true,
    steps: [
      "Rub the lamb all over with the baharat spice mix, ¾ tsp salt, ½ tsp ground turmeric, crushed garlic and olive oil.",
      "Cover and marinate in the fridge for at least a few hours, ideally overnight.",
      "Wrap tightly in foil and roast at 150°C for about 3 hours until completely tender.",
      "Rest for 10 minutes, then shred.",
      "Serve over rice cooked with ¼ tsp salt and 1 bay leaf, with the cooking juices spooned over."
    ],
    use: [["lambleg",800],["baharat",2],["garlic",4],["oliveoil",2],["rice",300],["salt",1],["groundturmeric",0.5],["bayleaves",1]] },

  // ---- "National home dishes" batch 6 (Pakistan-Rwanda) ----
  // Palau, Papua New Guinea skipped (too similar to Pacific-island dishes already covered).
  // Qatar skipped (Machbūs duplicates the existing Bahraini machboos recipe).
  { id: "pakistani-chicken-karahi", name: "Chicken Karahi (Pakistani Tomato & Ginger Curry)",
    format: "curry", protein: "chicken", carb: "none",
    effort: "moderate", time: "40 min", calories: 520, tags: ["pakistani", "hearty"], mealPrep: true,
    steps: [
      "Sear the chicken pieces in hot oil until browned on all sides.",
      "Add the ginger, garlic and canned tomatoes; cook down for 10 minutes, mashing the tomatoes, until the oil starts to separate.",
      "Stir in the cumin, coriander, turmeric, chili flakes, ¾ tsp salt and ½ tsp black pepper and cook 2 minutes.",
      "Cover and simmer 15 minutes until the chicken is cooked through and the sauce has thickened.",
      "Finish with slivers of ginger, chopped green chili and cilantro."
    ],
    use: [["chicken",500],["ginger",20],["garlic",4],["tomatoes",2],["groundcumin",1],["groundcoriander",1],["freshturmeric",10],["chiliflakes",1],["freshcilantro",15],["chilipepper",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "palestinian-musakhan", name: "Musakhan (Palestinian Sumac Chicken with Onions)",
    format: "wrap", protein: "chicken", carb: "bread",
    effort: "moderate", time: "55 min", calories: 580, tags: ["palestinian", "hearty"], mealPrep: false,
    steps: [
      "Toss the chicken with olive oil, half the sumac, allspice, ½ tsp salt and ½ tsp black pepper; roast at 200°C for 30-35 minutes until cooked through.",
      "Meanwhile slowly cook the sliced onions in olive oil for 20 minutes until soft and golden, then stir in the remaining sumac.",
      "Toast the pine nuts in a dry pan until golden.",
      "Warm the pita bread and spread with the sumac onions.",
      "Top with the roasted chicken and toasted pine nuts."
    ],
    use: [["chicken",500],["oliveoil",3],["sumac",3],["allspice",1],["onion",3],["pinenuts",30],["pita",4],["salt",0.5],["blackpepper",0.5]] },

  { id: "panamanian-sancocho", name: "Sancocho (Panamanian Chicken & Root Vegetable Stew)",
    format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "55 min", calories: 520, tags: ["panamanian", "hearty"], mealPrep: true,
    steps: [
      "Season the chicken pieces with ½ tsp black pepper and brown them, then add the onion and garlic and cook until soft.",
      "Add water to cover, 1 tsp salt, the corn on the cob, cassava and sweet potato, and simmer 30 minutes.",
      "Stir in the shredded cabbage and oregano and cook a further 10 minutes until the vegetables are tender.",
      "Finish with plenty of chopped cilantro in place of the traditional culantro herb.",
      "Serve with rice."
    ],
    use: [["chicken",500],["onion",2],["garlic",3],["corncob",2],["cassava",300],["sweetpotato",300],["pointedcabbage",200],["oregano",1],["freshcilantro",15],["rice",250],["salt",1],["blackpepper",0.5]] },

  { id: "paraguayan-sopa-paraguaya", name: "Sopa Paraguaya (Paraguayan Cheese & Onion Cornbread)",
    format: "bake", protein: "cheese", carb: "maize",
    effort: "moderate", time: "50 min", calories: 480, tags: ["paraguayan", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Sauté the chopped onion in a little butter until soft and translucent.",
      "Whisk the cornmeal with the eggs, milk and ½ tsp salt until smooth.",
      "Stir in the softened onion, grated gouda and melted butter.",
      "Pour into a greased baking dish.",
      "Bake at 180°C for 35-40 minutes until set and golden on top."
    ],
    use: [["cornmeal",300],["onion",2],["eggs",3],["milk",200],["goudacheese",150],["butter",30],["salt",0.5]] },

  { id: "peruvian-lomo-saltado", name: "Lomo Saltado (Peruvian Beef & Fries Stir-Fry)",
    format: "stir-fry", protein: "beef", carb: "rice",
    effort: "moderate", time: "30 min", calories: 620, tags: ["peruvian", "hearty"], mealPrep: false,
    steps: [
      "Toss the beef strips with soy sauce, rice vinegar, 1 tsp ground cumin and ½ tsp black pepper and marinate 10 minutes.",
      "Stir-fry the beef over high heat until browned, then set aside.",
      "In the same pan, stir-fry the onion, tomato and chili flakes for 3-4 minutes.",
      "Return the beef to the pan, add the fries and toss everything together for 1-2 minutes.",
      "Scatter with parsley and serve with rice."
    ],
    use: [["beefsteak",2],["soy",30],["ricevinegar",1],["onion",2],["freshtomato",2],["chiliflakes",1],["frenchfries",400],["freshparsley",10],["rice",200],["groundcumin",0.33],["blackpepper",0.5]] },

  { id: "filipino-chicken-adobo", name: "Chicken Adobo (Filipino Braised Chicken)",
    format: "stew", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 520, tags: ["filipino", "hearty"], mealPrep: true,
    steps: [
      "Combine the chicken, soy sauce, rice vinegar, garlic, 3 bay leaves and 1 tsp black pepper in a pot.",
      "Bring to a simmer, then cover and cook for 25-30 minutes, turning occasionally, until the chicken is tender.",
      "Uncover and simmer a further 10 minutes to reduce and thicken the sauce.",
      "Skim off any excess fat.",
      "Serve over rice with the sauce spooned over."
    ],
    use: [["chicken",500],["soy",60],["ricevinegar",3],["garlic",5],["rice",250],["blackpepper",1],["bayleaves",3]] },

  { id: "polish-pierogi", name: "Pierogi Ruskie (Polish Potato & Cheese Dumplings)",
    group: "potato-dumplings", format: "dumplings", protein: "cheese", carb: "dumpling",
    effort: "involved", time: "70 min", calories: 600, tags: ["polish", "vegetarian", "hearty"], mealPrep: true,
    steps: [
      "Boil the potatoes until tender, then mash well.",
      "Combine the flour, eggs and ¼ tsp salt with a little water into a smooth, firm dough; rest 15 minutes.",
      "Mix the mashed potato with the grated gouda, sautéed onion, ¼ tsp salt and ½ tsp black pepper for the filling.",
      "Roll out the dough thinly, cut into circles, fill each with a spoonful of filling and fold and pinch to seal.",
      "Boil the pierogi in batches until they float, then pan-fry in butter until golden; serve with sour cream."
    ],
    use: [["potatoes",500],["wheatflour",30],["eggs",2],["goudacheese",150],["onion",1],["butter",20],["sourcream",125],["salt",0.5],["blackpepper",0.5]] },

  { id: "portuguese-bacalhau-a-bras", name: "Bacalhau à Brás (Portuguese Cod, Fries & Egg)",
    format: "egg-dish", protein: "fish", carb: "potato",
    effort: "moderate", time: "35 min", calories: 560, tags: ["portuguese", "hearty"], mealPrep: false,
    steps: [
      "Poach the cod in simmering water for 8-10 minutes until it flakes easily, then flake it into pieces.",
      "Sauté the onion and garlic in olive oil until soft.",
      "Add the fries and flaked cod and toss together for 2-3 minutes.",
      "Pour in the eggs, beaten with ¼ tsp salt and ½ tsp black pepper, and stir gently over low heat until just set and creamy, not fully scrambled.",
      "Scatter with olives and parsley to serve."
    ],
    use: [["codfillet",350],["onion",2],["garlic",2],["oliveoil",2],["frenchfries",400],["eggs",4],["olives",50],["freshparsley",10],["salt",0.25],["blackpepper",0.5]] },

  { id: "romanian-sarmale", name: "Sarmale (Romanian Stuffed Cabbage Rolls)",
    group: "stuffed-leaves-veg", format: "stuffed", protein: "pork", carb: "rice",
    effort: "involved", time: "90 min", calories: 560, tags: ["romanian", "hearty"], mealPrep: true,
    steps: [
      "Blanch the cabbage leaves in boiling water for 2-3 minutes until pliable, then trim the tough centre rib.",
      "Mix the pork, beef, rice, grated onion, dill, 1 tsp salt, ½ tsp black pepper and 1 tsp paprika for the filling.",
      "Place a spoonful of filling on each cabbage leaf and roll up tightly, tucking in the sides.",
      "Layer the rolls in a pot with 2 bay leaves, cover with water and simmer gently, covered, for about an hour until the rice is cooked and the rolls are tender.",
      "Serve with sour cream and a side of polenta."
    ],
    use: [["pointedcabbage",800],["pork",250],["beef",250],["rice",100],["onion",1],["freshdill",15],["sourcream",125],["cornmeal",150],["salt",1],["blackpepper",0.5],["paprika",1],["bayleaves",2]] },

  { id: "russian-pelmeni", name: "Pelmeni (Russian Meat Dumplings)",
    group: "meat-dumplings", format: "dumplings", protein: "beef", carb: "dumpling",
    effort: "involved", time: "75 min", calories: 560, tags: ["russian", "hearty"], mealPrep: true,
    steps: [
      "Mix the flour, eggs and ¼ tsp salt with a little water into a smooth, firm dough; rest 20 minutes.",
      "Combine the beef and pork mince with the grated onion, ¾ tsp salt and ½ tsp black pepper for the filling.",
      "Roll the dough thinly and cut into circles; place a small spoonful of filling on each and fold and pinch closed.",
      "Boil the pelmeni in batches for 5-7 minutes until they float and are cooked through.",
      "Serve with a dollop of sour cream and chopped dill."
    ],
    use: [["wheatflour",30],["eggs",2],["beef",200],["pork",200],["onion",1],["sourcream",125],["freshdill",10],["salt",1],["blackpepper",0.5]] },

  { id: "rwandan-isombe", name: "Isombe (Rwandan Cassava Leaf & Eggplant Stew)",
    group: "peanut-stew", format: "stew", protein: "none", carb: "rice",
    effort: "moderate", time: "50 min", calories: 460, tags: ["rwandan", "vegetarian"], mealPrep: true,
    steps: [
      "Sauté the onion and garlic in the palm oil until soft.",
      "Add the diced eggplant and cook 5 minutes.",
      "Stir in the spinach, used here for the pounded cassava leaves this dish traditionally uses, and chopped tomato; cover and simmer 20-25 minutes until very soft.",
      "Stir in the peanut butter and 1 tsp salt until well combined.",
      "Serve with rice or steamed plantain."
    ],
    use: [["onion",2],["garlic",3],["palmoil",2],["eggplant",1],["spinach",300],["freshtomato",2],["peanutbutter",3],["rice",250],["salt",1]] },

  // ---- "National home dishes" batch 7 (Saint Kitts and Nevis-Tuvalu) ----
  // San Marino, Sierra Leone, Solomon Islands, South Korea, Spain, Sudan, Thailand, Timor-Leste, Tonga, Tuvalu skipped
  // (extensively covered already, or too close to an existing dish/near-duplicate of a dish added elsewhere in this batch).
  { id: "kittitian-saltfish", name: "Stewed Saltfish with Spicy Plantains (Saint Kitts and Nevis)",
    group: "saltfish-plantain", format: "stew", protein: "fish", carb: "root",
    effort: "moderate", time: "35 min", calories: 480, tags: ["kittitian"], mealPrep: false,
    steps: [
      "Poach the cod in simmering water for 8 minutes until it flakes easily, then flake it; fresh cod stands in here for the salted, dried codfish traditionally used.",
      "Sauté the onion, pepper and chili in oil until soft.",
      "Add the flaked cod, thyme, parsley, 1 tsp salt and ¼ tsp black pepper, and cook together for 5 minutes.",
      "Slice the plantain and fry in a separate pan until golden and caramelized.",
      "Serve the saltfish with the fried plantain."
    ],
    use: [["codfillet",350],["onion",2],["pepper",1],["chilipepper",1],["freshthyme",2],["freshparsley",10],["plantain",2],["salt",1],["blackpepper",0.25]] },

  { id: "saintlucian-green-fig-saltfish", name: "Green Fig and Saltfish (Saint Lucian Plantain & Cod)",
    group: "saltfish-plantain", format: "stew", protein: "fish", carb: "root",
    effort: "moderate", time: "40 min", calories: 460, tags: ["saintlucian"], mealPrep: false,
    steps: [
      "Boil the plantain, used in place of unripe green banana, in water with ¼ tsp salt for 15 minutes until just tender; slice.",
      "Poach the cod for 8 minutes until it flakes easily, then flake it.",
      "Sauté the onion, garlic and pepper until soft, then add the tomato, thyme, allspice, ¾ tsp salt and ¼ tsp black pepper.",
      "Stir in the flaked cod and cook together for 5 minutes.",
      "Serve the saltfish mixture over the sliced plantain."
    ],
    use: [["plantain",3],["codfillet",300],["onion",2],["garlic",2],["pepper",1],["freshtomato",2],["driedthyme",1],["allspice",1],["salt",1],["blackpepper",0.25]] },

  { id: "vincentian-breadfruit-saltfish", name: "Roast Breadfruit and Saltfish (Saint Vincent and the Grenadines)",
    group: "saltfish-plantain", format: "stew", protein: "fish", carb: "root",
    effort: "moderate", time: "45 min", calories: 460, tags: ["vincentian"], mealPrep: false,
    steps: [
      "Roast the sweet potato in place of breadfruit at 200°C for 30-35 minutes until tender; slice when cool enough to handle.",
      "Poach the cod for 8 minutes until it flakes easily, then flake it.",
      "Sauté the onion and tomato in oil until soft.",
      "Add the flaked cod, sliced cucumber, butter, ¾ tsp salt and ¼ tsp black pepper, and simmer 5 minutes.",
      "Serve the saltfish alongside the roasted sweet potato."
    ],
    use: [["sweetpotato",600],["codfillet",300],["onion",1],["freshtomato",2],["cucumber",1],["butter",15],["salt",0.75],["blackpepper",0.25]] },

  { id: "samoan-oka-ia", name: "Oka i'a (Samoan Coconut Fish Salad)",
    group: "coconut-raw-fish", format: "salad", protein: "fish", carb: "none",
    effort: "quick", time: "20 min", calories: 400, tags: ["samoan", "cheap"], mealPrep: false,
    steps: [
      "Drain the tuna and flake it into a bowl (canned tuna stands in for the fresh raw fish used locally).",
      "Toss with the lime juice and let sit for 10 minutes.",
      "Fold in the coconut milk, diced cucumber and tomato.",
      "Season with the chopped chili and ½ tsp salt.",
      "Serve chilled."
    ],
    use: [["tuna",2],["lime",2],["coconutmilk",1],["cucumber",1],["freshtomato",2],["chilipepper",1],["salt",0.5]] },

  { id: "saotomean-calulu", name: "Calulu (São Toméan Fish, Okra & Palm Oil Stew)",
    group: "okra-fish-stew", format: "stew", protein: "fish", carb: "rice",
    effort: "moderate", time: "45 min", calories: 480, tags: ["saotomean"], mealPrep: true,
    steps: [
      "Sauté the onion and garlic in the palm oil until soft.",
      "Add the canned tomatoes and dried anchovies and simmer 10 minutes.",
      "Add the cod and okra, cover and simmer 15-18 minutes until the fish flakes and the okra is tender.",
      "Season with the chili pepper and ¾ tsp salt.",
      "Serve with rice."
    ],
    use: [["onion",2],["garlic",3],["palmoil",2],["tomatoes",1],["driedanchovies",15],["codfillet",350],["okra",250],["chilipepper",1],["rice",250],["salt",0.75]] },

  { id: "saudi-saleeg", name: "Saleeg (Saudi Creamy Rice with Spiced Chicken)",
    format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 580, tags: ["saudi", "hearty"], mealPrep: true,
    steps: [
      "Simmer the chicken with the garlic, cloves, cinnamon, 2 bay leaves, ¾ tsp salt and ½ tsp black pepper in plenty of water for 25 minutes until cooked through; reserve the stock.",
      "Remove the chicken and roast or grill it briefly until lightly browned.",
      "Cook the rice in the reserved stock until nearly tender.",
      "Stir in the milk and cardamom and continue cooking gently, stirring often, until thick and creamy like a risotto.",
      "Serve the creamy rice topped with the chicken."
    ],
    use: [["chicken",600],["garlic",3],["cloves",1],["groundcinnamon",1],["rice",300],["milk",300],["groundcardamom",1],["bayleaves",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "senegalese-thieboudienne", name: "Thieboudienne (Senegalese Fish & Rice with Vegetables)",
    format: "rice-dish", protein: "fish", carb: "rice",
    effort: "involved", time: "80 min", calories: 560, tags: ["senegalese", "hearty"], mealPrep: true,
    steps: [
      "Sear the cod pieces briefly, then set aside.",
      "Sauté the onion and garlic with the tomato puree, ¾ tsp salt and ½ tsp black pepper until fragrant, about 5 minutes.",
      "Add the cassava, carrot, turnip and cabbage with enough water to cover; simmer 25 minutes.",
      "Return the fish to the pot and cook a further 10 minutes; stir in the chili pepper.",
      "Cook the rice separately in a little of the stew's broth, then serve everything together."
    ],
    use: [["codfillet",400],["onion",2],["garlic",3],["tomatopuree",60],["cassava",300],["carrot",200],["turnip",1],["pointedcabbage",200],["chilipepper",1],["rice",250],["salt",0.75],["blackpepper",0.5]] },

  { id: "serbian-pasulj", name: "Pasulj (Serbian Smoky White Bean Stew)",
    group: "smoky-white-bean-stew", format: "stew", protein: "pork", carb: "bread",
    effort: "moderate", time: "50 min", calories: 480, tags: ["serbian", "hearty", "cheap"], mealPrep: true,
    steps: [
      "Fry the bacon lardons with the onion and carrot until the onion is soft.",
      "Stir in the flour and smoked paprika and cook 1 minute.",
      "Add the beans with their liquid, 2 bay leaves and enough water to just cover; simmer 25-30 minutes until thickened.",
      "Season with ¼ tsp salt and ½ tsp black pepper.",
      "Scatter with parsley and serve with bread."
    ],
    use: [["baconlardons",150],["onion",2],["carrot",150],["wheatflour",1],["smokedpaprika",1],["whitebeans",3],["freshparsley",10],["bread",4],["bayleaves",2],["salt",0.25],["blackpepper",0.5]] },

  { id: "seychellois-fish-curry", name: "Seychellois Coconut Fish Curry",
    group: "coconut-fish-curry", format: "curry", protein: "fish", carb: "rice",
    effort: "moderate", time: "35 min", calories: 500, tags: ["seychellois"], mealPrep: false,
    steps: [
      "Sauté the onion, garlic and ginger until fragrant.",
      "Stir in the curry powder, turmeric and ¾ tsp salt and cook 1 minute.",
      "Add the coconut milk and a splash of water; bring to a gentle simmer.",
      "Add the cod pieces and simmer 12-15 minutes until cooked through.",
      "Finish with fresh thyme and serve over rice."
    ],
    use: [["onion",2],["garlic",3],["ginger",15],["currypowder",2],["freshturmeric",10],["coconutmilk",1],["codfillet",400],["freshthyme",2],["rice",250],["salt",0.75]] },

  { id: "singaporean-chicken-rice", name: "Hainanese Chicken Rice (Singapore)",
    format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 560, tags: ["singaporean", "hearty"], mealPrep: true,
    steps: [
      "Simmer the chicken thighs with the ginger, garlic and a star anise in plenty of water for 25-30 minutes until cooked through; reserve the stock.",
      "Cook the rice in the reserved stock with a little extra garlic and ginger for fragrance.",
      "Slice the chicken once rested.",
      "Mix a dipping sauce from dark soy sauce, sesame oil and sambal oelek.",
      "Serve the sliced chicken over the rice with cucumber and the dipping sauce, garnished with spring onion."
    ],
    use: [["chicken",600],["ginger",20],["garlic",4],["staranise",1],["rice",300],["darksoysauce",2],["sesameoil",1],["sambaloelek",1],["cucumber",1],["springonion",2]] },

  { id: "slovak-bryndzove-halusky", name: "Bryndzové Halušky (Slovak Potato Dumplings with Cheese & Bacon)",
    group: "potato-dumplings", format: "dumplings", protein: "pork", carb: "dumpling",
    effort: "moderate", time: "45 min", calories: 620, tags: ["slovak", "vegetarian", "hearty"], mealPrep: false,
    steps: [
      "Grate the potatoes finely and mix with the flour, egg and ¼ tsp salt into a sticky dough.",
      "Press small pieces of the dough directly into a pot of boiling water with ¼ tsp salt and cook until they float, 2-3 minutes; drain.",
      "Fry the bacon lardons until crisp.",
      "Toss the warm dumplings with the crumbled feta, used here in place of bryndza, until creamy.",
      "Top with the crispy bacon to serve."
    ],
    use: [["potatoes",800],["wheatflour",6],["eggs",1],["feta",150],["baconlardons",150],["salt",0.5]] },

  { id: "slovenian-jota", name: "Jota (Slovenian Sauerkraut & Bean Stew)",
    format: "stew", protein: "pork", carb: "potato",
    effort: "moderate", time: "55 min", calories: 500, tags: ["slovenian", "hearty"], mealPrep: true,
    steps: [
      "Fry the bacon lardons with the onion until golden.",
      "Add the sauerkraut, beans and potatoes with 2 bay leaves and enough water to cover.",
      "Simmer 30-35 minutes until the potatoes are tender.",
      "Mash a portion of the potatoes and beans against the side of the pot to thicken.",
      "Season with the dried thyme and ¼ tsp black pepper and serve hot."
    ],
    use: [["baconlardons",150],["onion",1],["sauerkraut",400],["whitebeans",2],["potatoes",400],["driedthyme",1],["bayleaves",2],["blackpepper",0.25]] },

  { id: "somali-suqaar", name: "Suqaar (Somali Spiced Beef Stir-Fry with Flatbread)",
    format: "stir-fry", protein: "beef", carb: "potato",
    effort: "moderate", time: "35 min", calories: 540, tags: ["somali", "hearty"], mealPrep: false,
    steps: [
      "Cube the beef and season with cumin, coriander, cardamom, cinnamon, ½ tsp ground turmeric, ½ tsp salt and ¼ tsp black pepper.",
      "Sear the beef over high heat until browned.",
      "Add the onion, pepper and potatoes and cook 15-18 minutes, covered, until the potatoes are tender.",
      "Finish with plenty of fresh cilantro.",
      "Warm the pita bread in place of Somali canjeero flatbread, and serve alongside."
    ],
    use: [["stewingbeef",450],["groundcumin",1],["groundcoriander",1],["groundcardamom",1],["groundcinnamon",1],["onion",1],["pepper",1],["potatoes",300],["freshcilantro",15],["pita",4],["salt",0.5],["blackpepper",0.25],["groundturmeric",0.5]] },

  { id: "southafrican-bobotie", name: "Bobotie (South African Curried Mince with Egg Topping)",
    format: "bake", protein: "beef", carb: "bread",
    effort: "moderate", time: "60 min", calories: 580, tags: ["southafrican", "hearty"], mealPrep: true,
    steps: [
      "Soak a slice of bread in a little milk, then mash it into the beef along with the onion, garlic, curry powder, turmeric, raisins, ¾ tsp salt and ¼ tsp black pepper.",
      "Fry the mixture in a pan until the beef is browned and cooked through.",
      "Spoon into a baking dish and press down flat.",
      "Whisk the eggs with the remaining milk, pour over the top and tuck in 2 bay leaves.",
      "Bake at 180°C for 25-30 minutes until the topping is set and golden; scatter with walnuts."
    ],
    use: [["beef",500],["bread",1],["milk",150],["onion",1],["garlic",2],["currypowder",2],["freshturmeric",5],["raisins",50],["eggs",2],["walnuts",30],["salt",0.75],["blackpepper",0.25],["bayleaves",2]] },

  { id: "southsudanese-asida-mullah", name: "Asida with Mullah (South Sudanese Sorghum Dough & Tomato Gravy)",
    format: "porridge", protein: "beef", carb: "millet",
    effort: "moderate", time: "40 min", calories: 500, tags: ["southsudanese", "cheap"], mealPrep: false,
    steps: [
      "Brown the beef in a pan.",
      "Add the onion and cook until soft.",
      "Stir in the canned tomatoes, tomato puree, ½ tsp salt and ¼ tsp black pepper with a splash of water; simmer 15-18 minutes into a thick gravy (mullah).",
      "Meanwhile whisk the millet flour into boiling water with ¼ tsp salt, beating vigorously until it forms a smooth, stiff dough (asida).",
      "Mound the asida on a plate and serve the mullah gravy alongside."
    ],
    use: [["beef",400],["onion",2],["tomatoes",1],["tomatopuree",40],["milletflour",250],["salt",0.75],["blackpepper",0.25]] },

  { id: "srilankan-chicken-curry", name: "Sri Lankan Coconut Chicken Curry & Rice",
    format: "curry", protein: "chicken", carb: "rice",
    effort: "moderate", time: "45 min", calories: 560, tags: ["srilankan", "hearty"], mealPrep: true,
    steps: [
      "Sauté the onion, garlic and ginger with the cinnamon stick and 1 tsp mustard seeds until fragrant.",
      "Add the chicken, curry powder, 1 tsp fennel seeds and ¾ tsp salt and cook until sealed.",
      "Stir in the tomato and turmeric, cook 5 minutes, then add the coconut milk.",
      "Simmer 25-30 minutes until the chicken is tender and the sauce has thickened.",
      "Serve over rice."
    ],
    use: [["onion",2],["garlic",3],["ginger",15],["cinnamonstick",1],["chicken",500],["currypowder",2],["freshtomato",2],["freshturmeric",10],["coconutmilk",1],["rice",250],["mustardseeds",1],["fennelseeds",1],["salt",0.75]] },

  { id: "surinamese-pom", name: "Pom (Surinamese Baked Chicken & Root Vegetable Casserole)",
    format: "bake", protein: "chicken", carb: "root",
    effort: "moderate", time: "65 min", calories: 560, tags: ["surinamese", "hearty"], mealPrep: true,
    steps: [
      "Poach the chicken in water with the lime juice until cooked through, about 20 minutes; shred and reserve the stock.",
      "Grate the sweet potato coarsely; it fills in here for pomtajer root.",
      "Mix the grated sweet potato with the shredded chicken, tomato puree, nutmeg, ¾ tsp salt, ¼ tsp black pepper and a splash of the reserved stock.",
      "Spread into a baking dish and top with breadcrumbs.",
      "Bake at 190°C for 30-35 minutes until golden and set."
    ],
    use: [["chicken",500],["lime",2],["sweetpotato",700],["tomatopuree",40],["nutmeg",1],["breadcrumbs",40],["salt",0.75],["blackpepper",0.25]] },

  { id: "swedish-kottbullar", name: "Köttbullar (Swedish Meatballs with Gravy & Lingonberry)",
    format: "potato-plate", protein: "beef", carb: "potato",
    effort: "moderate", time: "40 min", calories: 620, tags: ["swedish", "hearty"], mealPrep: true,
    steps: [
      "Mix the beef and pork with the breadcrumbs soaked in milk, grated onion, egg, allspice, ½ tsp salt and ¼ tsp black pepper; shape into small meatballs.",
      "Fry the meatballs in butter until browned all over and cooked through; set aside.",
      "Stir a little flour into the pan drippings, then whisk in the cooking cream to make a gravy.",
      "Boil the potatoes and mash with butter, milk and ¼ tsp salt.",
      "Serve the meatballs with the gravy, mashed potatoes and a spoonful of lingonberry jam."
    ],
    use: [["beef",250],["pork",250],["breadcrumbs",40],["milk",60],["onion",1],["eggs",1],["allspice",1],["butter",30],["wheatflour",1],["cookingcream",150],["potatoes",600],["lingonberryjam",60],["salt",0.75],["blackpepper",0.25]] },

  { id: "swiss-rosti", name: "Rösti (Swiss Potato Cake with Bacon & Gruyère)",
    format: "potato-plate", protein: "pork", carb: "potato",
    effort: "moderate", time: "40 min", calories: 560, tags: ["swiss", "vegetarian", "hearty"], mealPrep: false,
    steps: [
      "Boil the potatoes in their skins until just tender but still firm, about 15 minutes; cool, then coarsely grate.",
      "Fry the bacon lardons until crisp, then set aside.",
      "Melt the butter in a large pan, press in the grated potato, mixed with ¾ tsp salt and ¼ tsp black pepper, in an even layer, and fry over medium heat for 8-10 minutes until golden underneath.",
      "Flip and fry the other side for another 8 minutes until crisp; scatter the gruyère and bacon over in the last few minutes to melt.",
      "Top with a fried egg to serve."
    ],
    use: [["potatoes",800],["baconlardons",100],["butter",30],["gruyere",100],["eggs",3],["salt",0.75],["blackpepper",0.25]] },

  { id: "syrian-chicken-shawarma", name: "Chicken Shawarma Platter (Syrian-Style)",
    group: "chicken-pita", format: "wrap", protein: "chicken", carb: "bread",
    effort: "moderate", time: "40 min (plus marinating)", calories: 560, tags: ["syrian", "hearty"], mealPrep: true,
    steps: [
      "Marinate the chicken in yogurt, lemon juice, crushed garlic, cumin, coriander, smoked paprika, ½ tsp ground turmeric, ¼ tsp ground cinnamon, ¼ tsp salt and ¼ tsp black pepper for at least 30 minutes, ideally longer.",
      "Roast or pan-sear the chicken until charred at the edges and cooked through.",
      "Slice thinly.",
      "Mix a tahini sauce from tahini, lemon juice and a splash of water.",
      "Serve the chicken in warm pita with cucumber, tomato and the tahini sauce."
    ],
    use: [["chicken",500],["plainyogurt",100],["lemon",2],["garlic",3],["groundcumin",1],["groundcoriander",1],["smokedpaprika",1],["oliveoil",1],["pita",4],["tahini",2],["cucumber",1],["freshtomato",2],["groundturmeric",0.5],["groundcinnamon",0.25],["salt",0.25],["blackpepper",0.25]] },

  { id: "taiwanese-lu-rou-fan", name: "Lu Rou Fan (Taiwanese Braised Pork Rice)",
    format: "rice-dish", protein: "pork", carb: "rice",
    effort: "moderate", time: "70 min", calories: 620, tags: ["taiwanese", "hearty"], mealPrep: true,
    steps: [
      "Brown the diced pork belly in a pan until the fat renders and it's golden on all sides.",
      "Add the dark soy sauce, rock candy sugar, five spice and star anise with enough water to just cover.",
      "Simmer gently, uncovered, for 45-50 minutes, stirring occasionally, until the sauce is glossy and thickened.",
      "Add the eggs for the final 15 minutes to warm through in the sauce.",
      "Spoon the braised pork and a halved egg over rice, topped with fried onions."
    ],
    use: [["pork",500],["darksoysauce",3],["rockcandysugar",30],["fivespice",1],["staranise",1],["eggs",3],["rice",300],["friedonions",30]] },

  { id: "tajik-qurutob", name: "Qurutob (Tajik Layered Flatbread & Yogurt Salad)",
    format: "salad", protein: "none", carb: "bread",
    effort: "quick", time: "20 min", calories: 460, tags: ["tajik", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Whisk the yogurt with ½ tsp salt and a splash of water until it becomes a thin, pourable sauce that takes the place of qurut.",
      "Tear the pita bread into bite-sized strips and layer in a large shallow dish.",
      "Pour the yogurt sauce evenly over the bread.",
      "Fry the onion in oil until golden and scatter over the top.",
      "Top with sliced tomato, cucumber and fresh herbs."
    ],
    use: [["plainyogurt",300],["pita",4],["onion",2],["oliveoil",2],["freshtomato",2],["cucumber",1],["freshcilantro",10],["salt",0.5]] },

  { id: "tanzanian-pilau", name: "Pilau (Tanzanian Spiced Rice with Beef)",
    group: "spiced-meat-pilaf", format: "rice-dish", protein: "beef", carb: "rice",
    effort: "moderate", time: "50 min", calories: 560, tags: ["tanzanian", "hearty"], mealPrep: true,
    steps: [
      "Brown the beef with the onion, garlic and ginger.",
      "Stir in the cinnamon, cloves, cardamom, cumin, coriander and ½ tsp black pepper and cook 1 minute until fragrant.",
      "Add the rice, 1 tsp salt and enough water to cook it through; bring to a boil.",
      "Cover and simmer 20-25 minutes until the rice is tender and has absorbed the spices.",
      "Fluff and serve."
    ],
    use: [["stewingbeef",400],["onion",2],["garlic",3],["ginger",15],["groundcinnamon",1],["cloves",1],["groundcardamom",1],["groundcumin",1],["groundcoriander",1],["rice",300],["salt",1],["blackpepper",0.5]] },

  { id: "togolese-fufu-okra", name: "Fufu with Okra & Fish Soup (Togo)",
    group: "okra-fish-stew", format: "porridge", protein: "fish", carb: "root",
    effort: "moderate", time: "50 min", calories: 500, tags: ["togolese"], mealPrep: true,
    steps: [
      "Boil the cassava until very soft, about 20 minutes, then mash and beat vigorously until smooth and stretchy (fufu).",
      "Meanwhile sauté the onion in the palm oil.",
      "Add the canned tomatoes, okra and dried anchovies, and simmer 15 minutes until the okra is tender and the soup has thickened.",
      "Add the cod and simmer a further 8-10 minutes until cooked through.",
      "Season with the chili and 1 tsp salt and serve the soup alongside the fufu."
    ],
    use: [["cassava",600],["onion",1],["palmoil",2],["tomatoes",1],["okra",250],["driedanchovies",15],["codfillet",300],["chilipepper",1],["salt",1]] },

  { id: "trinidadian-pelau", name: "Pelau (Trinidad One-Pot Rice, Chicken & Pigeon Peas)",
    group: "caribbean-rice-peas", format: "rice-dish", protein: "chicken", carb: "rice",
    effort: "moderate", time: "50 min", calories: 580, tags: ["trinidadian", "hearty"], mealPrep: true,
    steps: [
      "Melt the sugar in a hot, dry pot until it caramelizes to a dark brown, then add the chicken and toss quickly to coat and brown.",
      "Add the onion, garlic, ginger, chili and ½ tsp black pepper and cook 3-4 minutes.",
      "Stir in the pigeon peas, pumpkin and carrot, then add the rice, coconut milk and ¾ tsp salt with enough water to cook the rice.",
      "Bring to a boil, then cover and simmer 20-25 minutes until the rice is tender.",
      "Fluff with a fork, scatter with thyme, and serve."
    ],
    use: [["sugar",1],["chicken",500],["onion",1],["garlic",2],["ginger",10],["chilipepper",1],["pigeonpeas",1],["pumpkin",200],["carrot",150],["rice",300],["coconutmilk",1],["freshthyme",2],["salt",0.75],["blackpepper",0.5]] },

  { id: "tunisian-ojja", name: "Ojja Merguez (Tunisian Spiced Eggs with Sausage)",
    group: "eggs-in-tomato", format: "egg-dish", protein: "egg", carb: "bread",
    effort: "moderate", time: "40 min", calories: 520, tags: ["tunisian", "hearty"], mealPrep: false,
    steps: [
      "Sauté the onion and garlic in olive oil for 2 minutes.",
      "Add the pepper and canned tomatoes, then stir in the harissa, cumin, smoked paprika and 1 tsp caraway seeds.",
      "Cover and simmer 15 minutes.",
      "Add the sliced chorizo in place of merguez sausage, and cook a further 10 minutes.",
      "Crack the eggs directly into the sauce, cover, and cook 5-6 minutes until just set; serve with crusty bread."
    ],
    use: [["onion",1],["garlic",2],["oliveoil",2],["pepper",1],["tomatoes",1],["harissa",2],["groundcumin",1],["smokedpaprika",1],["chorizo",200],["eggs",4],["bread",4],["caraway",1]] },

  { id: "turkish-mercimek-pilav", name: "Mercimek Pilavı (Turkish Bulgur & Lentil Pilaf)",
    format: "rice-dish", protein: "lentils", carb: "grain",
    effort: "quick", time: "35 min", calories: 460, tags: ["turkish", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Simmer the red lentils in plenty of water for 10 minutes until just tender; drain.",
      "Sauté the onion in the olive oil and butter until deeply golden.",
      "Stir in the bulgur, tomato puree and ½ tsp chili flakes and cook 1 minute.",
      "Add the drained lentils, 1 tsp salt, ½ tsp black pepper and enough water to cook the bulgur through; cover and simmer 12-15 minutes.",
      "Fluff and rest 5 minutes before serving."
    ],
    use: [["redlentils",150],["onion",2],["oliveoil",2],["butter",15],["bulgur",200],["tomatopuree",30],["chiliflakes",0.5],["salt",1],["blackpepper",0.5]] },

  { id: "turkmen-shorpa", name: "Shorpa (Turkmen Lamb & Vegetable Soup)",
    format: "soup", protein: "lamb", carb: "potato",
    effort: "moderate", time: "70 min", calories: 520, tags: ["turkmen", "hearty"], mealPrep: true,
    steps: [
      "Brown the lamb on all sides in a large pot.",
      "Cover with water, add 2 bay leaves and simmer 30 minutes, skimming occasionally.",
      "Add the potatoes, carrot, onion and pepper and cook a further 25-30 minutes until everything is tender.",
      "Stir in the chickpeas and canned tomatoes for the final 10 minutes.",
      "Season with ¾ tsp salt and ½ tsp black pepper and serve hot with bread."
    ],
    use: [["lambleg",450],["potatoes",300],["carrot",200],["onion",2],["pepper",1],["chickpeas",1],["tomatoes",1],["bayleaves",2],["salt",0.75],["blackpepper",0.5]] },

  // ---- "National home dishes" batch 8 (Uganda-Zimbabwe) — final batch ----
  // USA skipped (hamburger duplicates the existing Classic Cheeseburger recipe).
  // Vanuatu, Vatican City skipped (too close to Pacific-island / existing Italian dishes).
  // Vietnam skipped (already extensively covered: pho, banh mi, bun cha).
  // Zambia, Zimbabwe skipped (maize-porridge-with-stew concept already well covered by several other African recipes).
  { id: "ugandan-matooke", name: "Matooke (Ugandan Steamed Mashed Plantain)",
    format: "stew", protein: "none", carb: "root",
    effort: "moderate", time: "45 min", calories: 460, tags: ["ugandan", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Peel the plantains, used here for Uganda's starchy matooke bananas, and cut into large chunks.",
      "Sauté the onion in oil until soft, then stir in the garlic and ginger for 1 minute.",
      "Add the chopped tomato and cook until it breaks down.",
      "Add the plantain chunks, 1 tsp salt and a splash of water; cover and steam gently for 30-35 minutes until very tender.",
      "Mash lightly with a fork, mixing in the sauce, and serve."
    ],
    use: [["plantain",4],["onion",1],["garlic",2],["ginger",10],["freshtomato",2],["salt",1]] },

  { id: "ukrainian-borscht", name: "Borscht (Ukrainian Beet & Cabbage Soup)",
    format: "soup", protein: "beef", carb: "potato",
    effort: "moderate", time: "55 min", calories: 480, tags: ["ukrainian"], mealPrep: true,
    steps: [
      "Brown the beef in a large pot, then add 2 bay leaves and water to cover and simmer 25 minutes.",
      "Add the diced potatoes and carrot and cook 10 minutes.",
      "Stir in the grated beetroot, shredded cabbage and canned tomatoes; simmer a further 15 minutes until the vegetables are tender.",
      "Season with ¾ tsp salt and ¼ tsp black pepper.",
      "Serve with a dollop of sour cream and a scattering of fresh dill."
    ],
    use: [["beef",400],["potatoes",300],["carrot",150],["beetroot",400],["pointedcabbage",300],["tomatoes",1],["sourcream",125],["freshdill",10],["bayleaves",2],["salt",0.75],["blackpepper",0.25]] },

  { id: "emirati-harees", name: "Harees (Emirati Wheat & Chicken Porridge)",
    format: "porridge", protein: "chicken", carb: "grain",
    effort: "moderate", time: "60 min", calories: 520, tags: ["emirati", "hearty"], mealPrep: true,
    steps: [
      "Simmer the chicken with the bulgur, used in place of whole wheat berries, the cinnamon stick and ¾ tsp salt in plenty of water for 40-45 minutes until the chicken is falling-apart tender and the bulgur is very soft.",
      "Remove any bones and shred the chicken back into the pot.",
      "Beat vigorously with a wooden spoon over low heat for 5-10 minutes until smooth and porridge-like, adding water as needed.",
      "Stir in a knob of butter.",
      "Serve warm, drizzled with a little extra melted butter."
    ],
    use: [["chicken",500],["bulgur",250],["cinnamonstick",1],["butter",30],["salt",0.75]] },

  { id: "british-sunday-roast", name: "Sunday Roast Beef with Yorkshire Pudding (British)",
    group: "sunday-roast", format: "grill", protein: "beef", carb: "potato",
    effort: "involved", time: "75 min", calories: 640, tags: ["british", "hearty"], mealPrep: false,
    steps: [
      "Season the beefsteaks with ½ tsp salt and ½ tsp black pepper and roast or pan-sear to your liking, then rest and slice.",
      "Whisk the flour, eggs, milk and ¼ tsp salt into a smooth batter; rest 20 minutes.",
      "Pour the batter into a very hot, oiled muffin tin and bake at 220°C for 18-20 minutes until puffed and golden (Yorkshire puddings).",
      "Roast the potatoes and carrots alongside, and boil the peas.",
      "Make a gravy from the pan drippings and beef stock; serve everything together."
    ],
    use: [["beefsteak",2],["wheatflour",8],["eggs",2],["milk",150],["potatoes",600],["carrot",200],["peas",150],["beefstockliquid",150],["salt",0.75],["blackpepper",0.5]] },

  { id: "uruguayan-asado", name: "Asado with Chimichurri (Uruguayan Grilled Beef)",
    group: "grilled-steak", format: "grill", protein: "beef", carb: "none",
    effort: "moderate", time: "35 min", calories: 560, tags: ["uruguayan", "hearty"], mealPrep: false,
    steps: [
      "Season the beefsteaks with ¾ tsp coarse salt and ½ tsp black pepper.",
      "Grill or pan-sear over high heat to your liking, then rest.",
      "Meanwhile finely chop the parsley and garlic and mix with the olive oil, rice vinegar, oregano, ½ tsp chili flakes and ¼ tsp salt for the chimichurri.",
      "Slice the beef.",
      "Serve topped with plenty of chimichurri."
    ],
    use: [["beefsteak",2],["freshparsley",15],["garlic",3],["oliveoil",3],["ricevinegar",1],["oregano",1],["salt",1],["blackpepper",0.5],["chiliflakes",0.5]] },

  { id: "uzbek-plov", name: "Plov (Uzbek Rice Pilaf with Lamb)",
    group: "spiced-meat-pilaf", format: "rice-dish", protein: "lamb", carb: "rice",
    effort: "moderate", time: "55 min", calories: 600, tags: ["uzbek", "hearty"], mealPrep: true,
    steps: [
      "Brown the lamb in oil, then add the onion and carrot and cook until softened.",
      "Stir in the garlic, ground cumin, 1 tsp cumin seeds, ¾ tsp salt and ½ tsp black pepper and cook 1 minute.",
      "Add the rice and enough water to cook it through; bring to a boil.",
      "Cover and simmer 20-25 minutes until the rice is tender, without stirring.",
      "Fold in the raisins and chickpeas just before serving."
    ],
    use: [["lambleg",450],["onion",2],["carrot",250],["garlic",4],["groundcumin",1],["rice",300],["raisins",40],["chickpeas",1],["cuminseeds",1],["salt",0.75],["blackpepper",0.5]] },

  { id: "venezuelan-pabellon-criollo", name: "Pabellón Criollo (Venezuelan Shredded Beef, Rice & Beans)",
    format: "rice-dish", protein: "beef", carb: "rice",
    effort: "moderate", time: "60 min", calories: 620, tags: ["venezuelan", "hearty"], mealPrep: true,
    steps: [
      "Simmer the beef with the onion, carrot and 2 bay leaves and the oregano in water to cover for 40-45 minutes until very tender; shred and reserve some broth.",
      "Sauté the shredded beef in a little oil with garlic, cumin, chopped tomato, ¾ tsp salt and ¼ tsp black pepper until well coated.",
      "Warm the black beans through.",
      "Fry the plantain slices until golden and caramelized.",
      "Serve the rice, beans, shredded beef and fried plantain together on one plate."
    ],
    use: [["beef",450],["onion",2],["carrot",150],["oregano",1],["garlic",2],["groundcumin",1],["freshtomato",2],["blackbeans",2],["plantain",2],["rice",250],["bayleaves",2],["salt",0.75],["blackpepper",0.25]] },

  { id: "yemeni-saltah", name: "Saltah (Yemeni Meat & Vegetable Stew with Fenugreek Froth)",
    format: "stew", protein: "lamb", carb: "potato",
    effort: "moderate", time: "50 min", calories: 520, tags: ["yemeni", "hearty"], mealPrep: true,
    steps: [
      "Brown the lamb mince with the onion and garlic.",
      "Add the canned tomatoes, potatoes and okra with enough water to cover; simmer 25-30 minutes until the potatoes are tender.",
      "Whisk the fenugreek seeds with a little warm water and let sit for 10 minutes, then whisk vigorously until frothy.",
      "Season the stew with the chili pepper, ½ tsp ground turmeric, ½ tsp black pepper and ½ tsp salt.",
      "Ladle into bowls, top with a spoonful of the fenugreek froth, and serve with pita bread."
    ],
    use: [["lambmince",400],["onion",2],["garlic",3],["tomatoes",1],["potatoes",300],["okra",200],["fenugreek",2],["chilipepper",1],["pita",4],["groundturmeric",0.5],["blackpepper",0.5],["salt",0.5]] },

  // ---------- Breakfast, lunch and snacks ----------
  // `meals` says which slots each one can fill (no `meals` = dinner only).
  // kind: "item" marks a simple item: assembled, not cooked, so its steps
  // are a line or two (or none, for fruit). Still 3 servings, like recipes.
  // Calories are per-serving estimates, same basis as the rest of the file.

  // Breakfast
  { id: "yogurt-banana-granola", name: "Yogurt with Banana & Granola", kind: "item", meals: ["breakfast"],
    group: "yogurt-bowl", format: "yogurt-bowl", protein: "dairy", carb: "grain",
    effort: "quick", time: "5 min", calories: 340, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Spoon the yogurt into bowls.",
      "Top with sliced banana and the granola."
    ],
    use: [["plainyogurt",450],["banana",2],["granola",120]] },

  { id: "quark-berries-honey", name: "Quark with Berries & Honey", kind: "item", meals: ["breakfast"],
    group: "yogurt-bowl", format: "yogurt-bowl", protein: "dairy", carb: "none",
    effort: "quick", time: "5 min", calories: 140, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Thaw the berries for a few minutes (or overnight in the fridge).",
      "Spoon the quark into bowls, top with the berries and drizzle with honey."
    ],
    use: [["quark",450],["frozenberries",200],["honey",30]] },

  { id: "oatmeal-apple-cinnamon", name: "Oatmeal with Apple & Cinnamon", meals: ["breakfast"],
    group: "oats", format: "oats", protein: "dairy", carb: "grain",
    effort: "quick", time: "10 min", calories: 335, tags: ["vegetarian", "cheap"], mealPrep: false, noSalt: true,
    steps: [
      "Bring the milk to a gentle simmer in a saucepan.",
      "Stir in the oats and cook for 4-5 minutes, stirring, until thick and creamy.",
      "Meanwhile, core and dice the apples.",
      "Serve the oatmeal topped with the apple and a sprinkle of cinnamon."
    ],
    use: [["oats",150],["milk",750],["apple",2],["groundcinnamon",1]] },

  { id: "overnight-oats", name: "Overnight Oats with Berries", meals: ["breakfast"],
    group: "oats", format: "oats", protein: "dairy", carb: "grain",
    effort: "quick", time: "5 min (plus chilling)", calories: 320, tags: ["vegetarian", "cheap"], mealPrep: true, noSalt: true,
    steps: [
      "Mix the oats, milk and yogurt in a bowl or three jars.",
      "Stir in the honey, top with the frozen berries, cover and refrigerate overnight.",
      "Stir and eat cold in the morning; it keeps for up to 3 days."
    ],
    use: [["oats",150],["milk",300],["plainyogurt",250],["frozenberries",150],["honey",20]] },

  { id: "peanut-butter-banana-toast", name: "Peanut Butter & Banana Toast", kind: "item", meals: ["breakfast"],
    format: "toast", protein: "nuts", carb: "bread",
    effort: "quick", time: "5 min", calories: 325, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Toast the bread.",
      "Spread with peanut butter and top with sliced banana."
    ],
    use: [["bread",6],["peanutbutter",3],["banana",2]] },

  { id: "toast-jam", name: "Toast with Butter & Jam", kind: "item", meals: ["breakfast"],
    group: "sweet-bread", format: "toast", protein: "none", carb: "bread",
    effort: "quick", time: "5 min", calories: 260, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Toast the bread, then spread with butter and jam."
    ],
    use: [["bread",6],["butter",20],["jam",60]] },

  { id: "hagelslag-sandwich", name: "Bread with Hagelslag", kind: "item", meals: ["breakfast"],
    group: "sweet-bread", format: "toast", protein: "none", carb: "bread",
    effort: "quick", time: "2 min", calories: 305, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Butter the bread and press it into a generous layer of chocolate sprinkles."
    ],
    use: [["bread",6],["butter",20],["hagelslag",60]] },

  { id: "cheese-sandwich", name: "Cheese Sandwiches", kind: "item", meals: ["breakfast", "lunch"],
    group: "cheese-sandwich", format: "sandwich", protein: "cheese", carb: "bread",
    effort: "quick", time: "5 min", calories: 350, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Butter the bread and top each slice with a slice of cheese."
    ],
    use: [["bread",6],["butter",20],["cheeseslices",6]] },

  { id: "scrambled-eggs-toast", name: "Scrambled Eggs on Toast", meals: ["breakfast"],
    group: "eggs-on-bread", format: "egg-dish", protein: "egg", carb: "bread",
    effort: "quick", time: "10 min", calories: 355, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Whisk the eggs with the milk and ¼ tsp salt and ¼ tsp black pepper.",
      "Melt the butter in a pan over low heat, add the eggs and stir gently until just set, 3-4 minutes.",
      "Meanwhile, toast the bread.",
      "Serve the eggs on the toast."
    ],
    use: [["eggs",6],["milk",60],["butter",15],["bread",6],["salt",0.25],["blackpepper",0.25]] },

  { id: "cheese-pepper-omelette", name: "Cheese & Pepper Omelette", meals: ["breakfast", "lunch"],
    format: "egg-dish", protein: "egg", carb: "none",
    effort: "quick", time: "15 min", calories: 270, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Dice the bell pepper and soften it in half the butter for 3-4 minutes; set aside.",
      "Whisk the eggs with ½ tsp salt and ¼ tsp black pepper.",
      "Melt the rest of the butter, pour in the eggs and cook over medium-low heat until almost set.",
      "Scatter over the pepper and cheese, fold the omelette and cook 1 more minute.",
      "Cut into three portions and serve."
    ],
    use: [["eggs",6],["cheese",60],["pepper",1],["butter",15],["salt",0.5],["blackpepper",0.25]] },

  { id: "avocado-toast-egg", name: "Avocado Toast with Fried Egg", meals: ["breakfast"],
    group: "eggs-on-bread", format: "toast", protein: "egg", carb: "bread",
    effort: "quick", time: "10 min", calories: 395, tags: ["vegetarian"], mealPrep: false,
    steps: [
      "Toast the bread.",
      "Mash the avocados with the lime juice, ¼ tsp salt and ¼ tsp black pepper.",
      "Fry the eggs to your liking.",
      "Spread the avocado on the toast, top with the eggs and a pinch of chili flakes."
    ],
    use: [["bread",6],["avocado",2],["lime",1],["eggs",3],["chiliflakes",1],["salt",0.25],["blackpepper",0.25]] },

  { id: "banana-oat-pancakes", name: "Banana Oat Pancakes", meals: ["breakfast"],
    group: "pancakes", format: "pancakes", protein: "egg", carb: "grain",
    effort: "quick", time: "20 min", calories: 410, tags: ["vegetarian", "cheap"], mealPrep: false, noSalt: true,
    steps: [
      "Mash the bananas in a bowl, then whisk in the eggs.",
      "Stir in the oats and let the batter stand for 5 minutes.",
      "Melt a little butter in a frying pan over medium heat and cook small pancakes, 2-3 minutes per side.",
      "Serve drizzled with honey."
    ],
    use: [["banana",3],["eggs",4],["oats",120],["butter",15],["honey",20]] },

  { id: "banana-berry-smoothie", name: "Banana Berry Smoothie", kind: "item", meals: ["breakfast", "snack"],
    format: "smoothie", protein: "dairy", carb: "none",
    effort: "quick", time: "5 min", calories: 210, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Blend the bananas, frozen berries, yogurt and milk until smooth."
    ],
    use: [["banana",2],["frozenberries",250],["plainyogurt",300],["milk",300]] },

  // Lunch
  { id: "ham-cheese-sandwich", name: "Ham & Cheese Sandwiches", kind: "item", meals: ["lunch"],
    group: "cheese-sandwich", format: "sandwich", protein: "pork", carb: "bread",
    effort: "quick", time: "5 min", calories: 345, tags: ["dutch", "cheap"], mealPrep: false,
    steps: [
      "Butter the bread and fill with the ham and cheese."
    ],
    use: [["bread",6],["butter",20],["ham",100],["cheeseslices",4]] },

  { id: "tosti", name: "Tosti (Toasted Ham & Cheese Sandwich)", meals: ["lunch"],
    group: "toasted-ham-cheese", format: "sandwich", protein: "pork", carb: "bread",
    effort: "quick", time: "10 min", calories: 390, tags: ["dutch", "cheap"], mealPrep: false,
    steps: [
      "Make three sandwiches with the ham and cheese, buttering the outsides.",
      "Toast in a dry frying pan over medium heat, pressing down, 3-4 minutes per side until golden and the cheese has melted.",
      "Cut diagonally and serve hot."
    ],
    use: [["bread",6],["ham",100],["cheeseslices",6],["butter",20]] },

  { id: "uitsmijter", name: "Uitsmijter (Fried Eggs on Bread with Ham & Cheese)", meals: ["lunch"],
    group: "eggs-on-bread", format: "egg-dish", protein: "egg", carb: "bread",
    effort: "quick", time: "10 min", calories: 455, tags: ["dutch", "cheap"], mealPrep: false,
    steps: [
      "Lightly butter the bread and lay it on plates; top with the ham and cheese.",
      "Fry the eggs in the rest of the butter until the whites are set.",
      "Slide the eggs onto the bread, season with ¼ tsp black pepper and serve."
    ],
    use: [["bread",6],["ham",100],["cheeseslices",3],["eggs",6],["butter",15],["blackpepper",0.25]] },

  { id: "hummus-veggie-wrap", name: "Hummus & Crunchy Veg Wraps", kind: "item", meals: ["lunch"],
    format: "wrap", protein: "chickpeas", carb: "tortilla",
    effort: "quick", time: "10 min", calories: 330, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Slice the cucumber and bell pepper into thin sticks.",
      "Spread each wrap with hummus, add the vegetables and lettuce, and roll up tightly."
    ],
    use: [["tortillas",3],["hummus",150],["cucumber",1],["pepper",1],["iceberglettuce",60]] },

  { id: "tuna-mayo-sandwich", name: "Tuna Mayo Sandwiches", meals: ["lunch"],
    group: "mayo-sandwich", format: "sandwich", protein: "fish", carb: "bread",
    effort: "quick", time: "10 min", calories: 345, tags: ["cheap"], mealPrep: false,
    steps: [
      "Drain the tuna and mix it with the mayonnaise and finely sliced spring onion; season with ¼ tsp black pepper.",
      "Spread onto half the bread, top with cucumber slices and close the sandwiches."
    ],
    use: [["tuna",195],["mayonnaise",3],["springonion",2],["cucumber",1],["bread",6],["blackpepper",0.25]] },

  { id: "egg-salad-sandwich", name: "Egg Salad Sandwiches", meals: ["lunch"],
    group: "mayo-sandwich", format: "sandwich", protein: "egg", carb: "bread",
    effort: "quick", time: "15 min", calories: 385, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Hard-boil the eggs for 9 minutes, cool in cold water and peel.",
      "Chop the eggs and mix with the mayonnaise, the sliced spring onion, ¼ tsp salt and ¼ tsp black pepper.",
      "Fill the bread with the egg salad."
    ],
    use: [["eggs",5],["mayonnaise",3],["springonion",2],["bread",6],["salt",0.25],["blackpepper",0.25]] },

  { id: "pesto-pasta-salad", name: "Pesto Pasta Salad with Mozzarella", meals: ["lunch"],
    group: "pesto-pasta", format: "salad", protein: "cheese", carb: "pasta",
    effort: "quick", time: "20 min", calories: 570, tags: ["italian", "vegetarian"], mealPrep: true,
    steps: [
      "Cook the pasta in water with ½ tsp salt until al dente, drain and rinse under cold water.",
      "Halve the cherry tomatoes and tear the mozzarella into pieces.",
      "Toss the pasta with the pesto, tomatoes, mozzarella and rucola.",
      "Keeps in the fridge for 2 days; add the rucola just before eating if prepping ahead."
    ],
    use: [["pasta",250],["pesto",90],["cherrytomatoes",250],["mozzarella",125],["rucola",50],["salt",0.5]] },

  { id: "couscous-feta-salad", name: "Couscous Salad with Feta & Cucumber", meals: ["lunch"],
    format: "salad", protein: "cheese", carb: "couscous",
    effort: "quick", time: "15 min", calories: 475, tags: ["mediterranean", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Pour 250 ml boiling water over the couscous, cover and leave for 5 minutes, then fluff with a fork.",
      "Dice the cucumber and bell pepper and crumble the feta.",
      "Mix everything with the olive oil, the lemon juice and chopped parsley; season with ¼ tsp salt and ¼ tsp black pepper."
    ],
    use: [["couscous",200],["cucumber",1],["pepper",1],["feta",150],["oliveoil",2],["lemon",1],["freshparsley",15],["salt",0.25],["blackpepper",0.25]] },

  { id: "chicken-caesar-wrap", name: "Chicken Caesar Wraps", meals: ["lunch"],
    group: "chicken-wrap", format: "wrap", protein: "chicken", carb: "tortilla",
    effort: "quick", time: "20 min", calories: 485, tags: ["american"], mealPrep: false,
    steps: [
      "Season the chicken with ¼ tsp salt and ¼ tsp black pepper and pan-fry for 6-7 minutes per side until cooked through; slice.",
      "Mix the mayonnaise with the lemon juice and half the parmesan.",
      "Fill the wraps with lettuce, chicken, the dressing and the rest of the parmesan, and roll up."
    ],
    use: [["chicken",300],["tortillas",3],["iceberglettuce",100],["parmesan",30],["mayonnaise",3],["lemon",1],["salt",0.25],["blackpepper",0.25]] },

  { id: "pumpkin-soup", name: "Pumpkin Soup with Bread", meals: ["lunch"],
    format: "soup", protein: "none", carb: "bread",
    effort: "quick", time: "30 min", calories: 320, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Soften the chopped onion in the olive oil for 5 minutes.",
      "Add the pumpkin, the stock cube and about 700 ml water; simmer for 15 minutes until soft.",
      "Blend until smooth, stir in the cooking cream and season with ¼ tsp black pepper and ¼ tsp nutmeg.",
      "Serve with the bread."
    ],
    use: [["onion",1],["oliveoil",1],["pumpkin",900],["veganstockcube",1],["cookingcream",100],["bread",6],["blackpepper",0.25],["nutmeg",0.25]] },

  { id: "three-bean-salad", name: "Three-Bean Salad", meals: ["lunch"],
    format: "salad", protein: "beans", carb: "none",
    effort: "quick", time: "15 min", calories: 365, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Drain and rinse the white beans, kidney beans and chickpeas.",
      "Dice the bell pepper and very finely chop the onion.",
      "Mix everything with the olive oil, the lemon juice and chopped parsley; season with ¾ tsp salt and ¼ tsp black pepper. Better after an hour in the fridge."
    ],
    use: [["whitebeans",1],["kidneybeans",1],["chickpeas",1],["pepper",1],["onion",1],["oliveoil",2],["lemon",1],["freshparsley",15],["salt",0.75],["blackpepper",0.25]] },

  // Snacks
  { id: "apple-snack", name: "Apple", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "1 min", calories: 80, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [],
    use: [["apple",3]] },

  { id: "banana-snack", name: "Banana", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "1 min", calories: 105, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [],
    use: [["banana",3]] },

  { id: "yogurt-honey", name: "Yogurt with Honey", kind: "item", meals: ["snack"],
    group: "sweet-dairy", format: "yogurt-bowl", protein: "dairy", carb: "none",
    effort: "quick", time: "2 min", calories: 120, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Spoon the yogurt into bowls and drizzle with honey."
    ],
    use: [["plainyogurt",450],["honey",30]] },

  { id: "handful-of-nuts", name: "Handful of Nuts", kind: "item", meals: ["snack"],
    group: "nuts", format: "nuts", protein: "nuts", carb: "none",
    effort: "quick", time: "1 min", calories: 175, tags: ["vegetarian"], mealPrep: false,
    steps: [],
    use: [["peanuts",45],["cashews",45]] },

  { id: "rice-cakes-peanut-butter", name: "Rice Cakes with Peanut Butter", kind: "item", meals: ["snack"],
    format: "toast", protein: "nuts", carb: "grain",
    effort: "quick", time: "2 min", calories: 150, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Spread the rice cakes with peanut butter."
    ],
    use: [["ricecakes",6],["peanutbutter",3]] },

  { id: "carrots-hummus", name: "Carrot Sticks with Hummus", kind: "item", meals: ["snack"],
    group: "veg-dip", format: "veg-dip", protein: "chickpeas", carb: "none",
    effort: "quick", time: "5 min", calories: 180, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Peel the carrots, cut into sticks and serve with the hummus."
    ],
    use: [["carrot",300],["hummus",150]] },

  { id: "cucumber-cottage-cheese", name: "Cucumber with Cottage Cheese", kind: "item", meals: ["snack"],
    group: "veg-dip", format: "veg-dip", protein: "dairy", carb: "none",
    effort: "quick", time: "5 min", calories: 85, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Slice the cucumber and serve with the cottage cheese and a twist of black pepper."
    ],
    use: [["cucumber",1],["cottagecheese",250]] },

  { id: "ontbijtkoek-butter", name: "Ontbijtkoek with Butter", kind: "item", meals: ["snack"],
    format: "cake", protein: "none", carb: "grain",
    effort: "quick", time: "1 min", calories: 125, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Spread a thin layer of butter on each slice of ontbijtkoek."
    ],
    use: [["ontbijtkoek",3],["butter",15]] },

  // ---------- More breakfasts, lunches and snacks (Phase 7) ----------

  // Breakfast
  { id: "muesli-milk-banana", name: "Muesli with Milk & Banana", kind: "item", meals: ["breakfast"],
    group: "muesli", format: "cereal", protein: "dairy", carb: "grain",
    effort: "quick", time: "3 min", calories: 330, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Pour the muesli into bowls, add cold milk and top with sliced banana."
    ],
    use: [["muesli",180],["milk",600],["banana",2]] },

  { id: "muesli-yogurt-berries", name: "Muesli with Yogurt & Berries", kind: "item", meals: ["breakfast"],
    group: "muesli", format: "cereal", protein: "dairy", carb: "grain",
    effort: "quick", time: "5 min", calories: 310, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Thaw the berries for a few minutes.",
      "Spoon the yogurt into bowls and top with the muesli and berries."
    ],
    use: [["muesli",150],["plainyogurt",450],["frozenberries",150]] },

  { id: "bircher-muesli", name: "Bircher Muesli with Apple", meals: ["breakfast"],
    group: "muesli", format: "cereal", protein: "dairy", carb: "grain",
    effort: "quick", time: "5 min (plus chilling)", calories: 320, tags: ["swiss", "vegetarian", "cheap"], mealPrep: true, noSalt: true,
    steps: [
      "Mix the muesli with the milk and yogurt.",
      "Coarsely grate the apple (skin on) and stir it in with the honey.",
      "Cover and refrigerate overnight; it keeps for 2 days."
    ],
    use: [["muesli",150],["milk",300],["plainyogurt",200],["apple",1],["honey",20]] },

  { id: "egg-cheese-breakfast-wrap", name: "Egg & Cheese Breakfast Wraps", meals: ["breakfast", "lunch"],
    group: "breakfast-wrap", format: "wrap", protein: "egg", carb: "tortilla",
    effort: "quick", time: "10 min", calories: 380, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Dice the bell pepper and soften it in the butter for 3 minutes.",
      "Whisk the eggs with ¼ tsp salt and ¼ tsp black pepper, add to the pan and stir gently until just set.",
      "Warm the wraps, fill with the eggs and grated cheese, and roll up."
    ],
    use: [["tortillas",3],["eggs",5],["cheese",60],["pepper",1],["butter",10],["salt",0.25],["blackpepper",0.25]] },

  { id: "breakfast-burrito-beans", name: "Breakfast Burritos with Black Beans", meals: ["breakfast", "lunch"],
    group: "breakfast-wrap", format: "wrap", protein: "egg", carb: "tortilla",
    effort: "quick", time: "15 min", calories: 430, tags: ["mexican", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Drain the black beans and warm them in a pan with 1 tsp ground cumin, lightly mashing some.",
      "Scramble the eggs in the same pan once the beans are pushed aside.",
      "Fill the warmed wraps with beans, eggs, salsa and cheese, and roll up."
    ],
    use: [["tortillas",3],["eggs",4],["blackbeans",1],["salsa",90],["cheese",45],["groundcumin",0.33]] },

  { id: "cottage-cheese-tomato-toast", name: "Cottage Cheese & Tomato Toast", kind: "item", meals: ["breakfast"],
    format: "toast", protein: "dairy", carb: "bread",
    effort: "quick", time: "5 min", calories: 240, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Toast the bread, spread with cottage cheese and top with sliced tomato, salt and pepper."
    ],
    use: [["bread",6],["cottagecheese",250],["freshtomato",2]] },

  { id: "fried-egg-sandwich", name: "Fried Egg Sandwiches", meals: ["breakfast", "lunch"],
    group: "eggs-on-bread", format: "sandwich", protein: "egg", carb: "bread",
    effort: "quick", time: "10 min", calories: 320, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Fry the eggs in the butter to your liking; season with ¼ tsp salt and ¼ tsp black pepper.",
      "Toast the bread and sandwich each egg between two slices."
    ],
    use: [["bread",6],["eggs",3],["butter",15],["salt",0.25],["blackpepper",0.25]] },

  { id: "wentelteefjes", name: "Wentelteefjes (Dutch French Toast)", meals: ["breakfast"],
    format: "french-toast", protein: "egg", carb: "bread",
    effort: "quick", time: "15 min", calories: 380, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Whisk the eggs with the milk and cinnamon in a deep plate.",
      "Soak each slice of bread briefly on both sides.",
      "Fry in the butter over medium heat, 2-3 minutes per side, until golden.",
      "Serve drizzled with honey."
    ],
    use: [["bread",6],["eggs",3],["milk",150],["groundcinnamon",1],["butter",20],["honey",30]] },

  { id: "pannenkoeken", name: "Pannenkoeken (Dutch Pancakes) with Jam", meals: ["breakfast", "lunch", "dinner"],
    group: "pancakes", format: "pancakes", protein: "egg", carb: "grain",
    effort: "moderate", time: "30 min", calories: 520, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Whisk the flour with ¼ tsp salt and half the milk into a smooth, thick batter, then whisk in the eggs and the rest of the milk.",
      "Let the batter rest for 10 minutes.",
      "Melt a little butter in a large frying pan and pour in a thin layer of batter, tilting to cover the pan.",
      "Cook until the top is dry, flip and cook 1 more minute. Repeat with the rest.",
      "Serve with jam."
    ],
    use: [["wheatflour",17],["eggs",2],["milk",500],["butter",30],["jam",90],["salt",0.25]] },

  { id: "oatmeal-peanut-butter-banana", name: "Oatmeal with Peanut Butter & Banana", meals: ["breakfast"],
    group: "oats", format: "oats", protein: "nuts", carb: "grain",
    effort: "quick", time: "10 min", calories: 420, tags: ["vegetarian", "cheap"], mealPrep: false, noSalt: true,
    steps: [
      "Bring the milk to a simmer, stir in the oats and cook for 4-5 minutes until creamy.",
      "Serve topped with sliced banana and a spoonful of peanut butter."
    ],
    use: [["oats",150],["milk",750],["peanutbutter",3],["banana",2]] },

  { id: "fruit-salad-yogurt", name: "Fruit Salad with Yogurt", kind: "item", meals: ["breakfast", "snack"],
    format: "fruit-bowl", protein: "dairy", carb: "none",
    effort: "quick", time: "10 min", calories: 190, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Peel and cut the oranges and kiwis; dice the apple and slice the banana.",
      "Mix the fruit and serve with the yogurt."
    ],
    use: [["apple",1],["banana",1],["oranges",2],["kiwis",2],["plainyogurt",300]] },

  { id: "crispbread-cheese-cucumber", name: "Crispbread with Cheese & Cucumber", kind: "item", meals: ["breakfast", "lunch"],
    format: "toast", protein: "cheese", carb: "bread",
    effort: "quick", time: "5 min", calories: 260, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Top the crispbread with the cheese and cucumber slices."
    ],
    use: [["crispbread",9],["cheeseslices",4],["cucumber",1]] },

  { id: "hummus-egg-toast", name: "Hummus & Egg Toast", meals: ["breakfast", "lunch"],
    group: "eggs-on-bread", format: "toast", protein: "egg", carb: "bread",
    effort: "quick", time: "15 min", calories: 360, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Boil the eggs for 8 minutes, cool in cold water, peel and slice.",
      "Toast the bread, spread with hummus and top with the egg and a pinch of chili flakes."
    ],
    use: [["bread",6],["hummus",120],["eggs",3],["chiliflakes",1]] },

  // Lunch
  { id: "chicken-avocado-wrap", name: "Chicken & Avocado Wraps", meals: ["lunch"],
    group: "chicken-wrap", format: "wrap", protein: "chicken", carb: "tortilla",
    effort: "quick", time: "20 min", calories: 470, tags: [], mealPrep: false,
    steps: [
      "Season the chicken with ¼ tsp salt and 1 tsp paprika and pan-fry for 6-7 minutes per side until cooked through; slice.",
      "Mash the avocado with the lime juice, ¼ tsp salt and ¼ tsp black pepper.",
      "Spread the wraps with avocado and sour cream, add lettuce and chicken, and roll up."
    ],
    use: [["chicken",300],["tortillas",3],["avocado",1],["lime",1],["sourcream",60],["iceberglettuce",60],["salt",0.5],["paprika",1],["blackpepper",0.25]] },

  { id: "lentil-feta-salad", name: "Lentil Salad with Feta & Tomatoes", meals: ["lunch"],
    format: "salad", protein: "lentils", carb: "none",
    effort: "quick", time: "25 min", calories: 420, tags: ["mediterranean", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Simmer the lentils in plenty of water for 10-12 minutes until just tender (red lentils turn soft quickly), then drain and cool.",
      "Halve the cherry tomatoes, dice the cucumber and crumble the feta.",
      "Toss everything with the olive oil, the lemon juice and chopped parsley; season with ¼ tsp salt and ¼ tsp black pepper."
    ],
    use: [["redlentils",200],["cucumber",1],["cherrytomatoes",250],["feta",100],["lemon",1],["oliveoil",2],["freshparsley",15],["salt",0.25],["blackpepper",0.25]] },

  { id: "quick-tomato-soup", name: "Quick Creamy Tomato Soup with Bread", meals: ["lunch"],
    group: "tomato-soup", format: "soup", protein: "none", carb: "bread",
    effort: "quick", time: "25 min", calories: 330, tags: ["vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Soften the chopped onion and garlic in the olive oil for 5 minutes.",
      "Add the canned tomatoes, the stock cube and 400 ml water; simmer for 10 minutes.",
      "Blend until smooth, stir in the cooking cream and season with ¼ tsp black pepper.",
      "Serve with the bread."
    ],
    use: [["onion",1],["garlic",2],["oliveoil",1],["tomatoes",2],["veganstockcube",1],["cookingcream",100],["bread",6],["blackpepper",0.25]] },

  { id: "snert", name: "Snert (Dutch Split Pea Soup)", meals: ["lunch", "dinner"],
    format: "soup", protein: "pork", carb: "potato",
    effort: "moderate", time: "1 hr 45 min", calories: 600, tags: ["dutch", "hearty", "cheap"], mealPrep: true,
    steps: [
      "Rinse the split peas and bring them to the boil in 1.5 litres of water with the stock cubes; skim off the foam.",
      "Simmer for 45 minutes, stirring now and then.",
      "Add the diced potatoes, carrot, celery, onion and leek and simmer for another 45 minutes until thick, adding a splash of water if needed.",
      "Warm the smoked sausage in the soup for the last 15 minutes, then slice it and stir it back in.",
      "Season with ½ tsp black pepper. Snert is even better the next day."
    ],
    use: [["splitpeas",400],["veganstockcube",2],["potatoes",300],["carrot",200],["celery",100],["onion",1],["leek",1],["rookworst",1],["blackpepper",0.5]] },

  { id: "tuna-pasta-salad", name: "Tuna Pasta Salad with Sweetcorn", meals: ["lunch"],
    format: "salad", protein: "fish", carb: "pasta",
    effort: "quick", time: "20 min", calories: 540, tags: ["cheap"], mealPrep: true,
    steps: [
      "Cook the pasta in water with ¼ tsp salt until al dente, drain and rinse under cold water.",
      "Drain the tuna and sweetcorn and dice the cucumber; slice the spring onion.",
      "Mix everything with the mayonnaise and season with ¼ tsp salt and ¼ tsp black pepper."
    ],
    use: [["pasta",250],["tuna",195],["sweetcorn",1],["mayonnaise",3],["cucumber",1],["springonion",2],["salt",0.5],["blackpepper",0.25]] },

  { id: "caprese-baguette", name: "Caprese Baguette with Pesto", kind: "item", meals: ["lunch"],
    format: "sandwich", protein: "cheese", carb: "bread",
    effort: "quick", time: "15 min", calories: 450, tags: ["italian", "vegetarian"], mealPrep: false,
    steps: [
      "Bake the baguette as the pack says and let it cool slightly.",
      "Slice it open, spread with pesto and fill with sliced tomato, mozzarella and basil."
    ],
    use: [["parbakedbaguette",1],["mozzarella",125],["freshtomato",2],["pesto",45],["freshbasil",10]] },

  { id: "minestrone", name: "Minestrone", meals: ["lunch", "dinner"],
    format: "soup", protein: "beans", carb: "pasta",
    effort: "quick", time: "35 min", calories: 360, tags: ["italian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Soften the chopped onion and garlic in the olive oil for 5 minutes.",
      "Add the diced vegetables, canned tomatoes, 1 tsp dried Italian herbs, stock cube and 1 litre of water; simmer for 15 minutes.",
      "Add the drained white beans and the vermicelli and cook 5 more minutes.",
      "Season with ¼ tsp black pepper and serve with grated parmesan."
    ],
    use: [["onion",1],["garlic",2],["oliveoil",1],["pastaveg",300],["tomatoes",1],["veganstockcube",1],["whitebeans",1],["vermicelli",75],["parmesan",30],["italianherbs",0.33],["blackpepper",0.25]] },

  { id: "loaded-sweet-potato", name: "Loaded Sweet Potatoes with Black Beans", meals: ["lunch", "dinner"],
    format: "potato-plate", protein: "beans", carb: "root",
    effort: "moderate", time: "50 min", calories: 520, tags: ["mexican", "vegetarian"], mealPrep: false,
    steps: [
      "Prick the sweet potatoes and bake at 200°C for 40-45 minutes until soft.",
      "Warm the drained black beans with the salsa and 1 tsp ground cumin.",
      "Split the potatoes and fill with the beans, cheese, sour cream and sliced spring onion."
    ],
    use: [["sweetpotato",750],["blackbeans",1],["salsa",90],["cheese",60],["sourcream",125],["springonion",2],["groundcumin",0.33]] },

  { id: "peanut-noodle-salad", name: "Peanut Noodle Salad", meals: ["lunch"],
    format: "salad", protein: "nuts", carb: "noodles",
    effort: "quick", time: "20 min", calories: 480, tags: ["asian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Soak or cook the rice noodles as the pack says; rinse under cold water.",
      "Whisk the peanut butter with the soy sauce, lime juice and a splash of warm water into a dressing.",
      "Cut the cucumber and carrot into thin strips and slice the spring onion.",
      "Toss everything with the dressing and top with chopped peanuts."
    ],
    use: [["ricenoodles",200],["peanutbutter",3],["soy",30],["lime",1],["cucumber",1],["carrot",200],["springonion",2],["peanuts",30]] },

  { id: "pita-feta-veg", name: "Pita with Hummus, Feta & Crunchy Veg", kind: "item", meals: ["lunch"],
    format: "wrap", protein: "cheese", carb: "bread",
    effort: "quick", time: "10 min", calories: 430, tags: ["mediterranean", "vegetarian"], mealPrep: false,
    steps: [
      "Warm the pitas, spread with hummus and fill with crumbled feta, cucumber and halved cherry tomatoes."
    ],
    use: [["pita",4],["hummus",150],["feta",100],["cucumber",1],["cherrytomatoes",250]] },

  // Snacks
  { id: "orange-snack", name: "Orange", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "2 min", calories: 60, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [],
    use: [["oranges",3]] },

  { id: "pear-snack", name: "Pear", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "1 min", calories: 95, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [],
    use: [["pears",3]] },

  { id: "kiwi-snack", name: "Kiwi", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "2 min", calories: 45, tags: ["vegetarian"], mealPrep: false,
    steps: [],
    use: [["kiwis",3]] },

  { id: "mandarins-snack", name: "Mandarins", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "2 min", calories: 65, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [],
    use: [["mandarins",6]] },

  { id: "grapes-snack", name: "Grapes", kind: "item", meals: ["snack"],
    group: "fresh-fruit", format: "fruit", protein: "none", carb: "none",
    effort: "quick", time: "1 min", calories: 75, tags: ["vegetarian"], mealPrep: false,
    steps: [],
    use: [["grapes",300]] },

  { id: "apple-peanut-butter", name: "Apple with Peanut Butter", kind: "item", meals: ["snack"],
    format: "fruit", protein: "nuts", carb: "none",
    effort: "quick", time: "3 min", calories: 170, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Slice the apples and serve with the peanut butter for dipping."
    ],
    use: [["apple",3],["peanutbutter",3]] },

  { id: "dark-chocolate", name: "A Few Squares of Dark Chocolate", kind: "item", meals: ["snack"],
    format: "sweets", protein: "none", carb: "none",
    effort: "quick", time: "1 min", calories: 105, tags: ["vegetarian"], mealPrep: false,
    steps: [],
    use: [["darkchocolate",60]] },

  { id: "homemade-popcorn", name: "Homemade Popcorn", meals: ["snack"],
    format: "popcorn", protein: "none", carb: "grain",
    effort: "quick", time: "10 min", calories: 120, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Heat the oil in a large pan with a lid over medium-high heat with 2 kernels; when they pop, add the rest.",
      "Cover and shake the pan now and then until the popping slows to a few seconds apart.",
      "Tip into a bowl and season with ½ tsp salt."
    ],
    use: [["popcorn",75],["sunfloweroil",15],["salt",0.5]] },

  { id: "crispbread-cottage-cheese", name: "Crispbread with Cottage Cheese", kind: "item", meals: ["snack"],
    format: "toast", protein: "dairy", carb: "bread",
    effort: "quick", time: "2 min", calories: 110, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Spread the cottage cheese on the crispbread and season with black pepper."
    ],
    use: [["crispbread",6],["cottagecheese",150]] },

  { id: "trail-mix", name: "Raisin & Nut Trail Mix", kind: "item", meals: ["snack"],
    group: "nuts", format: "nuts", protein: "nuts", carb: "none",
    effort: "quick", time: "2 min", calories: 230, tags: ["vegetarian"], mealPrep: true,
    steps: [
      "Mix the raisins, walnuts and peanuts and divide into three portions."
    ],
    use: [["raisins",60],["walnuts",45],["peanuts",45]] },

  { id: "tomato-mozzarella-bites", name: "Cherry Tomatoes with Mozzarella", kind: "item", meals: ["snack"],
    format: "veg-snack", protein: "cheese", carb: "none",
    effort: "quick", time: "5 min", calories: 110, tags: ["italian", "vegetarian"], mealPrep: false,
    steps: [
      "Halve the tomatoes, tear the mozzarella into small pieces and toss with torn basil and a pinch of salt."
    ],
    use: [["cherrytomatoes",250],["mozzarella",125],["freshbasil",5]] },

  { id: "hard-boiled-eggs", name: "Hard-Boiled Eggs", meals: ["snack"],
    format: "egg-dish", protein: "egg", carb: "none",
    effort: "quick", time: "12 min", calories: 80, tags: ["vegetarian", "cheap"], mealPrep: true, noSalt: true,
    steps: [
      "Boil the eggs for 9 minutes, cool them in cold water and peel. They keep in the fridge for 3 days."
    ],
    use: [["eggs",3]] },

  { id: "quark-jam", name: "Quark with Jam", kind: "item", meals: ["snack"],
    group: "sweet-dairy", format: "yogurt-bowl", protein: "dairy", carb: "none",
    effort: "quick", time: "2 min", calories: 110, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Spoon the quark into bowls and swirl in the jam."
    ],
    use: [["quark",300],["jam",45]] },

  { id: "pepper-hummus", name: "Bell Pepper Strips with Hummus", kind: "item", meals: ["snack"],
    group: "veg-dip", format: "veg-dip", protein: "chickpeas", carb: "none",
    effort: "quick", time: "5 min", calories: 150, tags: ["vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Cut the peppers into strips and serve with the hummus."
    ],
    use: [["pepper",2],["hummus",150]] },

  { id: "salted-edamame", name: "Salted Edamame", meals: ["snack"],
    format: "veg-snack", protein: "beans", carb: "none",
    effort: "quick", time: "6 min", calories: 120, tags: ["asian", "vegetarian"], mealPrep: false,
    steps: [
      "Boil the edamame for 4 minutes, drain and sprinkle with ½ tsp coarse salt."
    ],
    use: [["edamame",300],["salt",0.5]] },

  // ---------- Breakfasts, lunches and snacks from every country (Phase 8) ----------
  // Batch 1: Benelux and Western Europe.

  // Netherlands
  { id: "broodje-kroket", name: "Broodje Kroket (Croquette Roll)", meals: ["lunch"],
    format: "sandwich", protein: "beef", carb: "bread",
    effort: "quick", time: "25 min", calories: 430, tags: ["dutch"], mealPrep: false,
    steps: [
      "Bake the croquettes in the oven or air fryer as the pack says, usually about 20 minutes.",
      "Bake the rolls for the last 8 minutes.",
      "Halve the rolls, add a croquette, press it flat a little and serve with mustard."
    ],
    use: [["kroketten",3],["bakerolls",3],["mustard",2]] },

  { id: "poffertjes", name: "Poffertjes (Mini Dutch Pancakes)", meals: ["breakfast", "snack"],
    group: "pancakes", format: "pancakes", protein: "egg", carb: "grain",
    effort: "moderate", time: "1 hr (incl. rising)", calories: 380, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Warm the milk until lukewarm and stir in the yeast.",
      "Whisk the flour with ¼ tsp salt, the egg and the milk into a smooth, thick batter. Cover and leave to rise for 45 minutes.",
      "Heat a poffertjes pan (or a frying pan) over medium heat and brush with butter.",
      "Spoon in small rounds of batter, about 3 cm across; turn them with a fork once the bottom is golden and the top starts to set, and cook 1 minute more.",
      "Serve warm with a knob of butter and a dusting of sugar."
    ],
    use: [["wheatflour",13],["yeast",1],["milk",300],["eggs",1],["butter",40],["sugar",3],["salt",0.25]] },

  { id: "huzarensalade", name: "Huzarensalade (Dutch Potato Salad with Ham & Egg)", meals: ["lunch", "dinner"],
    format: "salad", protein: "pork", carb: "potato",
    effort: "moderate", time: "40 min", calories: 480, tags: ["dutch", "cheap"], mealPrep: true,
    steps: [
      "Boil the potatoes in their skins until just tender, about 20 minutes; boil the eggs for 9 minutes. Cool both.",
      "Peel and dice the potatoes. Dice the ham, gherkins, apple and beetroot; chop the onion finely.",
      "Mix everything with the mayonnaise and season with ¼ tsp black pepper.",
      "Serve on lettuce, topped with the sliced eggs. It keeps for 2 days in the fridge."
    ],
    use: [["potatoes",500],["eggs",3],["ham",150],["augurken",100],["apple",1],["beetroot",100],["onion",0.5],["mayonnaise",5],["iceberglettuce",60],["blackpepper",0.25]] },

  { id: "krentenbol-kaas", name: "Krentenbol with Cheese", kind: "item", meals: ["breakfast", "snack"],
    format: "sandwich", protein: "cheese", carb: "bread",
    effort: "quick", time: "2 min", calories: 290, tags: ["dutch", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Halve the currant buns, butter them and add a slice of cheese."
    ],
    use: [["krentenbollen",3],["cheeseslices",3],["butter",10]] },

  { id: "broodje-gezond", name: "Broodje Gezond (Dutch Filled Roll)", meals: ["lunch"],
    group: "filled-rolls", format: "sandwich", protein: "cheese", carb: "bread",
    effort: "quick", time: "15 min", calories: 420, tags: ["dutch"], mealPrep: false,
    steps: [
      "Bake the rolls as the pack says; boil the eggs for 9 minutes, cool and slice.",
      "Halve and butter the rolls, then fill with lettuce, cheese, ham, sliced tomato, cucumber and egg."
    ],
    use: [["bakerolls",3],["butter",10],["cheeseslices",3],["ham",75],["eggs",2],["freshtomato",1],["cucumber",0.5],["iceberglettuce",45]] },

  // Belgium
  { id: "pistolets-speculoos", name: "Pistolets with Speculoos Spread", kind: "item", meals: ["breakfast"],
    format: "sandwich", protein: "none", carb: "bread",
    effort: "quick", time: "10 min", calories: 330, tags: ["belgian", "vegetarian"], mealPrep: false,
    steps: [
      "Bake the rolls as the pack says, halve them and spread with butter and speculoos spread."
    ],
    use: [["bakerolls",3],["butter",15],["speculoospasta",60]] },

  { id: "tomate-crevettes", name: "Tomate-Crevettes (Belgian Shrimp-Stuffed Tomatoes)", meals: ["lunch"],
    format: "stuffed", protein: "seafood", carb: "bread",
    effort: "quick", time: "20 min", calories: 380, tags: ["belgian"], mealPrep: false,
    steps: [
      "Thaw the prawns, pat them dry and chop them roughly (Belgians use small grey North Sea shrimp).",
      "Mix with the mayonnaise, a squeeze of lemon, chopped parsley and ¼ tsp black pepper.",
      "Cut the tops off the tomatoes, scoop out the seeds and fill them with the shrimp mixture.",
      "Serve on lettuce with bread."
    ],
    use: [["freshtomato",6],["prawns",200],["mayonnaise",4],["lemon",0.5],["freshparsley",5],["iceberglettuce",60],["bread",6],["blackpepper",0.25]] },

  // Luxembourg
  { id: "gromperekichelcher", name: "Gromperekichelcher (Luxembourg Potato Fritters)", meals: ["lunch", "snack"],
    group: "potato-pancakes", format: "potato-plate", protein: "egg", carb: "potato",
    effort: "moderate", time: "35 min", calories: 450, tags: ["luxembourgish", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Peel and coarsely grate the potatoes and onion; squeeze out as much liquid as you can in a clean tea towel.",
      "Mix with the eggs, flour, chopped parsley, ¾ tsp salt and ¼ tsp black pepper.",
      "Heat a thin layer of oil in a frying pan; fry flat spoonfuls of the mixture for 3-4 minutes per side until crisp and golden.",
      "Meanwhile, cook the peeled, chopped apples with the sugar and a splash of water into a quick apple sauce. Serve the fritters with it."
    ],
    use: [["potatoes",750],["onion",1],["eggs",2],["wheatflour",3],["freshparsley",10],["sunfloweroil",60],["apple",2],["sugar",1],["salt",0.75],["blackpepper",0.25]] },

  { id: "bouneschlupp", name: "Bouneschlupp (Luxembourg Green Bean Soup)", meals: ["lunch", "dinner"],
    format: "soup", protein: "pork", carb: "potato",
    effort: "moderate", time: "45 min", calories: 420, tags: ["luxembourgish", "hearty", "cheap"], mealPrep: true,
    steps: [
      "Fry the bacon lardons in the butter until golden; add the chopped onion and soften for 5 minutes.",
      "Stir in the flour, then add 1.2 litres of water, the stock cube and the diced potatoes; simmer for 10 minutes.",
      "Add the green beans and simmer for 15 minutes more, until everything is tender.",
      "Stir in the cream and season with ½ tsp black pepper."
    ],
    use: [["baconlardons",125],["butter",15],["onion",1],["wheatflour",1],["beefstockcube",1],["potatoes",400],["greenbeans",450],["cookingcream",100],["blackpepper",0.5]] },

  // France
  { id: "tartines-beurre-confiture", name: "Tartines with Butter & Jam", kind: "item", meals: ["breakfast"],
    format: "toast", protein: "dairy", carb: "bread",
    effort: "quick", time: "15 min", calories: 400, tags: ["french", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Bake the baguette as the pack says, split it lengthwise and cut into pieces.",
      "Spread with butter and jam, and serve with a bowl of warm milk (or café au lait) for dipping."
    ],
    use: [["parbakedbaguette",1],["butter",30],["jam",60],["milk",600]] },

  { id: "jambon-beurre", name: "Jambon-Beurre (Parisian Ham & Butter Baguette)", kind: "item", meals: ["lunch"],
    group: "filled-rolls", format: "sandwich", protein: "pork", carb: "bread",
    effort: "quick", time: "15 min", calories: 450, tags: ["french"], mealPrep: false,
    steps: [
      "Bake the baguettes as the pack says and let them cool a little.",
      "Split them, spread generously with butter, fill with ham and a few sliced gherkins, and cut into portions."
    ],
    use: [["parbakedbaguette",1.5],["butter",40],["ham",150],["augurken",30]] },

  { id: "salade-nicoise", name: "Salade Niçoise", meals: ["lunch"],
    format: "salad", protein: "fish", carb: "potato",
    effort: "moderate", time: "30 min", calories: 430, tags: ["french", "mediterranean"], mealPrep: false,
    steps: [
      "Boil the potatoes until tender, about 15 minutes, adding the green beans for the last 4 minutes. Boil the eggs for 9 minutes. Cool everything.",
      "Whisk the olive oil with the mustard, the lemon juice, ¼ tsp salt and ¼ tsp black pepper.",
      "Arrange the lettuce, sliced potatoes, beans, halved tomatoes, olives, flaked tuna and quartered eggs on plates and drizzle with the dressing."
    ],
    use: [["potatoes",300],["greenbeans",200],["eggs",3],["oliveoil",3],["mustard",1],["lemon",0.5],["iceberglettuce",100],["cherrytomatoes",250],["olives",60],["tuna",195],["salt",0.25],["blackpepper",0.25]] },

  { id: "crepes-sucre", name: "Crêpes au Sucre", meals: ["breakfast", "snack"],
    group: "pancakes", format: "pancakes", protein: "egg", carb: "grain",
    effort: "moderate", time: "30 min", calories: 300, tags: ["french", "vegetarian", "cheap"], mealPrep: false, noSalt: true,
    steps: [
      "Whisk the flour with the eggs and half the milk until smooth, then whisk in the rest of the milk and 15 g melted butter. Rest for 10 minutes.",
      "Heat a non-stick pan, rub with a little butter and pour in a thin layer of batter, tilting to cover the pan.",
      "Cook about 1 minute per side.",
      "Serve sprinkled with sugar and a squeeze of lemon."
    ],
    use: [["wheatflour",8],["eggs",2],["milk",250],["butter",25],["sugar",3],["lemon",0.5]] },

  // Germany
  { id: "brotchen-kase-schinken", name: "Brötchen with Cheese & Ham", kind: "item", meals: ["breakfast"],
    group: "filled-rolls", format: "sandwich", protein: "cheese", carb: "bread",
    effort: "quick", time: "10 min", calories: 380, tags: ["german"], mealPrep: false,
    steps: [
      "Bake the rolls as the pack says, halve and butter them, and top with cheese, ham and cucumber slices."
    ],
    use: [["bakerolls",3],["butter",20],["cheeseslices",3],["ham",75],["cucumber",0.5]] },

  { id: "bauernfruhstuck", name: "Bauernfrühstück (German Farmer's Breakfast)", meals: ["breakfast", "lunch"],
    group: "potato-egg", format: "egg-dish", protein: "egg", carb: "potato",
    effort: "moderate", time: "35 min", calories: 520, tags: ["german", "hearty", "cheap"], mealPrep: false,
    steps: [
      "Boil the potatoes in their skins until just tender (or use leftover boiled potatoes); peel and slice.",
      "Fry the bacon lardons in the butter, add the sliced onion and cook until soft.",
      "Add the potatoes and fry until golden and crisp, turning now and then.",
      "Beat the eggs with ½ tsp salt and ¼ tsp black pepper, pour over the potatoes and cook gently until just set.",
      "Scatter with sliced spring onion and serve."
    ],
    use: [["potatoes",600],["baconlardons",125],["butter",15],["onion",1],["eggs",5],["springonion",2],["salt",0.5],["blackpepper",0.25]] },

  { id: "kartoffelsalat-frikadellen", name: "Frikadellen with German Potato Salad", meals: ["lunch", "dinner"],
    format: "potato-plate", protein: "beef", carb: "potato",
    effort: "moderate", time: "50 min", calories: 650, tags: ["german", "hearty"], mealPrep: true,
    steps: [
      "Boil the potatoes in their skins until tender, about 20 minutes; peel and slice while warm.",
      "Dissolve the stock cube in 150 ml hot water; pour over the potatoes with half the oil, a splash of the gherkin liquid, the diced gherkins and half the onion, finely chopped. Season with ¼ tsp black pepper and leave to soak in.",
      "Soak the bread in water and squeeze it out. Mix with the mince, the egg, the rest of the onion, the mustard, 1 tsp paprika and ½ tsp black pepper; shape into 6 flat patties.",
      "Fry the frikadellen in the rest of the oil for 5-6 minutes per side until cooked through. Serve with the potato salad."
    ],
    use: [["potatoes",750],["beefstockcube",1],["sunfloweroil",30],["augurken",60],["onion",2],["bread",2],["beef",500],["eggs",1],["mustard",1],["blackpepper",0.75],["paprika",1]] },

  // Austria
  { id: "kaiserschmarrn", name: "Kaiserschmarrn (Austrian Torn Pancake)", meals: ["breakfast", "lunch", "snack"],
    group: "pancakes", format: "pancakes", protein: "egg", carb: "grain",
    effort: "moderate", time: "30 min", calories: 480, tags: ["austrian", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Separate the eggs. Whisk the yolks with the flour, milk and ¼ tsp salt into a smooth batter; stir in the raisins.",
      "Beat the whites with the sugar until stiff and fold them into the batter.",
      "Melt half the butter in a large frying pan, pour in the batter and cook over medium-low heat for 5 minutes until the bottom is golden.",
      "Turn it in pieces, add the rest of the butter and tear the pancake into bite-sized pieces with two forks; fry 2-3 minutes more until golden.",
      "Serve with the jam (plum compote is traditional)."
    ],
    use: [["eggs",4],["wheatflour",10],["milk",300],["raisins",40],["sugar",2],["butter",30],["jam",90],["salt",0.25]] },

  { id: "frittatensuppe", name: "Frittatensuppe (Austrian Pancake Strip Soup)", meals: ["lunch"],
    format: "soup", protein: "egg", carb: "grain",
    effort: "quick", time: "30 min", calories: 280, tags: ["austrian", "cheap"], mealPrep: false,
    steps: [
      "Whisk the flour with the eggs, milk and a pinch of salt into a thin batter.",
      "Fry 3-4 thin pancakes in a little butter, then roll them up and cut into thin strips.",
      "Bring 1.2 litres of water to the boil with the stock cubes.",
      "Divide the pancake strips over bowls, pour over the hot broth and scatter with sliced spring onion."
    ],
    use: [["wheatflour",5],["eggs",2],["milk",200],["butter",10],["beefstockcube",2],["springonion",2]] },

  { id: "liptauer-bread", name: "Liptauer (Paprika Cheese Spread) on Bread", meals: ["breakfast", "snack"],
    format: "toast", protein: "dairy", carb: "bread",
    effort: "quick", time: "10 min", calories: 300, tags: ["austrian", "vegetarian", "cheap"], mealPrep: true,
    steps: [
      "Beat the soft butter until creamy, then stir in the quark.",
      "Mix in the paprika, mustard, very finely chopped onion and chopped capers; season with ¼ tsp black pepper and ½ tsp caraway seeds.",
      "Spread on the bread. The spread keeps for 3 days in the fridge."
    ],
    use: [["butter",40],["quark",250],["smokedpaprika",2],["mustard",1],["onion",0.5],["capers",15],["bread",6],["blackpepper",0.25],["caraway",0.5]] },

  // Switzerland
  { id: "alplermagronen", name: "Älplermagronen (Swiss Alpine Macaroni)", meals: ["lunch", "dinner"],
    format: "pasta", protein: "cheese", carb: "pasta",
    effort: "moderate", time: "35 min", calories: 720, tags: ["swiss", "vegetarian", "hearty"], mealPrep: false,
    steps: [
      "Peel the apples, chop them and cook with the sugar and a splash of water into apple sauce; let it cool.",
      "Cook the diced potatoes in water with ½ tsp salt for 5 minutes, then add the pasta and cook until both are done. Drain.",
      "Meanwhile, slice the onions into rings and fry them slowly in the butter until golden and sweet.",
      "Stir the cream and grated cheese through the hot pasta and potatoes until melted, season with ¼ tsp black pepper and ¼ tsp nutmeg and top with the onions.",
      "Serve with the apple sauce on the side."
    ],
    use: [["apple",3],["sugar",1],["potatoes",300],["pasta",200],["onion",2],["butter",20],["cookingcream",150],["gruyere",120],["salt",0.5],["blackpepper",0.25],["nutmeg",0.25]] },

  // Liechtenstein
  { id: "ribel", name: "Ribel (Liechtenstein Cornmeal Crumble with Apple Compote)", meals: ["breakfast"],
    format: "porridge", protein: "dairy", carb: "maize",
    effort: "moderate", time: "40 min", calories: 470, tags: ["liechtensteiner", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Bring the milk to the boil with 250 ml water and ¼ tsp salt, stir in the cornmeal and simmer for 5 minutes, stirring. Cover and leave to swell for 20 minutes.",
      "Meanwhile, cook the peeled, chopped apples with 2 tbsp sugar and a splash of water into a compote.",
      "Melt the butter in a large frying pan, add the cornmeal and fry for 10 minutes, breaking it up and turning it until it's crumbly and golden.",
      "Sprinkle with the rest of the sugar and serve with the compote (and coffee, as in Liechtenstein)."
    ],
    use: [["milk",500],["cornmeal",200],["apple",3],["sugar",3],["butter",30],["salt",0.25]] },

  // Monaco
  { id: "socca", name: "Socca (Chickpea Pancake from Monaco & Nice)", meals: ["lunch", "snack"],
    format: "flatbread", protein: "chickpeas", carb: "none",
    effort: "quick", time: "15 min (plus 30 min resting)", calories: 250, tags: ["monegasque", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Whisk the chickpea flour with 350 ml water, 2 tbsp olive oil and ½ tsp salt into a thin batter; rest for 30 minutes.",
      "Heat the oven grill to its highest setting with a large ovenproof frying pan or baking tin underneath.",
      "Add the rest of the oil to the hot pan, pour in a thin layer of batter and grill for 4-6 minutes until blistered and crisp at the edges.",
      "Cut into pieces and serve hot with ½ tsp black pepper."
    ],
    use: [["chickpeaflour",150],["oliveoil",4],["salt",0.5],["blackpepper",0.5]] },

  { id: "barbagiuan", name: "Barbagiuan (Monaco Chard & Ricotta Pastries)", meals: ["lunch", "snack"],
    format: "pie", protein: "cheese", carb: "pastry",
    effort: "moderate", time: "45 min", calories: 420, tags: ["monegasque", "vegetarian"], mealPrep: true,
    steps: [
      "Soften the chopped onion in the olive oil, add the spinach (Swiss chard is traditional) and cook until wilted; squeeze out the liquid and chop.",
      "Mix with the ricotta, parmesan, half the beaten egg, ¼ tsp salt and ¼ tsp black pepper.",
      "Thaw the pastry sheets, cut each into 4 squares, put a spoonful of filling on each and fold into triangles, pressing the edges closed.",
      "Brush with the rest of the egg and bake at 200°C for 20 minutes until golden (in Monaco they're often fried)."
    ],
    use: [["onion",1],["oliveoil",1],["spinach",300],["ricotta",250],["parmesan",30],["eggs",1],["puffpastry",4],["salt",0.25],["blackpepper",0.25]] },

  // United Kingdom
  { id: "full-english-breakfast", name: "Full English Breakfast", meals: ["breakfast", "lunch"],
    format: "fried", protein: "pork", carb: "bread",
    effort: "moderate", time: "25 min", calories: 680, tags: ["british", "hearty"], mealPrep: false,
    steps: [
      "Fry the bacon in a large pan until crisp; keep warm.",
      "Fry the halved tomatoes and the sliced mushrooms in the bacon fat with a little oil.",
      "Warm the baked beans in a small pan.",
      "Fry the eggs, toast the bread and butter it, and serve everything together."
    ],
    use: [["bacon",150],["freshtomato",2],["chestnutmushrooms",200],["sunfloweroil",15],["bakedbeans",1],["eggs",3],["bread",6],["butter",15]] },

  { id: "beans-on-toast", name: "Beans on Toast with Cheddar", meals: ["breakfast", "lunch", "snack"],
    format: "toast", protein: "beans", carb: "bread",
    effort: "quick", time: "10 min", calories: 380, tags: ["british", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Warm the baked beans in a pan.",
      "Toast and butter the bread, spoon over the beans and top with grated cheddar and ¼ tsp black pepper."
    ],
    use: [["bakedbeans",2],["bread",6],["butter",15],["cheddar",60],["blackpepper",0.25]] },

  { id: "ploughmans-lunch", name: "Ploughman's Lunch", kind: "item", meals: ["lunch"],
    format: "platter", protein: "cheese", carb: "bread",
    effort: "quick", time: "15 min", calories: 520, tags: ["british", "vegetarian"], mealPrep: false,
    steps: [
      "Bake the baguette as the pack says.",
      "Serve on a board with butter, thick slices of cheddar, gherkins, apple wedges and tomato."
    ],
    use: [["parbakedbaguette",1],["butter",20],["cheddar",150],["augurken",90],["apple",2],["freshtomato",2]] },

  { id: "scottish-porridge", name: "Scottish Porridge", meals: ["breakfast"],
    group: "oats", format: "oats", protein: "dairy", carb: "grain",
    effort: "quick", time: "10 min", calories: 280, tags: ["british", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Bring the oats, milk, 300 ml water and ½ tsp salt to the boil, stirring.",
      "Simmer for 5 minutes, stirring often, until thick and creamy.",
      "Serve with a drizzle of honey (Scots often take it with just salt)."
    ],
    use: [["oats",150],["milk",500],["honey",30],["salt",0.5]] },

  { id: "welsh-rarebit", name: "Welsh Rarebit", meals: ["lunch", "snack"],
    format: "toast", protein: "cheese", carb: "bread",
    effort: "quick", time: "20 min", calories: 470, tags: ["british"], mealPrep: false,
    steps: [
      "Melt the butter in a small pan, stir in the flour and cook for 1 minute.",
      "Whisk in the beer, then the grated cheddar, mustard, Worcestershire sauce and ¼ tsp cayenne pepper, and stir over low heat until smooth and thick.",
      "Toast the bread on one side under the grill, spread the cheese sauce on the other side and grill until bubbling and browned."
    ],
    use: [["butter",15],["wheatflour",1],["darkbeer",60],["cheddar",180],["mustard",1],["worcestershiresauce",1],["bread",6],["cayenne",0.25]] },

  // Ireland
  { id: "boxty", name: "Boxty (Irish Potato Pancakes)", meals: ["breakfast", "lunch"],
    group: "potato-pancakes", format: "potato-plate", protein: "egg", carb: "potato",
    effort: "moderate", time: "40 min", calories: 420, tags: ["irish", "vegetarian", "cheap"], mealPrep: false,
    steps: [
      "Boil half the potatoes until tender and mash them.",
      "Peel and finely grate the other half; squeeze out the liquid in a clean tea towel.",
      "Mix the mashed and grated potato with the flour, egg, milk, ¾ tsp salt and ¼ tsp black pepper into a thick batter.",
      "Fry spoonfuls in the butter for 4-5 minutes per side until golden. Serve hot, on their own or with a fry-up."
    ],
    use: [["potatoes",600],["wheatflour",8],["eggs",1],["milk",200],["butter",30],["salt",0.75],["blackpepper",0.25]] },

  { id: "smoked-salmon-brown-bread", name: "Smoked Salmon on Brown Bread", kind: "item", meals: ["lunch"],
    format: "sandwich", protein: "fish", carb: "bread",
    effort: "quick", time: "5 min", calories: 330, tags: ["irish"], mealPrep: false,
    steps: [
      "Butter the bread (Irish brown soda bread if you can get it), top with smoked salmon and a few capers, and serve with lemon wedges and black pepper."
    ],
    use: [["bread",6],["butter",20],["smokedsalmon",150],["capers",10],["lemon",0.5]] },
];
