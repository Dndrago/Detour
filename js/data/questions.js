// Detour question bank and day schedule (version A).
//
// Each entry is written as 'Answer|alias|alias' and expanded into the
// { answer, aliases } shape described in docs/PLAN.md. Plurals and simple
// spelling slips are handled by the matcher, so aliases are only for genuinely
// different spellings, synonyms and UK/US names.
//
// top3: the three answers most people say first, rank 1 first. Banned.
// used: answers people commonly give that are not top three. Safe.
// Difficulty 1-2 easy, 3-4 medium, 5 brutal (short safe list, top three dominate).

function entry(spec) {
  const [answer, ...aliases] = spec.split('|');
  return { answer, aliases };
}

function q(id, prompt, topic, difficulty, top3, used) {
  return { id, prompt, topic, difficulty, top3: top3.map(entry), used: used.map(entry) };
}

export const QUESTIONS = [
  // ---------------------------------------------------------------- Day 1
  q('pizza-topping', 'Name a pizza topping', 'food', 1,
    ['Pepperoni|peperoni', 'Cheese|mozzarella|extra cheese', 'Mushroom'],
    [
      'Pineapple|ananas', 'Ham', 'Sausage|italian sausage', 'Onion|red onion', 'Peppers|bell pepper|green pepper|capsicum',
      'Olives|black olive|green olive', 'Bacon', 'Chicken|bbq chicken', 'Tomato|cherry tomato', 'Jalapeños|jalapeno peppers',
      'Spinach', 'Anchovies', 'Sweetcorn|corn', 'Beef|ground beef|minced beef|mince', 'Chorizo', 'Salami', 'Basil',
      'Garlic', 'Artichoke', 'Prosciutto|parma ham', 'Tuna', 'Egg', 'Rocket|arugula', 'Feta', 'Goat cheese|goats cheese',
      'Pesto', 'Meatballs', 'Broccoli', 'Shrimp|prawns', 'Chilli|chili|chilli flakes|red pepper flakes', 'Ricotta',
      'Sun-dried tomatoes', 'Barbecue sauce|bbq sauce', 'Kebab meat|doner', 'Pulled pork',
    ]),

  q('farm-animal', 'Name a farm animal', 'nature', 1,
    ['Cow|cattle|bull|calf|ox', 'Pig|hog|piglet|swine|sow', 'Sheep|lamb|ewe|ram'],
    [
      'Chicken|hen|rooster|cockerel|chick', 'Horse', 'Goat', 'Duck', 'Donkey', 'Goose', 'Turkey', 'Llama', 'Alpaca',
      'Rabbit', 'Dog|sheepdog', 'Cat|barn cat', 'Pony', 'Mule', 'Buffalo|water buffalo', 'Ostrich', 'Quail',
      'Guinea fowl', 'Bee|honeybee', 'Yak', 'Camel', 'Deer|reindeer', 'Guinea pig',
    ]),

  q('fast-food-chain', 'Name a fast food chain', 'brands', 2,
    ["McDonald's|maccies|maccas|mickey d's|mcdees", 'Burger King|bk', 'KFC|kentucky fried chicken'],
    [
      'Subway', "Wendy's", 'Taco Bell', 'Pizza Hut', "Domino's|dominos pizza", 'Five Guys', 'Chick-fil-A|chickfila',
      'Popeyes', 'In-N-Out|in and out|in n out burger', "Nando's", 'Greggs', 'Dunkin|dunkin donuts', 'Tim Hortons|timmies',
      "Arby's", 'Sonic', 'Jack in the Box', "Carl's Jr", "Hardee's", 'Shake Shack', 'Chipotle', 'Panda Express',
      "Papa John's", 'Dairy Queen|dq', 'White Castle', 'Whataburger', 'Little Caesars', 'Wingstop', "Culver's",
      'Del Taco', 'Wimpy', 'Krispy Kreme', 'Jollibee', 'Pret A Manger|pret', 'Panera|panera bread', "Raising Cane's|canes",
      'Starbucks',
    ]),

  q('ball-sport', 'Name a sport played with a ball', 'sport', 2,
    ['Football|soccer|association football', 'Basketball', 'Tennis'],
    [
      'American football|gridiron|nfl', 'Rugby|rugby union|rugby league', 'Cricket', 'Baseball', 'Golf', 'Volleyball',
      'Netball', 'Field hockey|hockey', 'Table tennis|ping pong', 'Squash', 'Handball', 'Water polo',
      'Bowling|tenpin bowling|ten pin bowling', 'Snooker', 'Pool|billiards|eight ball', 'Lacrosse', 'Dodgeball',
      'Softball', 'Polo', 'Rounders', 'Croquet', 'Bocce|boules|petanque', 'Kickball', 'Gaelic football', 'Hurling',
      'Padel', 'Pickleball', 'Racquetball', 'Beach volleyball', 'Australian rules football|aussie rules|afl', 'Futsal',
      'Korfball', 'Sepak takraw',
    ]),

  q('dog-breed', 'Name a breed of dog', 'nature', 3,
    ['Labrador|labrador retriever|lab', 'German Shepherd|alsatian', 'Golden Retriever'],
    [
      'Poodle', 'Bulldog|english bulldog|british bulldog', 'French Bulldog|frenchie', 'Beagle', 'Chihuahua', 'Pug',
      'Dachshund|sausage dog|wiener dog', 'Husky|siberian husky', 'Rottweiler', 'Border Collie', 'Boxer', 'Dalmatian',
      'Great Dane', 'Shih Tzu', 'Yorkshire Terrier|yorkie', 'Cocker Spaniel', 'Springer Spaniel', 'Pomeranian',
      'Doberman|dobermann|doberman pinscher', 'Corgi|welsh corgi', 'Jack Russell|jack russell terrier', 'Greyhound',
      'Staffordshire Bull Terrier|staffy|staffie', 'Pit Bull|pitbull|american pit bull terrier', 'Saint Bernard|st bernard',
      'Cavalier King Charles Spaniel|cavalier|king charles spaniel', 'Bichon Frise', 'Maltese', 'Schnauzer', 'Whippet',
      'Akita', 'Shiba Inu', 'Bernese Mountain Dog', 'Newfoundland', 'Bloodhound', 'Basset Hound', 'Cockapoo',
      'Labradoodle', 'Weimaraner', 'Rough Collie|collie',
    ]),

  q('chocolate-bar', 'Name a chocolate bar', 'brands', 3,
    ['Snickers', 'Kit Kat', 'Twix'],
    [
      'Mars|mars bar', "Hershey's|hershey bar|hersheys bar", 'Dairy Milk|cadbury dairy milk|cadbury', 'Milky Way',
      'Galaxy|dove', 'Toblerone', 'Crunch|nestle crunch', 'Bounty', 'Aero', 'Wispa', 'Double Decker', 'Crunchie',
      'Twirl', 'Flake', 'Boost', 'Lion|lion bar', 'Yorkie', 'Butterfinger', '3 Musketeers|three musketeers', 'Baby Ruth',
      "Reese's|reeses cup|reeses peanut butter cup", 'Almond Joy', 'Mounds', 'Milka', 'Kinder Bueno|bueno', 'Picnic',
      'Fudge|cadbury fudge', 'Starbar', 'Ritter Sport', "Tony's Chocolonely|tonys", 'PayDay|pay day', 'Heath',
      'Caramac', 'Freddo',
    ]),

  q('disney-film', 'Name a Disney animated film', 'entertainment', 4,
    ['The Lion King', 'Frozen', 'Aladdin'],
    [
      'Beauty and the Beast', 'The Little Mermaid', 'Cinderella', 'Snow White|snow white and the seven dwarfs',
      'Sleeping Beauty', 'Moana', 'Tangled', 'Encanto', 'Mulan', 'Pocahontas', 'Bambi', 'Dumbo', 'Pinocchio', 'Peter Pan',
      'The Jungle Book', '101 Dalmatians|one hundred and one dalmatians', 'Lady and the Tramp', 'Hercules', 'Tarzan',
      'The Princess and the Frog', 'Zootopia|zootropolis', 'Wreck-It Ralph', 'Big Hero 6', 'Lilo & Stitch|lilo and stitch',
      'Fantasia', 'The Aristocats', 'Robin Hood', 'Wish', 'Raya and the Last Dragon|raya', 'Bolt',
      "The Emperor's New Groove", 'Atlantis|atlantis the lost empire', 'Treasure Planet', 'Toy Story', 'Finding Nemo',
      'Monsters, Inc.', 'Up', 'Cars', 'Inside Out', 'Coco',
    ]),

  q('euro-country', 'Name a country that uses the euro', 'places', 4,
    ['France', 'Germany', 'Spain'],
    [
      'Italy', 'Portugal', 'Ireland|republic of ireland|eire', 'Netherlands|holland', 'Belgium', 'Luxembourg', 'Austria',
      'Finland', 'Greece', 'Slovakia', 'Slovenia', 'Estonia', 'Latvia', 'Lithuania', 'Malta', 'Cyprus', 'Croatia',
      'Bulgaria', 'Montenegro', 'Kosovo', 'Andorra', 'Monaco', 'San Marino', 'Vatican City|vatican|holy see',
    ]),

  q('flightless-bird', "Name a bird that can't fly", 'nature', 5,
    ['Penguin', 'Ostrich', 'Emu'],
    [
      'Kiwi', 'Dodo', 'Cassowary', 'Rhea', 'Kakapo', 'Takahe', 'Weka', 'Moa', 'Great auk|auk',
      'Flightless cormorant|galapagos cormorant', 'Steamer duck',
    ]),

  q('santa-reindeer', "Name one of Santa's reindeer", 'entertainment', 5,
    ['Rudolph', 'Dasher', 'Dancer'],
    ['Prancer', 'Vixen', 'Comet', 'Cupid', 'Donner|donder|dunder', 'Blitzen|blixem'],
  ),

  // ---------------------------------------------------------------- Day 2
  q('fruit', 'Name a fruit', 'food', 1,
    ['Apple', 'Banana', 'Orange'],
    [
      'Strawberry', 'Grape', 'Mango', 'Pineapple', 'Watermelon', 'Pear', 'Peach', 'Cherry', 'Lemon', 'Lime',
      'Kiwi|kiwi fruit', 'Blueberry', 'Raspberry', 'Plum', 'Apricot', 'Melon|cantaloupe|honeydew', 'Coconut',
      'Papaya|pawpaw', 'Pomegranate', 'Grapefruit', 'Blackberry', 'Avocado', 'Tomato', 'Fig', 'Date',
      'Lychee|litchi', 'Passion fruit', 'Dragon fruit|pitaya', 'Nectarine', 'Tangerine|mandarin|clementine|satsuma',
      'Cranberry', 'Guava', 'Persimmon', 'Starfruit|carambola', 'Jackfruit', 'Durian', 'Gooseberry',
    ]),

  q('clothing', 'Name an item of clothing', 'everyday', 1,
    ['Shirt|t-shirt|tee', 'Trousers|pants|slacks', 'Socks'],
    [
      'Jeans', 'Dress', 'Skirt', 'Jacket', 'Coat', 'Jumper|sweater|pullover', 'Hoodie|hoody|hooded sweatshirt', 'Shorts',
      'Hat|beanie', 'Cap|baseball cap', 'Scarf', 'Gloves', 'Underwear|knickers|boxers|briefs|undies', 'Bra',
      'Vest|tank top|singlet', 'Waistcoat', 'Suit', 'Tie', 'Blouse', 'Leggings', 'Pyjamas|pajamas|pjs', 'Cardigan',
      'Shoes|trainers|sneakers', 'Boots', 'Belt', 'Tracksuit', 'Blazer', 'Swimsuit|swimming costume|bathing suit',
      'Overalls|dungarees', 'Kilt', 'Sari|saree', 'Polo shirt', 'Tights|pantyhose', 'Poncho',
      'Dressing gown|bathrobe|robe', 'Onesie', 'Sweatshirt',
    ]),

  q('soft-drink', 'Name a soft drink brand', 'brands', 2,
    ['Coca-Cola|coke|cocacola|diet coke|coke zero', 'Pepsi|pepsi max|diet pepsi', 'Sprite'],
    [
      'Fanta', '7 Up|7up|seven up', 'Dr Pepper|doctor pepper', 'Mountain Dew|mtn dew', 'Irn-Bru|iron brew', 'Tango',
      'Red Bull', 'Monster|monster energy', 'Lucozade', 'Ribena', 'Schweppes', 'Canada Dry', 'A&W|a and w', 'Sunkist',
      "Barq's", 'Mug|mug root beer', 'Crush', 'Gatorade', 'Powerade', 'Vimto', 'Oasis', 'Lipton|lipton ice tea',
      'Snapple', 'Fresca', 'Mirinda', 'Orangina', 'San Pellegrino|sanpellegrino', 'Ting', 'Rubicon', 'Fever-Tree',
      'Squirt', 'Shasta', 'Lilt',
    ]),

  q('job', 'Name a job', 'everyday', 2,
    ['Doctor', 'Teacher', 'Nurse'],
    [
      'Police officer|policeman|policewoman|cop', 'Firefighter|fireman', 'Lawyer|solicitor|attorney|barrister',
      'Engineer', 'Chef|cook', 'Dentist', 'Vet|veterinarian', 'Pilot', 'Builder', 'Plumber', 'Electrician', 'Farmer',
      'Accountant', 'Mechanic', 'Hairdresser|hairstylist', 'Barber', 'Waiter|waitress|server', 'Cashier', 'Scientist',
      'Architect', 'Pharmacist', 'Programmer|software developer|software engineer|coder|developer', 'Soldier',
      'Postman|postal worker|mail carrier|mailman|postie', 'Lorry driver|truck driver|trucker', 'Taxi driver|cab driver',
      'Bus driver', 'Carpenter', 'Journalist', 'Actor|actress', 'Singer', 'Artist', 'Banker', 'Librarian',
      'Cleaner|janitor', 'Secretary', 'Shop assistant|sales assistant|retail worker', 'Judge', 'Astronaut',
    ]),

  q('us-city', 'Name a city in the USA', 'places', 3,
    ['New York|new york city|nyc', 'Los Angeles|la', 'Chicago'],
    [
      'Miami', 'Houston', 'San Francisco|sf', 'Las Vegas|vegas', 'Boston', 'Seattle', 'Washington DC|washington|dc',
      'Philadelphia|philly', 'Dallas', 'Atlanta', 'Denver', 'Phoenix', 'San Diego', 'Detroit', 'New Orleans', 'Nashville',
      'Austin', 'Orlando', 'Portland', 'San Antonio', 'Baltimore', 'Pittsburgh', 'Minneapolis', 'St. Louis|saint louis',
      'Kansas City', 'Cleveland', 'Honolulu', 'Memphis', 'Salt Lake City', 'Sacramento', 'Charlotte', 'Indianapolis',
      'Columbus', 'Milwaukee', 'Cincinnati', 'Tampa', 'Anchorage', 'Albuquerque', 'San Jose',
    ]),

  q('superhero', 'Name a superhero', 'entertainment', 3,
    ['Superman', 'Batman', 'Spider-Man|spiderman|spidey'],
    [
      'Iron Man', 'Captain America', 'Wonder Woman', 'Hulk|the incredible hulk', 'Thor', 'Black Panther', 'Wolverine',
      'The Flash', 'Aquaman', 'Green Lantern', 'Black Widow', 'Captain Marvel', 'Deadpool', 'Doctor Strange|dr strange',
      'Ant-Man|antman', 'Hawkeye', 'Robin', 'Batgirl', 'Supergirl', 'Storm', 'Cyclops', 'Green Arrow', 'Daredevil',
      'Scarlet Witch|wanda', 'Star-Lord|starlord', 'Groot', 'Shazam', 'Cyborg', 'Vision', 'Falcon', 'Silver Surfer',
      'Mr. Incredible', 'Invisible Woman', 'Human Torch', 'The Thing', 'Mister Fantastic|mr fantastic', 'Hellboy',
      'Ghost Rider',
    ]),

  q('car-brand', 'Name a car brand', 'brands', 4,
    ['Toyota', 'Ford', 'BMW'],
    [
      'Mercedes|mercedes benz|merc|benz', 'Audi', 'Honda', 'Volkswagen|vw', 'Tesla', 'Ferrari', 'Lamborghini|lambo',
      'Porsche', 'Nissan', 'Chevrolet|chevy', 'Hyundai', 'Kia', 'Jaguar', 'Land Rover|range rover', 'Volvo', 'Mazda',
      'Subaru', 'Fiat', 'Peugeot', 'Renault', 'Jeep', 'Dodge', 'Mini', 'Rolls-Royce', 'Bentley', 'Aston Martin',
      'McLaren', 'Bugatti', 'Maserati', 'Lexus', 'Cadillac', 'Citroën', 'Skoda', 'Vauxhall|opel', 'Alfa Romeo',
      'Mitsubishi', 'Suzuki', 'Buick', 'Lotus', 'BYD',
    ]),

  q('olympic-sport', 'Name a sport in the Summer Olympics', 'sport', 4,
    [
      'Swimming',
      'Athletics|track and field|running|sprinting|marathon|long jump|high jump|javelin|hurdles|pole vault|shot put',
      'Gymnastics|trampolining',
    ],
    [
      'Cycling|bmx', 'Rowing', 'Boxing', 'Diving', 'Football|soccer', 'Basketball', 'Tennis', 'Volleyball',
      'Beach volleyball', 'Hockey|field hockey', 'Judo', 'Taekwondo', 'Wrestling', 'Weightlifting', 'Fencing', 'Archery',
      'Shooting', 'Sailing', 'Canoeing|kayaking', 'Equestrian|horse riding|show jumping|dressage', 'Triathlon',
      'Handball', 'Water polo', 'Table tennis|ping pong', 'Badminton', 'Golf', 'Rugby sevens|rugby|rugby 7s',
      'Skateboarding', 'Surfing', 'Sport climbing|climbing|rock climbing|bouldering', 'Breaking|breakdancing',
      'Modern pentathlon|pentathlon', 'Artistic swimming|synchronised swimming|synchronized swimming', 'Baseball',
    ]),

  q('south-american-country', 'Name a country in South America', 'places', 5,
    ['Brazil', 'Argentina', 'Colombia'],
    ['Peru', 'Chile', 'Venezuela', 'Ecuador', 'Bolivia', 'Uruguay', 'Paraguay', 'Guyana', 'Suriname'],
  ),

  q('weasley', 'Name a member of the Weasley family', 'entertainment', 5,
    ['Ron|ronald', 'Ginny|ginevra', 'Fred'],
    ['George', 'Percy', 'Bill|william', 'Charlie|charles', 'Arthur', 'Molly', 'Rose', 'Hugo', 'Fleur|fleur delacour'],
  ),

  // ---------------------------------------------------------------- Day 3
  q('colour', 'Name a colour', 'everyday', 1,
    ['Red', 'Blue', 'Green'],
    [
      'Yellow', 'Purple', 'Orange', 'Pink', 'Black', 'White', 'Brown', 'Grey|gray', 'Violet', 'Indigo', 'Turquoise',
      'Teal', 'Magenta', 'Cyan', 'Maroon', 'Navy|navy blue', 'Beige', 'Gold', 'Silver', 'Lilac', 'Lavender', 'Cream',
      'Crimson', 'Scarlet', 'Burgundy', 'Lime', 'Olive', 'Peach', 'Coral', 'Mauve', 'Khaki', 'Aqua', 'Amber', 'Tan',
      'Ivory', 'Bronze',
    ]),

  q('vegetable', 'Name a vegetable', 'food', 1,
    ['Carrot', 'Broccoli|calabrese', 'Potato|spud'],
    [
      'Peas', 'Cabbage', 'Lettuce', 'Onion', 'Cauliflower', 'Spinach', 'Sweetcorn|corn|maize', 'Cucumber', 'Tomato',
      'Pepper|bell pepper|capsicum', 'Courgette|zucchini', 'Aubergine|eggplant', 'Celery', 'Leek', 'Mushroom',
      'Green beans|string beans|runner beans|french beans', 'Brussels sprouts|brussel sprouts|sprouts', 'Kale',
      'Asparagus', 'Parsnip', 'Beetroot|beet', 'Radish', 'Turnip', 'Swede|rutabaga', 'Sweet potato', 'Garlic',
      'Artichoke', 'Pumpkin', 'Butternut squash|squash', 'Okra', 'Bok choy|pak choi', 'Spring onion|scallion|green onion',
    ]),

  q('sea-creature', 'Name an animal that lives in the sea', 'nature', 2,
    ['Shark', 'Dolphin', 'Whale'],
    [
      'Octopus', 'Jellyfish', 'Starfish|sea star', 'Crab', 'Lobster', 'Seal', 'Turtle|sea turtle', 'Squid',
      'Stingray|ray|manta ray', 'Seahorse', 'Clownfish', 'Eel|moray eel', 'Shrimp|prawn', 'Sea lion', 'Walrus',
      'Orca|killer whale', 'Sea urchin', 'Coral', 'Sea anemone|anemone', 'Clam', 'Oyster', 'Mussel', 'Plankton', 'Krill',
      'Tuna', 'Cod', 'Swordfish', 'Narwhal', 'Manatee|sea cow|dugong', 'Barracuda', 'Pufferfish|blowfish',
      'Sea otter|otter', 'Fish', 'Penguin', 'Marlin',
    ]),

  q('instrument', 'Name a musical instrument', 'entertainment', 2,
    ['Guitar', 'Piano', 'Drums|drum kit'],
    [
      'Violin|fiddle', 'Flute', 'Trumpet', 'Saxophone|sax', 'Cello', 'Clarinet', 'Trombone', 'Harp', 'Bass guitar|bass',
      'Keyboard|synthesizer|synth', 'Ukulele', 'Harmonica', 'Tuba', 'Recorder', 'Xylophone', 'Triangle', 'Tambourine',
      'Accordion', 'Banjo', 'Oboe', 'Bassoon', 'French horn|horn', 'Viola', 'Double bass|upright bass|contrabass',
      'Bagpipes', 'Organ', 'Mandolin', 'Sitar', 'Bongos', 'Cymbals', 'Glockenspiel', 'Didgeridoo', 'Maracas',
      'Harpsichord', 'Piccolo', 'Kazoo', 'Steel drum|steel pan', 'Lute',
    ]),

  q('social-media-app', 'Name a social media app', 'brands', 3,
    ['Instagram|insta|ig', 'TikTok|tik tok', 'Facebook|fb'],
    [
      'Twitter|x', 'Snapchat|snap', 'YouTube', 'WhatsApp', 'Reddit', 'Pinterest', 'LinkedIn', 'Discord', 'Threads',
      'Tumblr', 'BeReal|be real', 'Telegram', 'WeChat', 'Bluesky', 'Twitch', 'Messenger|facebook messenger', 'Signal',
      'Mastodon', 'Quora', 'Vine', 'Myspace', 'Weibo', 'Line', 'Clubhouse', 'Viber', 'Kik', 'Flickr', 'Truth Social',
      'VK', 'Douyin', 'Lemon8', 'Nextdoor',
    ]),

  q('capital-city', 'Name a capital city', 'places', 3,
    ['London', 'Paris', 'Rome'],
    [
      'Washington DC|washington|dc', 'Tokyo', 'Berlin', 'Madrid', 'Moscow', 'Beijing|peking', 'Canberra', 'Ottawa',
      'Dublin', 'Edinburgh', 'Cardiff', 'Belfast', 'Amsterdam', 'Brussels', 'Lisbon', 'Athens', 'Vienna', 'Cairo',
      'New Delhi|delhi', 'Mexico City', 'Buenos Aires', 'Seoul', 'Bangkok', 'Oslo', 'Stockholm', 'Copenhagen',
      'Helsinki', 'Warsaw', 'Prague', 'Budapest', 'Nairobi', 'Wellington', 'Ankara', 'Brasília', 'Lima', 'Bern',
      'Reykjavik', 'Havana', 'Jakarta', 'Manila',
    ]),

  q('board-game', 'Name a board game', 'entertainment', 4,
    ['Monopoly', 'Chess', 'Scrabble'],
    [
      'Cluedo|clue', 'Snakes and Ladders|chutes and ladders', 'Checkers|draughts', 'Risk', 'Trivial Pursuit',
      'Operation', 'Battleship', 'Connect 4|connect four', 'Guess Who?', 'Backgammon', 'Ludo|parcheesi|pachisi',
      'Sorry!', 'Catan|settlers of catan', 'Ticket to Ride', 'Pictionary', 'Mouse Trap', 'Game of Life|life', 'Go',
      'Carcassonne', 'Pandemic', 'Candy Land|candyland', 'Hungry Hungry Hippos', 'Othello|reversi', 'Stratego',
      'Mastermind', 'Articulate', 'Cranium', 'Chinese checkers', 'Mancala',
    ]),

  q('breakfast-cereal', 'Name a breakfast cereal', 'brands', 4,
    ['Cornflakes|corn flakes', 'Cheerios|honey nut cheerios', 'Frosties|frosted flakes'],
    [
      'Rice Krispies|rice bubbles', 'Weetabix', 'Coco Pops|cocoa krispies', 'Cocoa Puffs', 'Shreddies', 'Special K',
      'Bran Flakes', 'Froot Loops|fruit loops', 'Lucky Charms', 'Cinnamon Toast Crunch|curiously cinnamon',
      'Shredded Wheat', 'Porridge|oatmeal|oats', 'Granola', 'Muesli', 'Crunchy Nut|crunchy nut cornflakes',
      "Cap'n Crunch|captain crunch", 'Golden Grahams', 'Honey Monster Puffs|sugar puffs', 'Cookie Crisp', 'Raisin Bran',
      'Corn Pops', 'Apple Jacks', 'Krave', 'Alpen', 'Ready Brek', 'Chex', 'Kix', 'Honey Bunches of Oats', 'Trix',
      'Wheaties', 'Grape-Nuts', "Fruit 'n Fibre|fruit and fibre",
    ]),

  q('currency', 'Name a currency', 'places', 5,
    ['Dollar', 'Euro', 'Pound|pound sterling|sterling|quid'],
    [
      'Yen', 'Rupee', 'Peso', 'Franc|swiss franc', 'Yuan|renminbi|rmb', 'Rouble|ruble', 'Krona|krone|kroner|kronor',
      'Real|brazilian real', 'Won', 'Rand', 'Lira', 'Dinar',
    ]),

  q('shakespeare-play', 'Name a play by Shakespeare', 'entertainment', 5,
    ['Romeo and Juliet|romeo & juliet', 'Hamlet', 'Macbeth'],
    [
      'Othello', 'King Lear', "A Midsummer Night's Dream", 'The Tempest', 'Twelfth Night', 'Much Ado About Nothing',
      'Julius Caesar', 'The Merchant of Venice', 'The Taming of the Shrew', 'As You Like It', 'Richard III', 'Henry V',
    ]),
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

export const LAUNCH_DATE = '2026-12-27';
