/*
  НН Lounge & Kitchen — данные меню.
  Редактируйте цены и названия здесь, вёрстку трогать не нужно.

  Формат:
    Текст на трёх языках:  ["Русский", "Қазақша", "English"]
    Одинаковый на всех:    "Jameson"
    Позиция:  { id, n: название, p: цена }
    С вариантами: { id, n, v: [ [подпись, цена], [подпись, цена] ] }
    Описание (необязательно): d: [...]
    Фото (необязательно): img: "id фото на Unsplash"
    Подзаголовок внутри категории: { sub: [...] }
*/
window.MENU = {
  service: 0.10, // обслуживание 10%
  currency: "₸",
  hero: "1694021256251-ca1607500703",

  kitchen: [
    { id: "salads", t: ["Салаты", "Салаттар", "Salads"], items: [
      { id: "caesar", n: ["Цезарь", "Цезарь", "Caesar"],
        v: [[["с цыплёнком", "тауық етімен", "chicken"], 3190], [["с сёмгой", "албыртпен", "salmon"], 3590]],
        d: ["Романо, пармезан, крутоны, соус цезарь", "Романо, пармезан, кептірілген нан, цезарь тұздығы", "Romaine, parmesan, croutons, Caesar dressing"],
        img: "1746211108786-ca20c8f80ecd" },
      { id: "greek", n: ["Салат Греческий", "Грек салаты", "Greek salad"], p: 2990,
        d: ["Огурцы, томаты, перец, красный лук, маслины, фета", "Қияр, қызанақ, бұрыш, қызыл пияз, зәйтүн, фета", "Cucumber, tomato, pepper, red onion, olives, feta"] },
      { id: "avocado", n: ["Зелёный салат с авокадо и халуми", "Авокадо мен халуми қосылған жасыл салат", "Green salad with avocado & halloumi"], p: 3690 },
      { id: "eggplant", n: ["Острый салат с баклажанами", "Баялды ащы салат", "Spicy aubergine salad"], p: 3190 },
      { id: "horse", n: ["Тёплый салат с кониной", "Жылқы етімен жылы салат", "Warm salad with horse meat"], p: 4790 }
    ]},
    { id: "snacks", t: ["Перекус", "Жеңіл тағамдар", "Snacks"], items: [
      { id: "burger-beef", n: ["Бургер с мраморной говядиной", "Мәрмәр сиыр етінен бургер", "Marbled beef burger"], p: 5990, img: "1651993841930-946a700c1524" },
      { id: "club", n: ["Клаб-сэндвич", "Клаб-сэндвич", "Club sandwich"], p: 3990 },
      { id: "burger-chicken", n: ["Бургер куриный", "Тауық етінен бургер", "Chicken burger"], p: 4990 },
      { id: "mini-burgers", n: ["Мини-бургеры", "Мини-бургерлер", "Mini burgers"], p: 4590 },
      { id: "quesadilla", n: ["Кесадилья", "Кесадилья", "Quesadilla"], p: 3990 },
      { id: "cheese-sticks", n: ["Сырные палочки", "Ірімшік таяқшалары", "Cheese sticks"], p: 2590 },
      { id: "nuggets", n: ["Наггетсы куриные", "Тауық наггетстері", "Chicken nuggets"], p: 2590 }
    ]},
    { id: "soups", t: ["Супы", "Сорпалар", "Soups"], items: [
      { id: "tomyum", n: ["Том-ям", "Том-ям", "Tom yum"], p: 4990,
        d: ["Креветки, грибы, кокосовое молоко, лемонграсс, лайм", "Асшаян, саңырауқұлақ, кокос сүті, лемонграсс, лайм", "Shrimp, mushrooms, coconut milk, lemongrass, lime"],
        img: "1777828827870-92e3069424bd" },
      { id: "ramen-beef", n: ["Рамен с говядиной", "Сиыр етімен рамен", "Beef ramen"], p: 3790, img: "1697652974652-a2336106043b" },
      { id: "noodle", n: ["Суп-лапша по-домашнему", "Үй кеспесі", "Homemade noodle soup"], p: 1690 },
      { id: "shorpa", n: ["Шорпа", "Сорпа", "Shorpa"], p: 2990 },
      { id: "ramen-chicken", n: ["Рамен с курицей сырный", "Ірімшікті тауық рамені", "Cheesy chicken ramen"], p: 3590 },
      { id: "lentil", n: ["Чечевичный крем-суп", "Жасымық крем-сорпасы", "Lentil cream soup"], p: 1690 }
    ]},
    { id: "pasta", t: ["Паста", "Паста", "Pasta"], items: [
      { id: "alfredo", n: ["Феттучини Альфредо", "Феттучини Альфредо", "Fettuccine Alfredo"], p: 3390,
        d: ["Сливочный соус, пармезан", "Кілегей тұздығы, пармезан", "Cream sauce, parmesan"],
        img: "1645112411341-6c4fd023714a" },
      { id: "nero", n: ["Неро с морепродуктами", "Теңіз өнімдері қосылған Неро", "Nero with seafood"], p: 3590 },
      { id: "pasta-salmon", n: ["Паста с сёмгой", "Албырт қосылған паста", "Salmon pasta"], p: 4590 }
    ]},
    { id: "pizza", t: ["Пицца", "Пицца", "Pizza"], items: [
      { id: "margherita", n: ["Маргарита", "Маргарита", "Margherita"], p: 2990,
        d: ["Томатный соус, моцарелла, базилик", "Қызанақ тұздығы, моцарелла, райхан", "Tomato sauce, mozzarella, basil"],
        img: "1574071318508-1cdbab80d002" },
      { id: "pepperoni", n: ["Пепперони", "Пепперони", "Pepperoni"], p: 3290,
        d: ["Томатный соус, моцарелла, пепперони", "Қызанақ тұздығы, моцарелла, пепперони", "Tomato sauce, mozzarella, pepperoni"] },
      { id: "4cheese", n: ["4 сыра", "4 ірімшік", "Four cheeses"], p: 4190 },
      { id: "4seasons", n: ["4 сезона", "4 маусым", "Four seasons"], p: 3990 },
      { id: "chicken-mush", n: ["Курица с грибами", "Тауық еті мен саңырауқұлақ", "Chicken & mushroom"], p: 3490 },
      { id: "khachapuri", n: ["Хачапури", "Хачапури", "Khachapuri"], p: 2990 },
      { id: "khychiny", n: ["Хычины", "Хычиндер", "Khychiny"], p: 1790 }
    ]},
    { id: "beer-food", t: ["Закуски к пиву", "Сыраға арналған тағамдар", "Beer snacks"], items: [
      { id: "wings", n: ["Крылья по-корейски", "Корейше қанаттар", "Korean-style wings"], p: 3490, img: "1650939986300-ce9609921fa7" },
      { id: "beer-shrimp", n: ["Пивные креветки", "Сыраға арналған асшаян", "Beer shrimp"], p: 4390 },
      { id: "garlic", n: ["Гарлики", "Гарлик нандары", "Garlic toasts"], p: 890 },
      { id: "dynamite", n: ["Креветки «Динамит»", "«Динамит» асшаяны", "Dynamite shrimp"], p: 3790 },
      { id: "lamb-bites", n: ["Баранина «семечки»", "Қой еті «семечки»", "Lamb bites"], p: 5590 },
      { id: "beer-start", n: ["Пивной старт", "Сыра старты", "Beer Starter"], p: 7590 },
      { id: "beer-marathon", n: ["Пивной марафон", "Сыра марафоны", "Beer Marathon"], p: 19990 }
    ]},
    { id: "sides", t: ["Гарниры", "Гарнирлер", "Sides"], items: [
      { id: "dippers", n: ["Дипперс классика", "Классикалық дипперс", "Classic dippers"], p: 1590 },
      { id: "dippers-truffle", n: ["Дипперс трюфель-пармезан", "Трюфель-пармезан дипперс", "Truffle & parmesan dippers"], p: 1790 },
      { id: "rice", n: ["Рис", "Күріш", "Rice"], p: 990 },
      { id: "veg-grill", n: ["Овощи гриль", "Гриль көкөністер", "Grilled vegetables"], p: 1590 },
      { id: "broccoli", n: ["Брокколи", "Брокколи", "Broccoli"], p: 1490 }
    ]},
    { id: "sharing", t: ["Блюда на компанию", "Топқа арналған тағамдар", "Sharing dishes"], items: [
      { id: "beshbarmak", n: ["Бешбармак", "Бешбармақ", "Beshbarmak"], p: 31990 },
      { id: "meat-mix", n: ["Мясной микс", "Ет миксі", "Meat mix"], p: 40990 },
      { id: "fish-mix", n: ["Рыбный микс", "Балық миксі", "Fish mix"], p: 41990 },
      { id: "syrne", n: ["Сырне", "Сырне", "Syrne"], p: 33990 },
      { id: "dapanji", n: ["Дапанджи", "Дапанджи", "Dapanji"], p: 22990 },
      { id: "manty", n: ["Манты", "Манты", "Manty"], p: 27990 }
    ]},
    { id: "cold", t: ["Холодные закуски", "Суық тағамдар", "Cold starters"], items: [
      { id: "meat-plate", n: ["Мясное ассорти", "Ет ассортиі", "Meat platter"], p: 7190, img: "1678572823447-45fc146df43c" },
      { id: "fish-plate", n: ["Рыбное ассорти", "Балық ассортиі", "Fish platter"], p: 6990 },
      { id: "caucasus", n: ["Кавказская нарезка", "Кавказ турамасы", "Caucasian platter"], p: 3990 },
      { id: "russian", n: ["Русская закуска", "Орысша тіскебасар", "Russian starter"], p: 4590 },
      { id: "pickles", n: ["Соленья", "Тұздалған көкөністер", "Pickles"], p: 4290 }
    ]},
    { id: "hot", t: ["Горячие блюда", "Ыстық тағамдар", "Main courses"], items: [
      { id: "ribeye", n: ["Стейк Рибай", "Рибай стейгі", "Ribeye steak"], p: 8390, img: "1546964124-0cce460f38ef" },
      { id: "salmon", n: ["Сёмга со спаржей", "Спаржамен албырт", "Salmon with asparagus"], p: 7990, img: "1560717845-968823efbee1" },
      { id: "tbone", n: ["Стейк Ти-бон", "Ти-бон стейгі", "T-bone steak"], p: 8190 },
      { id: "medallions", n: ["Медальоны с гратеном", "Гратенмен медальондар", "Medallions with gratin"], p: 7590 },
      { id: "sausages", n: ["Колбаски на гриле", "Гриль шұжықтары", "Grilled sausages"], p: 4990 },
      { id: "makarony", n: ["Макароны с тушёнкой", "Бұқтырылған етпен макарон", "Pasta with stewed beef"], p: 4990 },
      { id: "chicken-steak", n: ["Стейк из курицы с пюре", "Пюремен тауық стейгі", "Chicken steak with mash"], p: 4590 },
      { id: "potatoes", n: ["Картошка по-домашнему", "Үйше картоп", "Home-style potatoes"], p: 3990 }
    ]}
  ],

  bar: [
    { id: "cocktails", t: ["Коктейли", "Коктейльдер", "Cocktails"], items: [
      { id: "negroni", n: "Negroni", p: 3890,
        d: ["Джин, кампари, красный вермут", "Джин, кампари, қызыл вермут", "Gin, Campari, sweet vermouth"], img: "1640703935509-3df3b3dfe150" },
      { id: "mojito", n: "Mojito", p: 2990,
        d: ["Ром, лайм, мята, содовая", "Ром, лайм, жалбыз, сода", "Rum, lime, mint, soda"], img: "1609345265499-2133bbeb6ce5" },
      { id: "gt-mojito", n: "Gin Tonic Mojito", p: 2990 },
      { id: "mojito-0", n: ["Mojito безалкогольный", "Mojito алкогольсіз", "Mojito non-alcoholic"], p: 1590 },
      { id: "pina", n: "Piña Colada", p: 3890,
        d: ["Ром, кокос, ананас", "Ром, кокос, ананас", "Rum, coconut, pineapple"] },
      { id: "martini-royale", n: "Martini Royale", p: 3590 },
      { id: "long-island", n: "Long Island Iced Tea", p: 3990,
        d: ["Водка, джин, ром, текила, ликёр, кола", "Арақ, джин, ром, текила, ликёр, кола", "Vodka, gin, rum, tequila, liqueur, cola"] },
      { id: "clover", n: "Clover Club", p: 2390,
        d: ["Джин, малина, лимон", "Джин, таңқурай, лимон", "Gin, raspberry, lemon"] },
      { id: "margarita-c", n: "Margarita", p: 3790,
        d: ["Текила, апельсиновый ликёр, лайм", "Текила, апельсин ликері, лайм", "Tequila, orange liqueur, lime"] },
      { id: "pornstar", n: "Pornstar Martini", p: 3990 },
      { id: "bellini", n: "Bellini", p: 3290,
        d: ["Просекко, персиковое пюре", "Просекко, шабдалы пюресі", "Prosecco, peach purée"] },
      { id: "daiquiri", n: "Daiquiri", p: 3590,
        d: ["Ром, лайм, сахарный сироп", "Ром, лайм, қант шәрбаты", "Rum, lime, sugar syrup"] },
      { id: "sotb", n: ["Секс на пляже", "Sex on the Beach", "Sex on the Beach"], p: 3290 },
      { sub: ["Шоты", "Шоттар", "Shots"] },
      { id: "joven", n: "Joven Amigo", p: 7990 },
      { id: "heaven", n: ["Шоты Heaven", "Heaven шоттары", "Heaven shots"], p: 7990 }
    ]},
    { id: "beer", t: ["Пиво", "Сыра", "Beer"], cover: "1608270586620-248524c67de9", items: [
      { sub: ["Разливное", "Құйма", "Draught"] },
      { id: "hh-draft", n: ["НН Фирменное", "НН фирмалық", "HH signature"], p: 2190 },
      { id: "bud", n: "Bud", p: 2490 },
      { sub: ["Бутылочное", "Бөтелкедегі", "Bottled"] },
      { id: "corona", n: "Corona Extra", p: 2690 },
      { id: "miller", n: "Miller", p: 2690 },
      { id: "heineken", n: "Heineken", p: 2690 },
      { id: "bitburger0", n: "Bitburger 0.0", p: 2990 }
    ]},
    { id: "to-beer", t: ["К пиву", "Сыраға", "With beer"], items: [
      { id: "kurt", n: ["Курт", "Құрт", "Kurt"], p: 1390 },
      { id: "chips", n: ["Чипсы", "Чипсы", "Crisps"], p: 1490 },
      { id: "pistachio", n: ["Фисташки", "Пісте", "Pistachios"], p: 2190 },
      { id: "peanuts", n: ["Арахис", "Жержаңғақ", "Peanuts"], p: 1390 },
      { id: "chechil", n: ["Чечил", "Чечил", "Chechil cheese"], p: 1590 }
    ]},
    { id: "wine", t: ["Вино", "Шарап", "Wine"], cover: "1575184560884-5f3ece6e636c", items: [
      { sub: ["По бокалам", "Бокалмен", "By the glass"] },
      { id: "glass-white", n: "Terra Allegro Trebbiano", p: 1990,
        d: ["Белое, Cielo e Terra", "Ақ, Cielo e Terra", "White, Cielo e Terra"] },
      { id: "glass-red", n: "Terra Allegro Sangiovese", p: 1990,
        d: ["Красное, Cielo e Terra", "Қызыл, Cielo e Terra", "Red, Cielo e Terra"] },
      { sub: ["Бутылки", "Бөтелкелер", "Bottles"] },
      { id: "dauzac", n: "Comte de Dauzac Bordeaux", p: 22990, d: ["Красное", "Қызыл", "Red"] },
      { id: "gavi", n: "Gavi Valentino, La Scolca", p: 19000, d: ["Белое", "Ақ", "White"] },
      { id: "sandi", n: "Dolce Sandi Spumante", p: 15990, d: ["Просекко", "Просекко", "Prosecco"] },
      { id: "blush", n: "Pinot Grigio Blush", p: 11990, d: ["Розовое", "Қызғылт", "Rosé"] }
    ]},
    { id: "spirits", t: ["Крепкие напитки", "Күшті ішімдіктер", "Spirits"], cover: "1470337458703-46ad1756a187", items: [
      { sub: ["Виски", "Виски", "Whisky"] },
      { id: "jameson", n: "Jameson", p: 2990 },
      { id: "jack", n: "Jack Daniel's", p: 2990 },
      { id: "ballantines", n: "Ballantine's", p: 1890 },
      { id: "chivas", n: "Chivas Regal 12", p: 3690 },
      { sub: ["Водка", "Арақ", "Vodka"] },
      { id: "absolut", n: "Absolut", p: 1890 },
      { id: "tsarskaya", n: "Царская Золотая", p: 1790 },
      { id: "finlandia", n: "Finlandia", p: 1990 },
      { id: "greygoose", n: "Grey Goose", p: 2990 },
      { id: "reyka", n: "Reyka", p: 2990 },
      { sub: ["Джин, текила, ром", "Джин, текила, ром", "Gin, tequila, rum"] },
      { id: "barrister", n: "Barrister Dry Gin", p: 1690 },
      { id: "olmeca-gold", n: "Olmeca Gold", p: 1990 },
      { id: "olmeca-silver", n: "Olmeca Silver", p: 2190 },
      { id: "oakheart", n: "Bacardi Oakheart", p: 1890 },
      { id: "havana", n: "Havana Club 3 Años", p: 1690 },
      { sub: ["Биттеры, вермуты, ликёры", "Биттерлер, вермуттар, ликерлер", "Bitters, vermouths, liqueurs"] },
      { id: "jager", n: "Jägermeister", p: 2890 },
      { id: "cointreau", n: "Cointreau", p: 2790 },
      { id: "m-bianco", n: "Martini Bianco", p: 2190 },
      { id: "m-rosso", n: "Martini Rosso", p: 2190 }
    ]},
    { id: "lemonades", t: ["Лимонады", "Лимонадтар", "Lemonades"], items: [
      { id: "l-mango-straw", n: ["Манго-клубника", "Манго-құлпынай", "Mango & strawberry"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "l-rasp-pass", n: ["Малина-маракуйя", "Таңқурай-маракуйя", "Raspberry & passion fruit"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "l-kiwi-lime", n: ["Киви-лайм", "Киви-лайм", "Kiwi & lime"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "l-kiwi-apple", n: ["Киви-яблоко", "Киви-алма", "Kiwi & apple"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "l-mango-pass", n: ["Манго-маракуйя", "Манго-маракуйя", "Mango & passion fruit"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "l-mojito", n: ["Мохито", "Мохито", "Mojito lemonade"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "l-hh", n: ["НН Фирменный", "НН фирмалық", "HH signature"], v: [["0,5 л", 1590], ["1 л", 2790]] },
      { id: "icetea", n: ["Ice tea в ассортименте", "Ice tea (түрлі)", "Ice tea, assorted"], p: 3190 }
    ]},
    { id: "coffee", t: ["Кофе", "Кофе", "Coffee"], items: [
      { id: "cappuccino", n: ["Капучино", "Капучино", "Cappuccino"], p: 1590, img: "1760175445000-0e01e193d1cd" },
      { id: "americano", n: ["Американо", "Американо", "Americano"], v: [["S", 1590], ["L", 1690]] },
      { id: "latte", n: ["Латте", "Латте", "Latte"], p: 1590 },
      { id: "espresso", n: ["Эспрессо", "Эспрессо", "Espresso"], p: 1590 }
    ]},
    { id: "tea", t: ["Чай", "Шай", "Tea"], cover: "1531970227416-f0cddeb1f748", items: [
      { id: "t-berries", n: ["Лесные ягоды", "Орман жидектері", "Wild berries"], p: 2590 },
      { id: "t-tashkent", n: ["Ташкентский", "Ташкент шайы", "Tashkent tea"], p: 2590 },
      { id: "t-ginger", n: ["Имбирный", "Зімбір шайы", "Ginger tea"], p: 2590 },
      { id: "t-raspberry", n: ["Малиновый", "Таңқурай шайы", "Raspberry tea"], p: 2590 },
      { id: "t-moroccan", n: ["Марокканский", "Марокко шайы", "Moroccan tea"], p: 2590 },
      { id: "t-hh", n: ["НН Фирменный", "НН фирмалық", "HH signature"], p: 2590 },
      { id: "t-mountain", n: ["Горный чай", "Тау шайы", "Mountain tea"], p: 2590 },
      { id: "t-kazakh", n: ["Чай по-казахски", "Қазақша шай", "Kazakh-style tea"], p: 2590 },
      { id: "t-black", n: ["Чёрный чай", "Қара шай", "Black tea"], p: 1490 },
      { id: "t-green", n: ["Зелёный чай", "Көк шай", "Green tea"], p: 1490 },
      { id: "t-glass", n: ["Бокал чая в ассортименте", "Бір бокал шай (түрлі)", "Glass of tea, assorted"], p: 1500 },
      { sub: ["К чаю", "Шайға", "With tea"] },
      { id: "honey", n: ["Мёд", "Бал", "Honey"], p: 750 },
      { id: "lemon", n: ["Лимон", "Лимон", "Lemon"], p: 450 },
      { id: "milk", n: ["Молоко", "Сүт", "Milk"], p: 450 }
    ]},
    { id: "soft", t: ["Напитки", "Сусындар", "Soft drinks"], items: [
      { id: "cola-1", n: ["Coca-Cola 1 л", "Coca-Cola 1 л", "Coca-Cola 1 L"], p: 1690 },
      { id: "cola-small", n: ["Coca-Cola / Fanta / Sprite 0,25 л", "Coca-Cola / Fanta / Sprite 0,25 л", "Coca-Cola / Fanta / Sprite 0.25 L"], p: 1190 },
      { id: "schweppes", n: "Schweppes", p: 1590 },
      { id: "pico", n: ["Сок Pico в ассортименте", "Pico шырыны (түрлі)", "Pico juice, assorted"], p: 2290 },
      { id: "redbull", n: "Red Bull", p: 2290 },
      { id: "tassay", n: ["Tassay 0,5 л, стекло", "Tassay 0,5 л, шыны", "Tassay 0.5 L, glass"], p: 1490 },
      { id: "borjomi", n: ["Боржоми", "Боржоми", "Borjomi"], p: 1690 }
    ]}
  ],

  // Подписи фото (Unsplash) — одна строка в подвале
  credits: "Фото: Unsplash — Alexandra Leru, Cliffer Rebelo, Rajasekhar R, Jamie Trinh, Caleb Wright, engin akyurt, Aurélien Lemasson-Théobald, Corey Watson, We The Creators, Loija Nguyen, micheile henderson, Allan Francis, Tatyana Vega, Aleksandr Popov, Adam Jaime, nameless 3791, ORIENTO"
};
