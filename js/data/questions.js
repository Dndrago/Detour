// Detour question bank, day schedule and endless pool (version A).
//
// Each entry is written as 'Answer|alias|alias' and expanded into the
// { answer, aliases } shape described in docs/PLAN.md. Plurals and simple
// spelling slips are handled by the matcher, so aliases are only for genuinely
// different spellings, synonyms and UK/US names.
//
// top3:   the three answers most people say first, rank 1 first. Banned.
// used:   answers people commonly give that are not top three, ordered most
//         popular first. used[0..2] are close calls (one star), the last third
//         are back alleys. Safe.
// secret: 1-2 correct, clever, slightly surprising answers that open a secret
//         road (gold star). Never in top3 or used.
// Difficulty 1-2 easy, 3-4 medium, 5 brutal (short safe list, top three dominate).

function entry(spec) {
  const [answer, ...aliases] = spec.split('|');
  return { answer, aliases };
}

function q(id, prompt, topic, difficulty, top3, used, secret) {
  return {
    id, prompt, topic, difficulty,
    top3: top3.map(entry), used: used.map(entry), secret: secret.map(entry),
  };
}

export const QUESTIONS = [
  // ---------------------------------------------------------------- Day 1
  q('pizza-topping', 'Name a pizza topping', 'food', 1,
    ['Pepperoni|peperoni', 'Cheese|mozzarella|extra cheese', 'Mushroom'],
    [
      'Ham', 'Onion|red onion', 'Sausage|italian sausage', 'Pineapple|ananas', 'Peppers|bell pepper|green pepper|capsicum',
      'Olives|black olive|green olive', 'Bacon', 'Chicken|bbq chicken', 'Tomato|cherry tomato', 'Jalapeños|jalapeno peppers',
      'Spinach', 'Sweetcorn|corn', 'Beef|ground beef|minced beef|mince', 'Anchovies', 'Chorizo', 'Salami', 'Basil',
      'Garlic', 'Meatballs', 'Pesto', 'Prosciutto|parma ham', 'Tuna', 'Feta', 'Barbecue sauce|bbq sauce',
      'Rocket|arugula', 'Shrimp|prawns', 'Chilli|chili|chilli flakes|red pepper flakes', 'Egg', 'Artichoke',
      'Goat cheese|goats cheese', 'Pulled pork', 'Broccoli', 'Kebab meat|doner', 'Ricotta', 'Sun-dried tomatoes',
    ],
    ['Haggis', 'Banana|curry banana']),

  q('farm-animal', 'Name a farm animal', 'nature', 1,
    ['Cow|cattle|bull|calf|ox', 'Pig|hog|piglet|swine|sow', 'Sheep|lamb|ewe|ram'],
    [
      'Chicken|hen|rooster|cockerel|chick', 'Horse', 'Goat', 'Duck', 'Turkey', 'Donkey', 'Goose', 'Llama', 'Alpaca',
      'Rabbit', 'Dog|sheepdog', 'Cat|barn cat', 'Pony', 'Mule', 'Buffalo|water buffalo', 'Ostrich', 'Bee|honeybee',
      'Quail', 'Deer|reindeer', 'Camel', 'Yak', 'Guinea fowl', 'Guinea pig',
    ],
    ['Emu', 'Snail|escargot']),

  q('fast-food-chain', 'Name a fast food chain', 'brands', 2,
    ["McDonald's|maccies|maccas|mickey d's|mcdees", 'Burger King|bk', 'KFC|kentucky fried chicken'],
    [
      'Subway', 'Taco Bell', 'Pizza Hut', "Domino's|dominos pizza", "Wendy's", 'Five Guys', 'Chick-fil-A|chickfila',
      'Popeyes', "Nando's", 'Greggs', 'Starbucks', 'Dunkin|dunkin donuts', 'In-N-Out|in and out|in n out burger',
      'Tim Hortons|timmies', "Papa John's", 'Chipotle', 'Dairy Queen|dq', 'Shake Shack', "Arby's", 'Sonic',
      'Panda Express', 'Krispy Kreme', 'Little Caesars', 'Wingstop', 'White Castle', 'Jack in the Box', 'Whataburger',
      'Pret A Manger|pret', 'Wimpy', 'Panera|panera bread', "Carl's Jr", "Hardee's", "Raising Cane's|canes", 'Jollibee',
      "Culver's", 'Del Taco',
    ],
    ['Mos Burger', "Supermac's"]),

  q('ball-sport', 'Name a sport played with a ball', 'sport', 2,
    ['Football|soccer|association football', 'Basketball', 'Tennis'],
    [
      'Rugby|rugby union|rugby league', 'Cricket', 'Golf', 'Baseball', 'Volleyball', 'American football|gridiron|nfl',
      'Netball', 'Table tennis|ping pong', 'Field hockey|hockey', 'Bowling|tenpin bowling|ten pin bowling',
      'Pool|billiards|eight ball', 'Snooker', 'Squash', 'Handball', 'Dodgeball', 'Water polo', 'Lacrosse', 'Rounders',
      'Softball', 'Polo', 'Padel', 'Pickleball', 'Beach volleyball', 'Croquet', 'Bocce|boules|petanque',
      'Australian rules football|aussie rules|afl', 'Gaelic football', 'Hurling', 'Kickball', 'Racquetball', 'Futsal',
      'Korfball', 'Sepak takraw',
    ],
    ['Quadball|quidditch', 'Bossaball']),

  q('dog-breed', 'Name a breed of dog', 'nature', 3,
    ['Labrador|labrador retriever|lab', 'German Shepherd|alsatian', 'Golden Retriever'],
    [
      'Poodle', 'French Bulldog|frenchie', 'Husky|siberian husky', 'Bulldog|english bulldog|british bulldog', 'Beagle',
      'Chihuahua', 'Pug', 'Dachshund|sausage dog|wiener dog', 'Rottweiler', 'Border Collie', 'Boxer', 'Dalmatian',
      'Cocker Spaniel', 'Great Dane', 'Pit Bull|pitbull|american pit bull terrier', 'Doberman|dobermann|doberman pinscher',
      'Yorkshire Terrier|yorkie', 'Shih Tzu', 'Corgi|welsh corgi', 'Pomeranian', 'Jack Russell|jack russell terrier',
      'Staffordshire Bull Terrier|staffy|staffie', 'Cockapoo', 'Labradoodle', 'Springer Spaniel', 'Greyhound',
      'Cavalier King Charles Spaniel|cavalier|king charles spaniel', 'Saint Bernard|st bernard', 'Shiba Inu', 'Akita',
      'Bernese Mountain Dog', 'Maltese', 'Schnauzer', 'Whippet', 'Bichon Frise', 'Basset Hound', 'Bloodhound',
      'Newfoundland', 'Weimaraner', 'Rough Collie|collie',
    ],
    ['Xoloitzcuintli|xolo|mexican hairless dog', 'Basenji']),

  q('chocolate-bar', 'Name a chocolate bar', 'brands', 3,
    ['Snickers', 'Kit Kat', 'Twix'],
    [
      'Mars|mars bar', 'Dairy Milk|cadbury dairy milk|cadbury', 'Milky Way', 'Galaxy|dove',
      "Hershey's|hershey bar|hersheys bar", 'Toblerone', 'Bounty', "Reese's|reeses cup|reeses peanut butter cup",
      'Crunchie', 'Aero', 'Wispa', 'Double Decker', 'Twirl', 'Flake', 'Crunch|nestle crunch', 'Kinder Bueno|bueno',
      'Yorkie', 'Lion|lion bar', 'Butterfinger', 'Boost', 'Milka', 'Picnic', '3 Musketeers|three musketeers', 'Freddo',
      'Fudge|cadbury fudge', 'Baby Ruth', 'Almond Joy', 'Ritter Sport', "Tony's Chocolonely|tonys", 'Caramac', 'Mounds',
      'PayDay|pay day', 'Heath', 'Starbar',
    ],
    ['Wonka Bar|wonka', "Fry's Chocolate Cream|frys"]),

  q('disney-film', 'Name a Disney animated film', 'entertainment', 4,
    ['The Lion King', 'Frozen', 'Aladdin'],
    [
      'Beauty and the Beast', 'The Little Mermaid', 'Moana', 'Tangled', 'Cinderella',
      'Snow White|snow white and the seven dwarfs', 'Toy Story', 'Finding Nemo', 'Mulan', 'The Jungle Book', 'Encanto',
      'Zootopia|zootropolis', 'Lilo & Stitch|lilo and stitch', 'Sleeping Beauty', 'Peter Pan', 'Bambi', 'Pocahontas',
      '101 Dalmatians|one hundred and one dalmatians', 'Dumbo', 'Pinocchio', 'Up', 'Monsters, Inc.', 'Coco', 'Inside Out',
      'Cars', 'Hercules', 'Tarzan', 'Wreck-It Ralph', 'Big Hero 6', 'The Princess and the Frog', 'Lady and the Tramp',
      'Robin Hood', 'The Aristocats', "The Emperor's New Groove", 'Fantasia', 'Wish', 'Raya and the Last Dragon|raya',
      'Bolt', 'Atlantis|atlantis the lost empire', 'Treasure Planet',
    ],
    ['The Black Cauldron', 'The Great Mouse Detective']),

  q('euro-country', 'Name a country that uses the euro', 'places', 4,
    ['France', 'Germany', 'Spain'],
    [
      'Italy', 'Netherlands|holland', 'Portugal', 'Belgium', 'Ireland|republic of ireland|eire', 'Greece', 'Austria',
      'Finland', 'Luxembourg', 'Croatia', 'Malta', 'Cyprus', 'Monaco', 'Estonia', 'Latvia', 'Lithuania', 'Slovakia',
      'Slovenia', 'Vatican City|vatican|holy see', 'San Marino', 'Andorra', 'Bulgaria',
    ],
    // Not in the EU, but they use the euro anyway.
    ['Montenegro', 'Kosovo']),

  q('flightless-bird', "Name a bird that can't fly", 'nature', 5,
    ['Penguin', 'Ostrich', 'Emu'],
    [
      'Kiwi', 'Dodo', 'Cassowary', 'Rhea', 'Kakapo', 'Great auk|auk', 'Moa', 'Takahe', 'Weka', 'Steamer duck',
      'Flightless cormorant|galapagos cormorant',
    ],
    ['Elephant bird|aepyornis', 'Inaccessible Island rail']),

  q('santa-reindeer', "Name one of Santa's reindeer", 'entertainment', 5,
    ['Rudolph', 'Dasher', 'Dancer'],
    ['Prancer', 'Comet', 'Cupid', 'Vixen', 'Donner|donder|dunder', 'Blitzen|blixem'],
    ['Clarice', 'Robbie|robbie the reindeer']),

  // ---------------------------------------------------------------- Day 2
  q('fruit', 'Name a fruit', 'food', 1,
    ['Apple', 'Banana', 'Orange'],
    [
      'Strawberry', 'Grape', 'Pear', 'Mango', 'Pineapple', 'Watermelon', 'Cherry', 'Peach', 'Lemon', 'Kiwi|kiwi fruit',
      'Blueberry', 'Raspberry', 'Plum', 'Lime', 'Melon|cantaloupe|honeydew', 'Coconut',
      'Tangerine|mandarin|clementine|satsuma', 'Grapefruit', 'Pomegranate', 'Blackberry', 'Apricot', 'Papaya|pawpaw',
      'Nectarine', 'Avocado', 'Tomato', 'Fig', 'Passion fruit', 'Lychee|litchi', 'Dragon fruit|pitaya', 'Date',
      'Cranberry', 'Guava', 'Gooseberry', 'Persimmon', 'Starfruit|carambola', 'Jackfruit', 'Durian',
    ],
    ['Cucumber', 'Aubergine|eggplant']),

  q('clothing', 'Name an item of clothing', 'everyday', 1,
    ['Shirt|t-shirt|tee', 'Trousers|pants|slacks', 'Socks'],
    [
      'Jeans', 'Jumper|sweater|pullover', 'Dress', 'Hat|beanie', 'Jacket', 'Coat', 'Shorts', 'Skirt',
      'Hoodie|hoody|hooded sweatshirt', 'Shoes|trainers|sneakers', 'Scarf', 'Gloves',
      'Underwear|knickers|boxers|briefs|undies', 'Pyjamas|pajamas|pjs', 'Tie', 'Suit', 'Boots', 'Bra', 'Leggings',
      'Cap|baseball cap', 'Cardigan', 'Vest|tank top|singlet', 'Blouse', 'Belt', 'Tracksuit', 'Sweatshirt', 'Blazer',
      'Swimsuit|swimming costume|bathing suit', 'Tights|pantyhose', 'Onesie', 'Dressing gown|bathrobe|robe', 'Waistcoat',
      'Polo shirt', 'Kilt', 'Overalls|dungarees', 'Poncho', 'Sari|saree',
    ],
    ['Lederhosen', 'Spacesuit|space suit']),

  q('soft-drink', 'Name a soft drink brand', 'brands', 2,
    ['Coca-Cola|coke|cocacola|diet coke|coke zero', 'Pepsi|pepsi max|diet pepsi', 'Sprite'],
    [
      'Fanta', 'Dr Pepper|doctor pepper', '7 Up|7up|seven up', 'Mountain Dew|mtn dew', 'Irn-Bru|iron brew', 'Tango',
      'Lucozade', 'Red Bull', 'Monster|monster energy', 'Schweppes', 'Ribena', 'Canada Dry', 'Vimto', 'A&W|a and w',
      'Lipton|lipton ice tea', 'Gatorade', 'Powerade', 'Oasis', 'Sunkist', 'Crush', "Barq's", 'Snapple',
      'San Pellegrino|sanpellegrino', 'Fever-Tree', 'Rubicon', 'Orangina', 'Mirinda', 'Fresca', 'Lilt', 'Ting',
      'Mug|mug root beer', 'Squirt', 'Shasta',
    ],
    ['Inca Kola', 'Tizer']),

  q('job', 'Name a job', 'everyday', 2,
    ['Doctor', 'Teacher', 'Nurse'],
    [
      'Police officer|policeman|policewoman|cop', 'Firefighter|fireman', 'Lawyer|solicitor|attorney|barrister', 'Chef|cook',
      'Engineer', 'Dentist', 'Vet|veterinarian', 'Builder', 'Pilot', 'Plumber', 'Electrician', 'Farmer', 'Accountant',
      'Scientist', 'Programmer|software developer|software engineer|coder|developer', 'Hairdresser|hairstylist',
      'Mechanic', 'Waiter|waitress|server', 'Cashier', 'Actor|actress', 'Singer', 'Artist', 'Soldier', 'Architect',
      'Pharmacist', 'Postman|postal worker|mail carrier|mailman|postie', 'Journalist', 'Banker', 'Taxi driver|cab driver',
      'Bus driver', 'Lorry driver|truck driver|trucker', 'Carpenter', 'Librarian', 'Cleaner|janitor', 'Secretary',
      'Shop assistant|sales assistant|retail worker', 'Barber', 'Judge', 'Astronaut',
    ],
    ['Chimney sweep', 'Snake milker|venom extractor']),

  q('us-city', 'Name a city in the USA', 'places', 3,
    ['New York|new york city|nyc', 'Los Angeles|la', 'Chicago'],
    [
      'Miami', 'San Francisco|sf', 'Las Vegas|vegas', 'Boston', 'Houston', 'Seattle', 'Washington DC|washington|dc',
      'Philadelphia|philly', 'Dallas', 'Atlanta', 'San Diego', 'Detroit', 'New Orleans', 'Denver', 'Phoenix', 'Austin',
      'Nashville', 'Orlando', 'Portland', 'Honolulu', 'Baltimore', 'Pittsburgh', 'San Antonio', 'Minneapolis',
      'St. Louis|saint louis', 'Memphis', 'Salt Lake City', 'Cleveland', 'Kansas City', 'Tampa', 'Charlotte',
      'Sacramento', 'Columbus', 'Indianapolis', 'Milwaukee', 'Cincinnati', 'Anchorage', 'San Jose', 'Albuquerque',
    ],
    ['Paris|paris texas', 'Truth or Consequences']),

  q('superhero', 'Name a superhero', 'entertainment', 3,
    ['Superman', 'Batman', 'Spider-Man|spiderman|spidey'],
    [
      'Iron Man', 'Wonder Woman', 'Captain America', 'Hulk|the incredible hulk', 'Thor', 'The Flash', 'Black Panther',
      'Wolverine', 'Aquaman', 'Deadpool', 'Black Widow', 'Green Lantern', 'Captain Marvel', 'Doctor Strange|dr strange',
      'Ant-Man|antman', 'Robin', 'Hawkeye', 'Supergirl', 'Scarlet Witch|wanda', 'Daredevil', 'Groot', 'Star-Lord|starlord',
      'Storm', 'Batgirl', 'Cyclops', 'Green Arrow', 'Mr. Incredible', 'Shazam', 'Cyborg', 'Vision', 'Falcon', 'Hellboy',
      'Silver Surfer', 'Human Torch', 'The Thing', 'Mister Fantastic|mr fantastic', 'Invisible Woman', 'Ghost Rider',
    ],
    ['Squirrel Girl', 'Matter-Eater Lad']),

  q('car-brand', 'Name a car brand', 'brands', 4,
    ['Toyota', 'Ford', 'BMW'],
    [
      'Mercedes|mercedes benz|merc|benz', 'Audi', 'Honda', 'Volkswagen|vw', 'Tesla', 'Nissan', 'Ferrari', 'Porsche',
      'Lamborghini|lambo', 'Chevrolet|chevy', 'Hyundai', 'Kia', 'Jaguar', 'Land Rover|range rover', 'Volvo', 'Mazda',
      'Peugeot', 'Fiat', 'Renault', 'Vauxhall|opel', 'Mini', 'Jeep', 'Lexus', 'Subaru', 'Rolls-Royce', 'Bentley',
      'Aston Martin', 'Skoda', 'Dodge', 'McLaren', 'Bugatti', 'Maserati', 'Citroën', 'Cadillac', 'Mitsubishi', 'Suzuki',
      'Alfa Romeo', 'Lotus', 'BYD', 'Buick',
    ],
    ['Koenigsegg', 'DeLorean']),

  q('olympic-sport', 'Name a sport in the Summer Olympics', 'sport', 4,
    [
      'Swimming',
      'Athletics|track and field|running|sprinting|marathon|long jump|high jump|javelin|hurdles|pole vault|shot put',
      'Gymnastics|trampolining',
    ],
    [
      'Cycling|bmx', 'Diving', 'Boxing', 'Rowing', 'Football|soccer', 'Basketball', 'Tennis', 'Volleyball',
      'Hockey|field hockey', 'Judo', 'Fencing', 'Archery', 'Sailing', 'Equestrian|horse riding|show jumping|dressage',
      'Triathlon', 'Weightlifting', 'Wrestling', 'Taekwondo', 'Badminton', 'Table tennis|ping pong', 'Beach volleyball',
      'Handball', 'Water polo', 'Canoeing|kayaking', 'Shooting', 'Golf', 'Rugby sevens|rugby|rugby 7s', 'Skateboarding',
      'Surfing', 'Sport climbing|climbing|rock climbing|bouldering', 'Breaking|breakdancing',
      'Modern pentathlon|pentathlon', 'Artistic swimming|synchronised swimming|synchronized swimming', 'Baseball',
    ],
    // Cricket was played at Paris 1900 and returns at LA 2028; tug of war ran 1900-1920.
    ['Cricket', 'Tug of war']),

  q('south-american-country', 'Name a country in South America', 'places', 5,
    ['Brazil', 'Argentina', 'Colombia'],
    ['Peru', 'Chile', 'Venezuela', 'Ecuador', 'Bolivia', 'Uruguay', 'Paraguay', 'Guyana'],
    // The smallest country in South America, and Dutch-speaking.
    ['Suriname|surinam']),

  q('weasley', 'Name a member of the Weasley family', 'entertainment', 5,
    ['Ron|ronald', 'Ginny|ginevra', 'Fred'],
    ['George', 'Percy', 'Bill|william', 'Charlie|charles', 'Molly', 'Arthur', 'Fleur|fleur delacour', 'Rose', 'Hugo'],
    // Victoire is Bill and Fleur's daughter; Bilius is Arthur's brother (Ron's middle name).
    ['Victoire', 'Bilius|uncle bilius']),

  // ---------------------------------------------------------------- Day 3
  q('colour', 'Name a colour', 'everyday', 1,
    ['Red', 'Blue', 'Green'],
    [
      'Yellow', 'Purple', 'Orange', 'Pink', 'Black', 'White', 'Brown', 'Grey|gray', 'Silver', 'Gold', 'Navy|navy blue',
      'Turquoise', 'Violet', 'Indigo', 'Maroon', 'Beige', 'Lilac', 'Teal', 'Cream', 'Lime', 'Lavender', 'Magenta',
      'Crimson', 'Burgundy', 'Scarlet', 'Cyan', 'Peach', 'Olive', 'Coral', 'Aqua', 'Khaki', 'Tan', 'Ivory', 'Mauve',
      'Bronze', 'Amber',
    ],
    ['Cerulean', 'Puce']),

  q('vegetable', 'Name a vegetable', 'food', 1,
    ['Carrot', 'Broccoli|calabrese', 'Potato|spud'],
    [
      'Peas', 'Onion', 'Cabbage', 'Lettuce', 'Cauliflower', 'Sweetcorn|corn|maize', 'Cucumber',
      'Pepper|bell pepper|capsicum', 'Spinach', 'Tomato', 'Mushroom', 'Green beans|string beans|runner beans|french beans',
      'Brussels sprouts|brussel sprouts|sprouts', 'Celery', 'Courgette|zucchini', 'Leek', 'Parsnip', 'Sweet potato',
      'Aubergine|eggplant', 'Kale', 'Asparagus', 'Beetroot|beet', 'Garlic', 'Pumpkin', 'Radish', 'Turnip',
      'Butternut squash|squash', 'Spring onion|scallion|green onion', 'Swede|rutabaga', 'Artichoke', 'Bok choy|pak choi',
      'Okra',
    ],
    ['Kohlrabi', 'Romanesco']),

  q('sea-creature', 'Name an animal that lives in the sea', 'nature', 2,
    ['Shark', 'Dolphin', 'Whale'],
    [
      'Octopus', 'Jellyfish', 'Fish', 'Seal', 'Crab', 'Starfish|sea star', 'Turtle|sea turtle', 'Squid',
      'Stingray|ray|manta ray', 'Lobster', 'Seahorse', 'Orca|killer whale', 'Shrimp|prawn', 'Clownfish', 'Eel|moray eel',
      'Sea lion', 'Walrus', 'Penguin', 'Tuna', 'Swordfish', 'Narwhal', 'Sea otter|otter', 'Manatee|sea cow|dugong',
      'Pufferfish|blowfish', 'Sea urchin', 'Coral', 'Oyster', 'Clam', 'Mussel', 'Cod', 'Plankton', 'Krill', 'Marlin',
      'Sea anemone|anemone', 'Barracuda',
    ],
    ['Sea pig', 'Blobfish']),

  q('instrument', 'Name a musical instrument', 'entertainment', 2,
    ['Guitar', 'Piano', 'Drums|drum kit'],
    [
      'Violin|fiddle', 'Flute', 'Trumpet', 'Saxophone|sax', 'Cello', 'Clarinet', 'Keyboard|synthesizer|synth',
      'Bass guitar|bass', 'Harp', 'Trombone', 'Ukulele', 'Recorder', 'Harmonica', 'Triangle', 'Tuba', 'Xylophone',
      'Tambourine', 'Banjo', 'Accordion', 'Organ', 'Oboe', 'Double bass|upright bass|contrabass', 'French horn|horn',
      'Viola', 'Bagpipes', 'Bongos', 'Cymbals', 'Maracas', 'Mandolin', 'Bassoon', 'Glockenspiel', 'Kazoo', 'Didgeridoo',
      'Sitar', 'Piccolo', 'Harpsichord', 'Steel drum|steel pan', 'Lute',
    ],
    ['Theremin', 'Hurdy-gurdy']),

  q('social-media-app', 'Name a social media app', 'brands', 3,
    ['Instagram|insta|ig', 'TikTok|tik tok', 'Facebook|fb'],
    [
      'Twitter|x', 'Snapchat|snap', 'YouTube', 'WhatsApp', 'Reddit', 'Pinterest', 'LinkedIn', 'Discord', 'Threads',
      'Twitch', 'Telegram', 'BeReal|be real', 'Messenger|facebook messenger', 'Tumblr', 'Bluesky', 'WeChat', 'Vine',
      'Myspace', 'Signal', 'Quora', 'Clubhouse', 'Mastodon', 'Truth Social', 'Weibo', 'Flickr', 'Viber', 'Kik', 'Line',
      'Lemon8', 'Nextdoor', 'Douyin', 'VK',
    ],
    ['Bebo', 'Habbo|habbo hotel']),

  q('capital-city', 'Name a capital city', 'places', 3,
    ['London', 'Paris', 'Rome'],
    [
      'Washington DC|washington|dc', 'Tokyo', 'Berlin', 'Madrid', 'Dublin', 'Edinburgh', 'Moscow', 'Beijing|peking',
      'Amsterdam', 'Cardiff', 'Canberra', 'Ottawa', 'Athens', 'Lisbon', 'Brussels', 'Vienna', 'Cairo', 'Belfast',
      'New Delhi|delhi', 'Mexico City', 'Buenos Aires', 'Seoul', 'Bangkok', 'Oslo', 'Stockholm', 'Copenhagen', 'Prague',
      'Warsaw', 'Budapest', 'Helsinki', 'Wellington', 'Reykjavik', 'Nairobi', 'Ankara', 'Bern', 'Havana', 'Lima',
      'Brasília', 'Jakarta', 'Manila',
    ],
    ['Ouagadougou', 'Ulaanbaatar|ulan bator']),

  q('board-game', 'Name a board game', 'entertainment', 4,
    ['Monopoly', 'Chess', 'Scrabble'],
    [
      'Cluedo|clue', 'Snakes and Ladders|chutes and ladders', 'Checkers|draughts', 'Connect 4|connect four', 'Risk',
      'Trivial Pursuit', 'Game of Life|life', 'Guess Who?', 'Battleship', 'Operation', 'Catan|settlers of catan',
      'Backgammon', 'Ludo|parcheesi|pachisi', 'Pictionary', 'Sorry!', 'Mouse Trap', 'Ticket to Ride',
      'Candy Land|candyland', 'Hungry Hungry Hippos', 'Go', 'Othello|reversi', 'Pandemic', 'Carcassonne', 'Articulate',
      'Stratego', 'Mastermind', 'Chinese checkers', 'Cranium', 'Mancala',
    ],
    ['Senet', 'Royal Game of Ur|game of ur']),

  q('breakfast-cereal', 'Name a breakfast cereal', 'brands', 4,
    ['Cornflakes|corn flakes', 'Cheerios|honey nut cheerios', 'Frosties|frosted flakes'],
    [
      'Rice Krispies|rice bubbles', 'Weetabix', 'Coco Pops|cocoa krispies', 'Special K', 'Shreddies',
      'Porridge|oatmeal|oats', 'Lucky Charms', 'Froot Loops|fruit loops', 'Cinnamon Toast Crunch|curiously cinnamon',
      'Crunchy Nut|crunchy nut cornflakes', 'Shredded Wheat', 'Bran Flakes', 'Granola', 'Muesli', 'Cocoa Puffs',
      "Cap'n Crunch|captain crunch", 'Golden Grahams', 'Honey Monster Puffs|sugar puffs', 'Cookie Crisp', 'Raisin Bran',
      'Krave', 'Alpen', 'Ready Brek', 'Corn Pops', 'Apple Jacks', 'Honey Bunches of Oats', 'Chex', 'Trix',
      "Fruit 'n Fibre|fruit and fibre", 'Wheaties', 'Kix', 'Grape-Nuts',
    ],
    ["Oreo O's", 'Golden Nuggets']),

  q('currency', 'Name a currency', 'places', 5,
    ['Dollar', 'Euro', 'Pound|pound sterling|sterling|quid'],
    [
      'Yen', 'Rupee', 'Franc|swiss franc', 'Peso', 'Yuan|renminbi|rmb', 'Rouble|ruble', 'Krona|krone|kroner|kronor',
      'Won', 'Real|brazilian real', 'Rand', 'Lira', 'Dinar',
    ],
    ['Zloty', 'Ngultrum']),

  q('shakespeare-play', 'Name a play by Shakespeare', 'entertainment', 5,
    ['Romeo and Juliet|romeo & juliet', 'Hamlet', 'Macbeth'],
    [
      'Othello', 'King Lear', "A Midsummer Night's Dream", 'Julius Caesar', 'The Tempest', 'Twelfth Night',
      'Much Ado About Nothing', 'The Merchant of Venice', 'The Taming of the Shrew', 'As You Like It', 'Richard III',
      'Henry V',
    ],
    ['Titus Andronicus', 'Coriolanus']),

  // ---------------------------------------------------------------- Endless only
  q('kitchen-item', 'Name something you find in a kitchen', 'everyday', 1,
    ['Fridge|refrigerator', 'Oven|cooker|stove', 'Sink'],
    [
      'Kettle', 'Microwave', 'Toaster', 'Knife', 'Table', 'Dishwasher', 'Fork', 'Spoon', 'Plate', 'Freezer',
      'Pan|frying pan|saucepan', 'Cupboard|cabinet', 'Bowl', 'Cup|mug', 'Bin|trash can|rubbish bin', 'Chair',
      'Washing machine', 'Tap|faucet', 'Glass', 'Blender', 'Hob|stovetop', 'Air fryer', 'Coffee machine',
      'Chopping board|cutting board', 'Tea towel', 'Kitchen roll|paper towel', 'Spatula', 'Whisk', 'Sponge',
      'Oven gloves', 'Bread bin', 'Colander', 'Grater', 'Rolling pin', 'Apron',
    ],
    ['Spurtle', 'Mezzaluna']),

  q('body-part', 'Name a part of the body', 'everyday', 1,
    ['Head', 'Arm', 'Leg'],
    [
      'Hand', 'Foot', 'Eye', 'Nose', 'Mouth', 'Ear', 'Finger', 'Toe', 'Knee', 'Heart', 'Elbow', 'Brain',
      'Stomach|belly|tummy', 'Shoulder', 'Neck', 'Back', 'Hair', 'Teeth|tooth', 'Chest', 'Lungs', 'Thumb', 'Skin',
      'Liver', 'Wrist', 'Ankle', 'Hip', 'Chin', 'Lips', 'Tongue', 'Bum|bottom|buttocks|butt', 'Kidney', 'Eyebrow',
      'Cheek', 'Forehead', 'Knuckle', 'Nail|fingernail', 'Heel', 'Thigh', 'Shin',
    ],
    ['Philtrum', 'Uvula']),

  q('school-subject', 'Name a school subject', 'everyday', 1,
    ['Maths|math|mathematics', 'English', 'Science'],
    [
      'History', 'Geography', 'Art', 'PE|physical education|gym', 'Music', 'French', 'Spanish', 'Biology', 'Chemistry',
      'Physics', 'Computing|computer science|ict|it', 'Drama', 'RE|religious education|religious studies',
      'German', 'Design and Technology|dt|d&t', 'Food technology|home economics|cooking', 'Psychology',
      'Business studies|business', 'Economics', 'Citizenship|pshe', 'Sociology', 'Latin', 'Media studies', 'Dance',
      'Further maths', 'Politics', 'Philosophy', 'Law', 'Textiles', 'Statistics', 'Mandarin|chinese', 'Italian',
      'Classics', 'Astronomy', 'Engineering',
    ],
    ['Archaeology|archeology', 'Ancient Greek']),

  q('shape', 'Name a shape', 'everyday', 2,
    ['Circle', 'Square', 'Triangle'],
    [
      'Rectangle', 'Star', 'Oval', 'Heart', 'Diamond', 'Hexagon', 'Pentagon', 'Octagon', 'Rhombus', 'Cube', 'Sphere',
      'Pyramid', 'Cylinder', 'Cone', 'Trapezium|trapezoid', 'Parallelogram', 'Kite', 'Semicircle', 'Crescent', 'Cuboid',
      'Ellipse', 'Heptagon', 'Prism', 'Arrow', 'Cross', 'Decagon', 'Nonagon',
    ],
    ['Squircle', 'Dodecahedron']),

  q('vehicle', 'Name a type of vehicle', 'everyday', 1,
    ['Car', 'Bus', 'Train'],
    [
      'Bike|bicycle', 'Lorry|truck', 'Plane|aeroplane|airplane', 'Motorbike|motorcycle', 'Van', 'Boat', 'Taxi|cab',
      'Helicopter', 'Tram', 'Ship', 'Scooter', 'Tractor', 'Ambulance', 'Fire engine|fire truck', 'Police car', 'Coach',
      'Submarine', 'Tank', 'Rocket', 'Jeep', 'Caravan', 'Skateboard', 'Hot air balloon', 'Ferry', 'Yacht', 'Canoe',
      'Digger|excavator', 'Bulldozer', 'Limousine|limo', 'Quad bike', 'Hovercraft', 'Golf cart', 'Rickshaw|tuk tuk',
      'Segway', 'Spaceship|space shuttle',
    ],
    ['Zamboni|ice resurfacer', 'Penny-farthing']),

  q('bathroom-item', 'Name something you find in a bathroom', 'everyday', 2,
    ['Toilet|loo', 'Bath|bathtub', 'Shower'],
    [
      'Sink|basin|washbasin', 'Toothbrush', 'Towel', 'Toothpaste', 'Mirror', 'Soap', 'Shampoo',
      'Toilet paper|toilet roll|loo roll', 'Bath mat', 'Shower gel|body wash', 'Conditioner', 'Razor', 'Hairdryer',
      'Hairbrush', 'Comb', 'Deodorant', 'Bin', 'Scales', 'Bubble bath', 'Toilet brush', 'Plunger', 'Mouthwash',
      'Floss|dental floss', 'Hand wash', 'Sponge', 'Cotton buds|q tips', 'Medicine cabinet', 'Rubber duck', 'Tap',
      'Moisturiser|moisturizer',
    ],
    ['Bidet', 'Loofah']),

  q('pencil-case', 'Name something you keep in a pencil case', 'everyday', 2,
    ['Pencil', 'Pen', 'Rubber|eraser'],
    [
      'Ruler', 'Sharpener|pencil sharpener', 'Glue stick|glue', 'Highlighter', 'Felt tips|felt tip pens|markers',
      'Colouring pencils|colored pencils', 'Calculator', 'Scissors', 'Crayons', 'Protractor', 'Compass',
      'Tippex|tipp ex|correction fluid|correction tape', 'Gel pen', 'Biro|ballpoint pen', 'Mechanical pencil|propelling pencil',
      'Fountain pen', 'Sticky notes|post it notes|post its', 'Fineliner', 'Paper clips', 'Sellotape|tape|scotch tape',
      'Pencil lead|lead', 'Set square', 'Whiteboard pen', 'Ink cartridge', 'Chalk', 'USB stick|memory stick',
      'Stapler', 'Pencil grip',
    ],
    ['Slide rule', 'French curve']),

  q('beach-item', 'Name something you take to the beach', 'everyday', 2,
    ['Towel|beach towel', 'Sun cream|suncream|sunscreen|sun lotion|sunblock', 'Sunglasses|shades'],
    [
      'Bucket and spade|bucket|spade', 'Swimsuit|swimming costume|bathing suit|swimmers|cozzie',
      'Umbrella|parasol|beach umbrella', 'Hat|sun hat', 'Ball|beach ball', 'Food|snacks|picnic', 'Water|drink',
      'Book', 'Chair|deckchair|beach chair', 'Flip flops|sandals', 'Bikini', 'Phone', 'Speaker', 'Bag|beach bag',
      'Frisbee', 'Kite', 'Windbreak', 'Cool box|cooler', 'Lilo|airbed|inflatable', 'Bodyboard|boogie board',
      'Rubber ring|swim ring', 'Goggles', 'Snorkel', 'Surfboard', 'Camera', 'Wetsuit', 'Magazine', 'Money|wallet',
    ],
    ['Metal detector', 'Crabbing line|crab line']),

  q('chemical-element', 'Name a chemical element', 'everyday', 3,
    ['Oxygen', 'Hydrogen', 'Carbon'],
    [
      'Gold', 'Iron', 'Nitrogen', 'Helium', 'Silver', 'Copper', 'Sodium', 'Calcium', 'Lead', 'Neon', 'Uranium',
      'Chlorine', 'Potassium', 'Aluminium|aluminum', 'Magnesium', 'Zinc', 'Mercury', 'Platinum', 'Lithium',
      'Sulfur|sulphur', 'Tin', 'Plutonium', 'Silicon', 'Phosphorus', 'Argon', 'Nickel', 'Titanium', 'Fluorine', 'Cobalt',
      'Radon', 'Iodine', 'Chromium', 'Tungsten', 'Krypton', 'Boron', 'Radium', 'Arsenic', 'Xenon',
    ],
    ['Einsteinium', 'Ytterbium']),

  q('shoe-type', 'Name a type of shoe', 'everyday', 3,
    ['Trainers|sneakers|running shoes', 'Boots', 'Heels|high heels|stilettos'],
    [
      'Sandals', 'Flip flops|thongs', 'Slippers', 'Crocs', 'Wellies|wellington boots|wellingtons|rain boots', 'Loafers',
      'Football boots|cleats|studs', 'Converse', 'Doc Martens|dr martens|docs', 'Uggs|ugg boots', 'Slides|sliders',
      'Ballet flats|flats|pumps', 'Brogues', 'Vans', 'Clogs', 'Plimsolls', 'Hiking boots|walking boots', 'Chelsea boots',
      'Wedges', 'Platforms|platform shoes', 'Moccasins', 'Espadrilles', 'Mules', 'Oxfords', 'Ballet shoes', 'Tap shoes',
      'Ice skates', 'Roller skates', 'Snow boots', 'Deck shoes|boat shoes', 'Court shoes', 'Kitten heels',
      'Bowling shoes', 'Gladiator sandals',
    ],
    ['Geta', 'Winklepickers|winkle pickers']),

  q('sandwich-filling', 'Name a sandwich filling', 'food', 2,
    ['Ham', 'Cheese', 'Chicken'],
    [
      'Tuna|tuna mayo', 'Egg|egg mayo|egg mayonnaise', 'Bacon', 'Peanut butter', 'Jam|jelly', 'Turkey', 'Lettuce',
      'Tomato', 'Cucumber', 'Prawn|prawn mayo|prawn cocktail', 'Salmon|smoked salmon', 'Beef|roast beef', 'Sausage',
      'Pickle|branston', 'Coronation chicken', 'Nutella', 'Avocado', 'Salami', 'Hummus|houmous', 'Mayonnaise|mayo',
      'Chips|chip butty', 'Fish finger', 'Crisps', 'Marmite', 'Banana', 'Pastrami', 'Meatball', 'Falafel', 'Mozzarella',
      'Pulled pork', 'Brie',
    ],
    ['Marshmallow fluff|fluff|fluffernutter', 'Spam']),

  q('ice-cream-flavour', 'Name a flavour of ice cream', 'food', 2,
    ['Vanilla', 'Chocolate', 'Strawberry'],
    [
      'Mint choc chip|mint chocolate chip|mint', 'Cookie dough', 'Salted caramel|caramel', 'Cookies and cream|oreo',
      'Rum and raisin', 'Pistachio', 'Raspberry ripple|raspberry', 'Coffee', 'Banana', 'Neapolitan', 'Rocky road',
      'Honeycomb', 'Toffee|butterscotch', 'Lemon', 'Mango', 'Coconut', 'Bubblegum', 'Chocolate chip', 'Butter pecan',
      'Hazelnut', 'Cherry', 'Matcha|green tea', 'Tutti frutti', 'Peanut butter', 'Birthday cake', 'Stracciatella',
      'Peach', 'Blueberry',
    ],
    ['Garlic', 'Black sesame']),

  q('dessert', 'Name a dessert', 'food', 2,
    ['Ice cream', 'Cake|chocolate cake', 'Cheesecake'],
    [
      'Brownie', 'Apple pie', 'Trifle', 'Crumble|apple crumble', 'Sticky toffee pudding', 'Tiramisu', 'Pavlova',
      'Banoffee pie', 'Jelly', 'Mousse|chocolate mousse', 'Crème brûlée', 'Eton mess', 'Doughnut|donut', 'Cookies',
      'Sundae', 'Pancakes', 'Waffles', 'Custard', 'Rice pudding', 'Bread and butter pudding', 'Lemon tart|tart',
      'Profiteroles', 'Fruit salad', 'Cupcake', 'Muffin', 'Panna cotta', 'Sorbet', 'Black forest gateau',
      'Key lime pie', 'Churros', 'Baklava', 'Macarons', 'Spotted dick', 'Jam roly-poly',
    ],
    ['Baked Alaska', 'Croquembouche']),

  q('breakfast-food', 'Name something people eat for breakfast', 'food', 1,
    ['Cereal', 'Toast', 'Eggs|egg'],
    [
      'Bacon', 'Porridge|oatmeal', 'Pancakes', 'Sausage', 'Beans|baked beans', 'Croissant', 'Yoghurt|yogurt', 'Fruit',
      'Full English|fry up', 'Waffles', 'Bagel', 'Banana', 'Hash browns', 'Omelette|omelet', 'Muffin', 'Granola',
      'Muesli', 'Smoothie', 'French toast', 'Avocado toast', 'Mushrooms', 'Tomatoes', 'Black pudding', 'Crumpets',
      'Pain au chocolat', 'Kippers',
    ],
    ['Shakshuka', 'Kedgeree']),

  q('crisp-flavour', 'Name a flavour of crisps', 'food', 3,
    ['Ready salted|plain|salted|salt', 'Salt and vinegar', 'Cheese and onion'],
    [
      'Prawn cocktail', 'Smoky bacon|bacon', 'Sour cream and onion|sour cream', 'Barbecue|bbq', 'Roast chicken|chicken',
      'Sweet chilli', 'Pickled onion', 'Paprika', 'Beef|roast beef', 'Salt and pepper', 'Worcester sauce', 'Marmite',
      'Cheddar', 'Flamin hot|hot and spicy', 'Jalapeño', 'Steak', 'Tomato ketchup|ketchup', 'Lamb and mint', 'Pizza',
      'Honey mustard', 'Chilli', 'Lime', 'Truffle', 'Turkey and stuffing',
    ],
    ['Haggis|haggis and black pepper', 'Pigs in blankets']),

  q('pasta-shape', 'Name a type of pasta', 'food', 3,
    ['Spaghetti', 'Penne', 'Fusilli|twists'],
    [
      'Macaroni', 'Lasagne|lasagna', 'Farfalle|bow ties|bows', 'Tagliatelle', 'Ravioli', 'Linguine', 'Tortellini',
      'Rigatoni', 'Fettuccine', 'Conchiglie|shells', 'Cannelloni', 'Gnocchi', 'Orzo', 'Pappardelle', 'Vermicelli',
      'Orecchiette', 'Angel hair|capellini', 'Ziti', 'Rotini', 'Alphabet|alphabetti|letters', 'Tortiglioni',
      'Bucatini', 'Cavatappi', 'Ditalini', 'Paccheri', 'Gemelli', 'Radiatori', 'Stelline|stars', 'Spirali',
    ],
    ['Strozzapreti|priest stranglers', 'Lumache|snails']),

  q('cheese', 'Name a type of cheese', 'food', 3,
    ['Cheddar', 'Mozzarella', 'Brie'],
    [
      'Parmesan|parmigiano|parmigiano reggiano', 'Feta', 'Stilton', 'Camembert', 'Gouda', 'Halloumi', 'Edam',
      'Goats cheese|chevre', 'Swiss|emmental|emmentaler', 'Red Leicester', 'Wensleydale', 'Blue cheese',
      'Cream cheese|philadelphia', 'Gorgonzola', 'Ricotta', 'Mascarpone', 'Cottage cheese', 'Babybel', 'Roquefort',
      'Gruyère', 'Manchego', 'Paneer', 'Double Gloucester', 'Monterey Jack', 'Pecorino', 'Burrata', 'Provolone',
      'Lancashire', 'Dairylea', 'American cheese', 'Jarlsberg', 'Havarti', 'Comté',
    ],
    ['Stinking Bishop', 'Casu marzu']),

  q('herb-spice', 'Name a herb or spice', 'food', 3,
    ['Basil', 'Pepper|black pepper', 'Cinnamon'],
    [
      'Oregano', 'Paprika', 'Rosemary', 'Thyme', 'Parsley', 'Mint', 'Coriander|cilantro', 'Ginger',
      'Chilli|chili|chilli powder|cayenne', 'Garlic', 'Turmeric', 'Cumin', 'Nutmeg', 'Sage', 'Curry powder', 'Dill',
      'Bay leaf|bay leaves', 'Chives', 'Cloves', 'Saffron', 'Cardamom', 'Vanilla', 'Star anise', 'Tarragon',
      'Garam masala', 'Allspice', 'Fennel', 'Mustard seed|mustard', 'Lemongrass', 'Sumac', 'Marjoram', 'Fenugreek',
      'Caraway',
    ],
    ['Asafoetida|hing', 'Grains of paradise']),

  q('bakery-item', 'Name something you can buy at a bakery', 'food', 2,
    ['Bread', 'Cake', 'Doughnut|donut'],
    [
      'Croissant', 'Sausage roll', 'Cookie|biscuit', 'Muffin', 'Cupcake', 'Pasty|cornish pasty', 'Baguette', 'Scone',
      'Pie', 'Brownie', 'Bagel', 'Pain au chocolat', 'Cinnamon roll|cinnamon bun', 'Roll|bread roll', 'Eclair',
      'Steak bake', 'Bun|iced bun', 'Sourdough', 'Danish|danish pastry', 'Flapjack', 'Tart', 'Pretzel',
      'Gingerbread man|gingerbread', 'Victoria sponge', 'Macaron', 'Crumpet', 'Shortbread', 'Custard tart',
      'Bakewell tart', 'Teacake', 'Brioche', 'Focaccia', 'Ciabatta', 'Chelsea bun', 'Pork pie',
    ],
    ['Kouign-amann', 'Cronut']),

  q('supermarket', 'Name a supermarket', 'brands', 2,
    ["Tesco", "Sainsbury's", 'Asda'],
    [
      'Aldi', 'Lidl', 'Morrisons', 'Waitrose', 'Co-op', 'M&S|marks and spencer', 'Iceland', 'Walmart', 'Costco',
      'Target', 'Ocado', 'Whole Foods', 'Spar', "Trader Joe's", 'Kroger', 'Farmfoods', 'Londis', 'Booths', 'Budgens',
      'Costcutter', 'Carrefour', 'Publix', 'Safeway', 'Woolworths', 'Coles', 'Dunnes Stores', 'SuperValu',
      'Albert Heijn', 'Netto', 'Wegmans', 'Food Lion',
    ],
    ['Piggly Wiggly', 'Kwik Save']),

  q('clothing-brand', 'Name a clothing brand', 'brands', 3,
    ['Nike', 'Adidas', 'Gucci'],
    [
      'Zara', 'H&M|h and m', 'Primark', 'Puma', "Levi's", 'Louis Vuitton|lv', 'Prada', 'Chanel', 'Ralph Lauren',
      'Calvin Klein', 'Tommy Hilfiger', 'Gap', 'The North Face', 'Under Armour', 'Uniqlo', 'Lacoste', 'Shein',
      'Next', 'Versace', 'Burberry', 'New Balance', 'Superdry', 'River Island', 'Reebok', 'Hollister', 'Dior',
      'Armani', 'Balenciaga', 'Supreme', 'Abercrombie & Fitch|abercrombie', 'Fila', 'Champion', 'Stone Island',
      'Patagonia', 'Fred Perry', 'Off-White', 'Boohoo', 'ASOS',
    ],
    ['Le Coq Sportif', 'Kappa']),

  q('tech-company', 'Name a tech company', 'brands', 3,
    ['Apple', 'Google', 'Microsoft'],
    [
      'Samsung', 'Amazon', 'Meta|facebook', 'Tesla', 'Sony', 'Netflix', 'Nvidia', 'Intel', 'IBM', 'Dell',
      'HP|hewlett packard', 'Huawei', 'OpenAI', 'Spotify', 'Nintendo', 'Uber', 'Lenovo', 'Xiaomi', 'Oracle', 'Adobe',
      'TikTok|bytedance', 'AMD', 'Cisco', 'LG', 'Asus', 'Acer', 'Panasonic', 'PayPal', 'eBay', 'Dyson', 'Airbnb',
      'Snap|snapchat', 'Anthropic', 'Salesforce', 'Alibaba', 'Tencent', 'Qualcomm', 'Philips', 'Toshiba',
    ],
    ['Atari', 'Commodore']),

  q('video-game', 'Name a video game', 'entertainment', 2,
    ['Minecraft', 'Fortnite', 'Super Mario|mario|super mario bros'],
    [
      'Call of Duty|cod', 'FIFA|ea fc|ea sports fc', 'Grand Theft Auto|gta', 'Mario Kart', 'Pokémon|pokemon go',
      'Roblox', 'Tetris', 'Pac-Man', 'Sonic|sonic the hedgehog', 'The Legend of Zelda|zelda', 'Among Us',
      'The Sims', 'Animal Crossing', 'Candy Crush', 'Halo', 'Rocket League', 'Overwatch',
      'League of Legends|lol', 'Apex Legends', 'Space Invaders', 'Street Fighter', 'Red Dead Redemption', 'Tekken',
      "Assassin's Creed", 'Fall Guys', 'Angry Birds', 'Subway Surfers', 'Clash of Clans', 'Super Smash Bros|smash bros',
      'The Last of Us', 'God of War', 'Elden Ring', 'Donkey Kong', 'Stardew Valley', 'Splatoon', 'Valorant',
      'Counter-Strike|csgo', 'Doom', 'Pong',
    ],
    ['Katamari Damacy|katamari', 'Goat Simulator']),

  q('cartoon-character', 'Name a cartoon character', 'entertainment', 2,
    ['Mickey Mouse|mickey', 'SpongeBob|spongebob squarepants', 'Bugs Bunny'],
    [
      'Homer Simpson|homer', 'Bart Simpson|bart', 'Scooby-Doo|scooby', 'Tom|tom cat', 'Jerry', 'Peppa Pig|peppa',
      'Donald Duck', 'Garfield', 'Shrek', 'Pikachu', 'Snoopy', 'Bluey', 'Popeye', 'Goofy', 'Daffy Duck', 'Tweety',
      'Minnie Mouse', 'Patrick Star|patrick', 'Winnie the Pooh|pooh', 'Fred Flintstone', 'Pink Panther', 'Road Runner',
      'Wile E. Coyote', 'Marge Simpson', 'Lisa Simpson', 'Stewie Griffin|stewie', 'Peter Griffin', 'Shaggy',
      'Sylvester', 'Porky Pig', 'Taz|tasmanian devil', 'Dora|dora the explorer', 'Ben 10', 'Wallace', 'Gromit',
      'Woody Woodpecker', 'Betty Boop',
    ],
    ['Gertie the Dinosaur|gertie', 'Felix the Cat|felix']),

  q('card-game', 'Name a card game', 'entertainment', 3,
    ['Uno', "Poker|texas hold em", 'Snap'],
    [
      'Blackjack|pontoon|twenty one', 'Go Fish', 'Solitaire|patience|klondike', 'Rummy|gin rummy', 'Bridge',
      'Old Maid', 'Crazy Eights|switch', 'Cheat|i doubt it', 'Top Trumps', 'Happy Families', 'Pairs|memory|pelmanism',
      'Hearts', 'Spades', 'Whist', 'Pokémon cards|pokemon tcg', 'Magic: The Gathering|magic', 'Yu-Gi-Oh!',
      'Exploding Kittens', 'Cribbage', 'Canasta', 'Baccarat', 'Speed|spit', 'President', 'Spoons', 'Slapjack',
      'Beggar My Neighbour', 'War', 'Racing Demon', 'Euchre', 'Newmarket',
    ],
    ['Mao', 'French Tarot|tarot']),

  q('singer', 'Name a famous singer', 'people', 2,
    ['Taylor Swift', 'Beyoncé', 'Michael Jackson'],
    [
      'Ed Sheeran', 'Adele', 'Elvis Presley|elvis', 'Ariana Grande', 'Billie Eilish', 'Rihanna', 'Lady Gaga', 'Madonna',
      'Justin Bieber', 'Harry Styles', 'Freddie Mercury', 'Elton John', 'Whitney Houston', 'Bruno Mars', 'Drake',
      'Dua Lipa', 'Katy Perry', 'Sabrina Carpenter', 'Olivia Rodrigo', 'Frank Sinatra', 'Mariah Carey', 'Shakira',
      'The Weeknd', 'Dolly Parton', 'Celine Dion', 'David Bowie', 'Prince', 'John Lennon', 'Bob Marley', 'Amy Winehouse',
      'Stormzy', 'Lewis Capaldi', 'Sam Smith', 'Miley Cyrus', 'Selena Gomez', 'Kylie Minogue', 'Stevie Wonder',
      'Bob Dylan', 'Aretha Franklin', 'Tom Jones',
    ],
    ['Hatsune Miku|miku', 'Luciano Pavarotti|pavarotti']),

  q('scientist', 'Name a famous scientist', 'people', 3,
    ['Albert Einstein|einstein', 'Isaac Newton|newton', 'Marie Curie|curie'],
    [
      'Charles Darwin|darwin', 'Stephen Hawking|hawking', 'Nikola Tesla|tesla', 'Thomas Edison|edison',
      'Galileo|galileo galilei', 'Alexander Fleming|fleming', 'Ada Lovelace|lovelace', 'Alan Turing|turing',
      'Leonardo da Vinci|da vinci', 'Rosalind Franklin', 'Louis Pasteur|pasteur', 'Brian Cox', 'Archimedes',
      'Aristotle', 'Copernicus|nicolaus copernicus', 'David Attenborough|attenborough', 'Robert Oppenheimer|oppenheimer',
      'Richard Feynman|feynman', 'Neil deGrasse Tyson', 'Jane Goodall', 'Michael Faraday|faraday', 'Niels Bohr|bohr',
      'Gregor Mendel|mendel', 'Johannes Kepler|kepler', 'Carl Sagan|sagan', 'Pythagoras', 'Dmitri Mendeleev|mendeleev',
      'Ernest Rutherford|rutherford', 'Francis Crick|crick', 'James Watson', 'Edward Jenner|jenner', 'Max Planck|planck',
      'Robert Hooke|hooke', 'Alessandro Volta|volta', 'Bill Nye',
    ],
    // Brian May, Queen's guitarist, has a PhD in astrophysics.
    ['Brian May', 'Hypatia']),

  q('painter', 'Name a famous painter', 'people', 4,
    ['Pablo Picasso|picasso', 'Vincent van Gogh|van gogh', 'Leonardo da Vinci|leonardo|da vinci'],
    [
      'Claude Monet|monet', 'Michelangelo', 'Rembrandt', 'Salvador Dalí|dali', 'Andy Warhol|warhol', 'Frida Kahlo|kahlo',
      'Banksy', 'Bob Ross', 'Raphael', 'Edvard Munch|munch', 'Henri Matisse|matisse', 'J. M. W. Turner|turner',
      'John Constable|constable', 'Gustav Klimt|klimt', 'Johannes Vermeer|vermeer', 'Jackson Pollock|pollock',
      'Paul Cézanne|cezanne', 'Edgar Degas|degas', 'Pierre-Auguste Renoir|renoir', 'L. S. Lowry|lowry',
      'David Hockney|hockney', 'Caravaggio', 'Botticelli', "Georgia O'Keeffe", 'Wassily Kandinsky|kandinsky',
      'Paul Gauguin|gauguin', 'Roy Lichtenstein|lichtenstein', 'Mark Rothko|rothko', 'René Magritte|magritte',
      'Jean-Michel Basquiat|basquiat', 'Francis Bacon', 'Thomas Gainsborough|gainsborough', 'Hieronymus Bosch|bosch',
      'Titian', 'Francisco Goya|goya', 'Edward Hopper|hopper',
    ],
    // Both are keen, exhibited painters.
    ['Winston Churchill|churchill', 'George W. Bush|george bush']),

  q('footballer', 'Name a famous footballer', 'sport', 3,
    ['Messi|lionel messi|leo messi', 'Ronaldo|cristiano ronaldo|cristiano|cr7', 'Mbappé|kylian mbappe'],
    [
      'Haaland|erling haaland', 'Neymar', 'Harry Kane|kane', 'Pelé', 'Mohamed Salah|salah|mo salah',
      'David Beckham|beckham', 'Maradona|diego maradona', 'Jude Bellingham|bellingham', 'Bukayo Saka|saka',
      'Lamine Yamal|yamal', 'Wayne Rooney|rooney', 'Marcus Rashford|rashford', 'Zinedine Zidane|zidane',
      'Kevin De Bruyne|de bruyne', 'Cole Palmer|palmer', 'Vinícius Júnior|vinicius|vini jr', 'Ronaldinho',
      'Thierry Henry|henry', 'Robert Lewandowski|lewandowski', 'Luka Modrić|modric', 'Steven Gerrard|gerrard',
      'Zlatan Ibrahimović|zlatan|ibrahimovic', 'Phil Foden|foden', 'Son Heung-min|son', 'Virgil van Dijk|van dijk',
      'Johan Cruyff|cruyff', 'Alan Shearer|shearer', 'Gary Lineker|lineker', 'Kaká', 'Paul Pogba|pogba',
      'Antoine Griezmann|griezmann', 'Bobby Charlton', 'George Best', 'Alexia Putellas|putellas',
      'Alessia Russo|russo', 'Megan Rapinoe|rapinoe', 'Mary Earps|earps',
    ],
    ['Sócrates', 'Garrincha']),

  q('premier-league-club', 'Name a club that has played in the Premier League', 'sport', 3,
    ['Manchester United|man utd|man united|mufc', 'Liverpool', 'Arsenal'],
    [
      'Chelsea', 'Manchester City|man city|mcfc', 'Tottenham Hotspur|tottenham|spurs', 'Newcastle United|newcastle',
      'Aston Villa|villa', 'West Ham United|west ham', 'Everton', 'Leeds United|leeds', 'Leicester City|leicester',
      'Brighton|brighton and hove albion', 'Wolves|wolverhampton wanderers|wolverhampton',
      'Nottingham Forest|forest|notts forest', 'Crystal Palace|palace', 'Fulham', 'Brentford',
      'Bournemouth|afc bournemouth', 'Southampton', 'Sunderland', 'Burnley', 'Ipswich Town|ipswich', 'Sheffield United',
      'Watford', 'Norwich City|norwich', 'Blackburn Rovers|blackburn', 'Middlesbrough|boro', 'Stoke City|stoke',
      'West Bromwich Albion|west brom|wba', 'Bolton Wanderers|bolton', 'Swansea City|swansea', 'Cardiff City|cardiff',
      'Hull City|hull', 'QPR|queens park rangers', 'Wigan Athletic|wigan', 'Portsmouth', 'Birmingham City|birmingham',
      'Derby County|derby', 'Reading',
    ],
    // One Premier League season each: Swindon 1993-94, Blackpool 2010-11.
    ['Swindon Town|swindon', 'Blackpool']),

  q('martial-art', 'Name a martial art', 'sport', 4,
    ['Karate', 'Kung fu', 'Judo'],
    [
      'Taekwondo|tae kwon do', 'Boxing', 'Jiu-jitsu|jujitsu|brazilian jiu jitsu|bjj', 'Kickboxing',
      'Muay Thai|thai boxing', 'MMA|mixed martial arts', 'Wrestling', 'Aikido', 'Krav Maga', 'Tai chi', 'Kendo',
      'Capoeira', 'Sumo', 'Fencing', 'Wing Chun', 'Ninjutsu', 'Sambo', 'Hapkido', 'Jeet Kune Do', 'Savate',
      'Escrima|eskrima|arnis', 'Silat', 'Kalaripayattu', 'Systema', 'Sanda|sanshou', 'Vovinam', 'Lethwei',
    ],
    // Bartitsu is the Victorian art Sherlock Holmes used; glima is Viking wrestling.
    ['Bartitsu', 'Glima']),

  q('insect', 'Name an insect', 'nature', 2,
    ['Bee|honeybee|bumblebee', 'Ant', 'Fly|housefly'],
    [
      'Butterfly', 'Ladybird|ladybug', 'Wasp', 'Beetle', 'Mosquito', 'Grasshopper', 'Dragonfly', 'Moth', 'Cockroach',
      'Caterpillar', 'Cricket', 'Flea', 'Stick insect', 'Praying mantis|mantis', 'Termite', 'Locust', 'Earwig',
      'Firefly|lightning bug', 'Hornet', 'Louse|lice|nits', 'Gnat|midge', 'Aphid|greenfly', 'Cicada',
      'Daddy long legs|crane fly', 'Bedbug|bed bug', 'Horsefly', 'Stag beetle', 'Dung beetle', 'Silverfish', 'Weevil',
      'Hoverfly', 'Bluebottle', 'Damselfly',
    ],
    ['Bombardier beetle', 'Water boatman']),

  q('tree', 'Name a type of tree', 'nature', 2,
    ['Oak', 'Pine', 'Maple'],
    [
      'Birch|silver birch', 'Willow|weeping willow', 'Palm|palm tree', 'Apple', 'Fir|christmas tree|douglas fir',
      'Cherry|cherry blossom', 'Ash', 'Elm', 'Beech', 'Redwood|sequoia', 'Spruce', 'Chestnut|horse chestnut|conker tree',
      'Sycamore', 'Cedar', 'Yew', 'Holly', 'Eucalyptus|gum tree', 'Poplar', 'Olive', 'Baobab', 'Lemon', 'Orange',
      'Magnolia', 'Cypress', 'Hazel', 'Rowan|mountain ash', 'Larch', 'Alder', 'Hawthorn', 'Monkey puzzle', 'Mahogany',
      'Teak', 'Banyan', 'Hornbeam', 'Lime|linden',
    ],
    ["Dragon's blood tree|dragon tree", 'Ginkgo|maidenhair tree']),

  q('flower', 'Name a flower', 'nature', 2,
    ['Rose', 'Daisy', 'Tulip'],
    [
      'Sunflower', 'Lily', 'Daffodil', 'Orchid', 'Poppy', 'Lavender', 'Carnation', 'Bluebell', 'Dandelion', 'Buttercup',
      'Violet', 'Pansy', 'Iris', 'Marigold', 'Lotus', 'Chrysanthemum', 'Hyacinth', 'Peony', 'Jasmine', 'Snowdrop',
      'Hibiscus', 'Forget-me-not', 'Geranium', 'Crocus', 'Primrose', 'Foxglove', 'Hydrangea', 'Lilac', 'Dahlia',
      'Petunia', 'Gerbera', 'Begonia', 'Freesia', 'Magnolia', 'Cornflower', 'Honeysuckle', 'Zinnia',
    ],
    ['Corpse flower|titan arum', 'Bird of paradise']),

  q('safari-animal', 'Name an animal you might see on safari', 'nature', 2,
    ['Lion', 'Elephant', 'Giraffe'],
    [
      'Zebra', 'Rhino|rhinoceros', 'Hippo|hippopotamus', 'Cheetah', 'Leopard', 'Hyena', 'Wildebeest|gnu',
      'Buffalo|cape buffalo', 'Crocodile', 'Gorilla', 'Monkey', 'Antelope', 'Gazelle', 'Warthog', 'Meerkat', 'Baboon',
      'Ostrich', 'Flamingo', 'Impala', 'Chimpanzee', 'Vulture', 'Wild dog|painted dog', 'Jackal', 'Springbok',
      'Mongoose', 'Eagle', 'Snake', 'Kudu', 'Eland', 'Oryx',
    ],
    ['Pangolin', 'Shoebill']),

  q('dinosaur', 'Name a dinosaur', 'nature', 3,
    ['T. rex|trex|tyrannosaurus|tyrannosaurus rex', 'Triceratops', 'Velociraptor|raptor'],
    [
      'Stegosaurus', 'Brachiosaurus', 'Diplodocus', 'Spinosaurus', 'Ankylosaurus', 'Brontosaurus', 'Allosaurus',
      'Iguanodon', 'Parasaurolophus', 'Apatosaurus', 'Dilophosaurus', 'Pachycephalosaurus', 'Giganotosaurus',
      'Gallimimus', 'Carnotaurus', 'Argentinosaurus', 'Compsognathus', 'Megalosaurus', 'Baryonyx', 'Oviraptor',
      'Deinonychus', 'Utahraptor', 'Archaeopteryx', 'Therizinosaurus', 'Edmontosaurus', 'Maiasaura', 'Microraptor',
      'Troodon',
    ],
    // Birds are living dinosaurs; Irritator is a real genus named in frustration.
    ['Chicken|hen', 'Irritator']),

  q('weather', 'Name a type of weather', 'nature', 2,
    ['Rain', 'Sun|sunshine|sunny', 'Snow'],
    [
      'Wind', 'Cloud|cloudy', 'Storm|thunderstorm', 'Fog', 'Hail', 'Thunder', 'Lightning', 'Sleet', 'Hurricane',
      'Tornado', 'Drizzle', 'Mist', 'Frost', 'Heatwave', 'Blizzard', 'Rainbow', 'Ice', 'Flood', 'Drought', 'Typhoon',
      'Monsoon', 'Gale', 'Breeze', 'Humidity|humid', 'Smog',
    ],
    ['Haboob', 'Graupel']),

  q('uk-city', 'Name a city in the UK', 'places', 2,
    ['London', 'Manchester', 'Birmingham'],
    [
      'Liverpool', 'Edinburgh', 'Glasgow', 'Leeds', 'Bristol', 'Cardiff', 'Newcastle', 'Sheffield', 'Belfast',
      'Nottingham', 'Oxford', 'Cambridge', 'Leicester', 'York', 'Bath', 'Brighton', 'Southampton', 'Aberdeen',
      'Coventry', 'Plymouth', 'Dundee', 'Swansea', 'Portsmouth', 'Norwich', 'Exeter', 'Derby', 'Hull|kingston upon hull',
      'Canterbury', 'Sunderland', 'Stoke|stoke on trent', 'Inverness', 'Wolverhampton', 'Lincoln', 'Durham', 'Chester',
      'Salisbury', 'Winchester', 'Preston',
    ],
    // St Davids is the UK's smallest city, Wells the smallest in England.
    ['St Davids|saint davids', 'Wells']),

  q('landmark', 'Name a famous landmark', 'places', 2,
    ['Eiffel Tower', 'Big Ben', 'Statue of Liberty'],
    [
      'Great Wall of China|great wall', 'Taj Mahal', 'Pyramids|pyramids of giza|great pyramid',
      'Colosseum|coliseum', 'Leaning Tower of Pisa|tower of pisa', 'Stonehenge', 'Sydney Opera House',
      'Buckingham Palace', 'Empire State Building', 'Golden Gate Bridge', 'Christ the Redeemer', 'Burj Khalifa',
      'Tower Bridge', 'London Eye', 'Mount Rushmore', 'Machu Picchu', 'Sagrada Família', 'Tower of London',
      'White House', 'Acropolis|parthenon', 'Petra', 'Notre-Dame', 'Arc de Triomphe', 'Kremlin', 'Sphinx|great sphinx',
      'Angkor Wat', 'Chichen Itza', 'Brandenburg Gate', 'Hollywood Sign', 'Louvre', 'The Shard', 'Edinburgh Castle',
      'Westminster Abbey', "St Paul's Cathedral", 'Space Needle', 'CN Tower', 'Neuschwanstein Castle',
      'Angel of the North', 'Blackpool Tower', 'Forbidden City',
    ],
    ['Atomium', 'Longaberger Basket Building|basket building']),

  q('language', 'Name a language', 'places', 3,
    ['English', 'Spanish', 'French'],
    [
      'German', 'Mandarin|chinese', 'Italian', 'Japanese', 'Arabic', 'Russian', 'Portuguese', 'Hindi', 'Korean',
      'Welsh', 'Dutch', 'Greek', 'Latin', 'Polish', 'Irish|irish gaelic', 'Turkish', 'Urdu', 'Swedish', 'Cantonese',
      'Bengali', 'Punjabi', 'Hebrew', 'Scottish Gaelic|gaelic', 'Swahili', 'Sign language|british sign language|bsl',
      'Norwegian', 'Danish', 'Finnish', 'Vietnamese', 'Thai', 'Tagalog|filipino', 'Persian|farsi', 'Indonesian',
      'Ukrainian', 'Afrikaans', 'Esperanto', 'Hungarian', 'Czech', 'Tamil',
    ],
    ['Klingon', 'Toki Pona']),
];

