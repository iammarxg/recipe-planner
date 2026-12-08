// Corrections for TheMealDB cuisine labels (strArea).
// Some API recipes have the wrong country or no country at all.
// Key = idMeal, value = correct cuisine. Checked by our team, December 2026.
const CUISINE_FIXES = {
  '52963': "Tunisian", // Shakshuka
  '52964': "British", // Smoked Haddock Kedgeree
  '53215': "Tunisian", // Shakshouka
  '53216': "Palestinian", // Knafeh
  '53217': "Lebanese", // Shawarma chuck roast wrap
  '53218': "Lebanese", // Chicken Shawarma with homemade garlic herb yoghurt sauce
  '53219': "Tunisian", // Shakshuka Feta Cheese
  '53221': "Lebanese", // Mamoul (Eid biscuits)
  '53222': "Tunisian", // Vegetarian Shakshuka
  '53225': "Yemeni", // Yemeni Lahsa (Elite Shakshuka)
  '53226': "Lebanese", // Shawarma bread
  '53266': "Egyptian", // Falafel
  '53269': "Lebanese", // Hummus
  '53290': "Turkish", // Cheese Borek
  '53358': "Yemeni", // Chicken Mandi
  '53359': "Yemeni", // Beef Mandi
  '53391': "Dutch", // Traditional Dutch rice tart (rijstevlaai)
  '53392': "Dutch", // Arnhemse meisjes
  '53393': "Dutch", // Dutch doughnuts
  '53394': "Dutch", // Zeeuwse bolussen
  '53395': "Dutch", // Slagroomtaart
  '53396': "Afghan", // Baghlaw-e-Khanagi
  '53397': "Afghan", // Haft Mewa Recipe
  '53398': "Afghan", // Kadu Borani
  '53399': "Afghan", // Firni
  '53400': "Djiboutian", // Mastawa Lamb and Rice
  '53401': "Afghan", // Bolani with Potato Filling
  '53402': "Afghan", // Mantu Afghan Dumpling
  '53403': "Afghan", // Muraba-E-Kadu (Pumpkin Jam)
  '53404': "Albanian", // Tavë Kosi Baked Lamb and Yogurt
  '53405': "Albanian", // Tavë me Presh ska Mish Meatless Leek Bake
  '53406': "Albanian", // Arra të Mbushura me Fik Walnut Stuffed Figs (with Fig Syrup)
  '53407': "Albanian", // Lakror me Kungull Summer Squash Pie
  '53408': "Albanian", // Kulaç Soda Bread
  '53409': "Albanian", // Shendetlie Honey and Nut Cake
  '53410': "Albanian", // Presh me Oriz Leek and Rice Bake
  '53411': "Albanian", // Dolma Japrak Stuffed Vine Leaves
  '53412': "Albanian", // Lakra me Mish Cabbage and Meat Stew
  '53413': "Kosovar", // Flija Layered Pancake / Crepe
  '53414': "Bulgarian", // Kurabie Butter Cookies
  '53415': "Spanish", // Torrijas
  '53416': "Andorran", // Trinxat (Potato, Cabbage and Bacon Hash)
  '53417': "Andorran", // Pa Amb Tomaquet (Bread with Tomato)
  '53418': "Cambodian", // Cambodian Stir-fried Morning Glory with Pork, Fermented Soybeans, and Garlic
  '53419': "Cambodian", // Crispy fried fish with ginger and fermented soybeans (trey chien chuon)
  '53420': "Cambodian", // Cambodian Waffles (Num Poum)
  '53421': "Cambodian", // BEEF LOK LAK (Lok Lak Sach Ko)
  '53422': "Cambodian", // Num E (Sticky Rice Balls in Sugar Syrup and Coconut Cream)
  '53423': "Laotian", // Meang Nem
  '53424': "Laotian", // Laos Plantain Coconut Bake (Flourless Muffin)
  '53425': "Laotian", // Authentic Laos Tapioca Pudding with Bananas
  '53426': "Laotian", // Lao Som Pak Pickled Cabbage
  '53427': "Laotian", // Lao Naem Khao
  '53428': "Cape Verdian", // Camaro Grelhado Com Molho Cru (Grilled Prawns with Green Onion Sauce)
  '53430': "Antiguan, Barbudan", // Antiguan Breakfast (Chop Up and ‘Saltfish’)
  '53432': "Antiguan, Barbudan", // Slow-cooked, Wadadli-spiced Cubano pork belly
  '53434': "Albanian", // Koulenje
  '53435': "Albanian", // Stuffed Grape Leaves
  '53436': "Albanian", // Jajek
  '53437': "Armenian", // Leg of Lamb Armenian-Style
  '53438': "Aruban", // Bolita di Keshi
  '53439': "Colombian", // Arepa
  '53440': "Aruban", // Balchi di Pisca
  '53441': "Aruban", // Banana den Forno
  '53443': "Surinamer", // Satee
  '53444': "Austrian", // Tirolean Dumplings
  '53445': "Austrian", // Kaspressknödel - Cheese Dumplings
  '53446': "Austrian", // Clear Soup with Semolina Dumplings
  '53447': "Austrian", // Tafelspitz
  '53448': "Turkmen", // Tendir Choreyi (Tandoori Bread)
  '53449': "Azerbaijani", // Kelem dolmasi
  '53450': "American", // Grits
  '53451': "Bangladeshi", // Bangladeshi fish curry with daikon
  '53452': "Bangladeshi", // Handesh – Bangladeshi rice flour and date molasses cakes
  '53453': "Bangladeshi", // Bengali Chicken Curry with Potatoes
  '53456': "Barbadian", // Bajan Salt Bread Recipe
  '53457': "Barbadian", // Barbados Pepperpot
  '53460': "Barbadian", // Bajan Sweet Bread
  '53461': "Barbadian", // Macaroni Pie
  '53463': "Belgian", // Belgian Meatballs in Liège Syrup Sauce
  '53464': "Belgian", // Flemish Hutsepot
  '53466': "Belgian", // Belgian Waterzooi Chicken
  '53467': "Belgian", // Liegeoise Salad
  '53468': "Belgian", // Belgian Stoemp
  '53470': "Motswana", // Seswaa
  '53471': "Motswana", // Phaphatha Flatbreads
  '53472': "Motswana", // Madombi: Dumplings from Botswana
  '53473': "Motswana", // Curried Spinach from Botswana
  '53474': "Motswana", // Magwinya: Doughnut Bites from Botswana
  '53475': "Brazilian", // Brazilian chocolate truffles - brigadeiro
  '53476': "Brazilian", // Brazilian cheese bread (pão de queijo)
  '53477': "Brazilian", // Coconut quindim
  '53481': "Brazilian", // Bahia-style Moqueca prawn stew
  '53482': "Brazilian", // Black bean & meat stew - feijoada
  '53483': "Brazilian", // Acaraje black-eyed pea fritters with shrimp filling
  '53485': "Brazilian", // Brazilian carrot cake
  '53488': "Bulgarian", // Cabbage with Ground Beef
  '53489': "Bulgarian", // Potato Moussaka Recipe
  '53491': "Bulgarian", // Shopska Salad
  '53492': "Bulgarian", // Bulgarian Green Salad
  '53493': "Bulgarian", // Bulgarian Honey Cookies
  '53494': "Bulgarian", // Keto Banitsa
  '53495': "Cambodian", // Amok Trey – Cambodian Fish Curry
  '53496': "Cambodian", // Bai Sach Chrouk – Grilled Pork with Rice
  '53497': "Cambodian", // Nom Banh Chok – Cambodian Noodle Soup
  '53498': "Cambodian", // Samlar Kari – Khmer Red Curry
  '53499': "Cambodian", // Prahok Ktis – Pork and Coconut Dip
  '53500': "Cambodian", // Num Ansom – Sticky Rice Cake
  '53501': "Cambodian", // Num Pang – Cambodian Baguette Sandwich
  '53502': "Cambodian", // Khmer Banh Xeo – Cambodian Savory Pancake
  '53503': "Cambodian", // Samlar Machu Kreung – Cambodian Sour Stew
  '53505': "Bahamian", // Conch Fritters
  '53507': "Caymanian", // Cayman Style Potato Salad
  '53510': "Caymanian", // Cayman-Style Lobster
  '53512': "Bahamian", // Conch Stew
  '53513': "Chilean", // Chilean-Style Sopaipillas
  '53514': "Chilean", // Chilean Empanada
  '53515': "Chilean", // Manjar (Dulce de Leche)
  '53516': "Chilean", // Chilean Dobladitas
  '53517': "Chilean", // Pastel de Papas (Chilean Potato Pie)
  '53518': "Costa Rican", // Empanadas Fritas de Queso
  '53519': "Ecuadorean", // Leche Asada
  '53520': "Chilean", // Pastel de Choclo
  '53521': "Chilean", // Porotos Granados (Chilean Bean Stew)
  '53522': "Costa Rican", // Arroz con Leche Recipe
  '53523': "Colombian", // Colombian Buñuelos Recipe
  '53524': "Costa Rican", // Coconut Natilla Recipe
  '53525': "Colombian", // Ají de Aguacate Recipe (Colombian Spicy Avocado Sauce)
  '53526': "Colombian", // Colombian Style Stuffed Potatoes
  '53527': "Costa Rican", // Achiote Oil (Aceite Achiotado) Recipe
  '53528': "Cuban", // Chuletas de Cerdo a la Criolla (Pork Chops in Creole Sauce)
  '53529': "Colombian", // Almojábanas (Colombian Cheese Bread)
  '53531': "Cuban", // Chicken in Orange Sauce Recipe (Pollo a la Naranja)
  '53532': "Costa Rican", // Creamy Corn Soup Recipe
  '53533': "Colombian", // Breaded Steak Recipe (Lomo de Res Apanado)
  '53534': "Costa Rican", // Papas Chorreadas Recipe (Potatoes with Cream and Cheese Sauce)
  '53535': "Costa Rican", // Tamal De Maicena
  '53537': "Costa Rican", // Pan De Yucca
  '53539': "Costa Rican", // Picadillo de Vainicas (Green Beans Picadillo)
  '53540': "Costa Rican", // Pollo en Salsa
  '53541': "Costa Rican", // Gallo pinto
  '53542': "Costa Rican", // Chorreadas
  '53544': "Cuban", // CAFE LA LLAVE ESPRESSO ICE CREAM
  '53545': "Cuban", // Ropa Veija
  '53547': "Cuban", // Cuban Sandwich
  '53551': "Danish", // Old-fashioned Danish Apple Trifle
  '53552': "Danish", // Hveder - Danish Wheat Buns
  '53553': "Danish", // Frikadeller - Danish Meatballs
  '53554': "Danish", // Open-faced Sandwich With Potato
  '53556': "Danish", // Danish Rye Bread
  '53563': "Dominican", // Dominica mastiff bread
  '53567': "Dominican", // Dominican Bakes
  '53568': "American", // Apple pie pops
  '53571': "Dominican", // Dominica’s coconut rough cake
  '53572': "Barbadian", // Fried cocoy banana
  '53573': "Laotian", // Papaya salad
  '53575': "American", // Apple Pie
  '53578': "Belgian", // Gingerbread Waffles
};

// The API uses country names for some cuisines. We use the adjective like the others.
const CUISINE_RENAMES = {
  India: 'Indian',
  France: 'French',
  Netherlands: 'Dutch',
  Norway: 'Norwegian',
  Argentina: 'Argentinian',
  Venezuela: 'Venezuelan',
  Slovakia: 'Slovak',
  'United States': 'American',
};

export function fixCuisine(meal) {
  const fixed = CUISINE_FIXES[meal.idMeal] || CUISINE_RENAMES[meal.strArea] || meal.strArea;
  return fixed === meal.strArea ? meal : { ...meal, strArea: fixed };
}