// Day schedule: each day is 10 question ids, easy to hard.
export const DAYS = [
  [
    'pizza-topping', 'farm-animal', 'fast-food-chain', 'ball-sport', 'dog-breed',
    'chocolate-bar', 'disney-film', 'euro-country', 'flightless-bird', 'santa-reindeer',
  ],
  [
    'fruit', 'clothing', 'soft-drink', 'job', 'us-city',
    'superhero', 'car-brand', 'olympic-sport', 'south-american-country', 'weasley',
  ],
  [
    'colour', 'vegetable', 'sea-creature', 'instrument', 'social-media-app',
    'capital-city', 'board-game', 'breakfast-cereal', 'currency', 'shakespeare-play',
  ],
];

// Endless mode pool: never scheduled in DAYS, so endless cannot spoil a daily run.
export const ENDLESS = [
  'kitchen-item', 'body-part', 'school-subject', 'shape', 'vehicle',
  'bathroom-item', 'pencil-case', 'beach-item', 'chemical-element', 'shoe-type',
  'sandwich-filling', 'ice-cream-flavour', 'dessert', 'breakfast-food', 'crisp-flavour',
  'pasta-shape', 'cheese', 'herb-spice', 'bakery-item', 'supermarket',
  'clothing-brand', 'tech-company', 'video-game', 'cartoon-character', 'card-game',
  'singer', 'scientist', 'painter', 'footballer', 'premier-league-club',
  'martial-art', 'insect', 'tree', 'flower', 'safari-animal',
  'dinosaur', 'weather', 'uk-city', 'landmark', 'language',
];

export const LAUNCH_DATE = '2026-12-27';
