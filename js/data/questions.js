// Detour question bank, day schedule, extra daily sets and endless pool (version A).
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
import { SITE } from '../site.js';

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
    ['Cow|cattle', 'Pig|hog|swine', 'Sheep'],
    [
      'Chicken', 'Horse', 'Goat', 'Duck', 'Turkey', 'Donkey', 'Goose', 'Llama', 'Alpaca',
      'Rabbit', 'Dog', 'Cat|barn cat', 'Pony', 'Mule', 'Buffalo|water buffalo', 'Ostrich', 'Bee|honeybee',
      'Quail', 'Deer', 'Camel', 'Yak', 'Guinea fowl', 'Guinea pig', 'Bull', 'Calf', 'Ox', 'Piglet', 'Sow', 'Lamb', 'Ewe', 'Ram', 'Hen', 'Rooster|cockerel', 'Chick', 'Sheepdog', 'Reindeer',],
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
      'Tangerine|mandarin', 'Grapefruit', 'Pomegranate', 'Blackberry', 'Apricot', 'Papaya|pawpaw',
      'Nectarine', 'Avocado', 'Tomato', 'Fig', 'Passion fruit', 'Lychee|litchi', 'Dragon fruit|pitaya', 'Date',
      'Cranberry', 'Guava', 'Gooseberry', 'Persimmon', 'Starfruit|carambola', 'Jackfruit', 'Durian', 'Clementine', 'Satsuma',],
    ['Cucumber', 'Aubergine|eggplant']),

  q('clothing', 'Name an item of clothing', 'everyday', 1,
    ['Shirt|t-shirt|tee', 'Trousers|pants|slacks', 'Socks'],
    [
      'Jeans', 'Jumper|sweater|pullover', 'Dress', 'Hat', 'Jacket', 'Coat', 'Shorts', 'Skirt',
      'Hoodie|hoody|hooded sweatshirt', 'Shoes', 'Scarf', 'Gloves',
      'Underwear|undies', 'Pyjamas|pajamas|pjs', 'Tie', 'Suit', 'Boots', 'Bra', 'Leggings',
      'Cap|baseball cap', 'Cardigan', 'Vest|tank top|singlet', 'Blouse', 'Belt', 'Tracksuit', 'Sweatshirt', 'Blazer',
      'Swimsuit|swimming costume|bathing suit', 'Tights|pantyhose', 'Onesie', 'Dressing gown|bathrobe|robe', 'Waistcoat',
      'Polo shirt', 'Kilt', 'Overalls|dungarees', 'Poncho', 'Sari|saree', 'Beanie', 'Trainers|sneakers', 'Knickers', 'Boxers|boxer shorts', 'Briefs',],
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
      'Stingray|ray', 'Lobster', 'Seahorse', 'Orca|killer whale', 'Shrimp|prawn', 'Clownfish', 'Eel|moray eel',
      'Sea lion', 'Walrus', 'Penguin', 'Tuna', 'Swordfish', 'Narwhal', 'Sea otter|otter', 'Manatee|sea cow',
      'Pufferfish|blowfish', 'Sea urchin', 'Coral', 'Oyster', 'Clam', 'Mussel', 'Cod', 'Plankton', 'Krill', 'Marlin',
      'Sea anemone|anemone', 'Barracuda', 'Manta ray', 'Dugong',],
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
      'Pan|frying pan|saucepan', 'Cupboard|cabinet', 'Bowl', 'Cup', 'Bin|trash can|rubbish bin', 'Chair',
      'Washing machine', 'Tap|faucet', 'Glass', 'Blender', 'Hob|stovetop', 'Air fryer', 'Coffee machine',
      'Chopping board|cutting board', 'Tea towel', 'Kitchen roll|paper towel', 'Spatula', 'Whisk', 'Sponge',
      'Oven gloves', 'Bread bin', 'Colander', 'Grater', 'Rolling pin', 'Apron', 'Mug',],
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
      'Digger|excavator', 'Bulldozer', 'Limousine|limo', 'Quad bike', 'Hovercraft', 'Golf cart', 'Rickshaw',
      'Segway', 'Spaceship|space shuttle', 'Tuk tuk',],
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
      'Book', 'Chair|deckchair|beach chair', 'Flip flops', 'Bikini', 'Phone', 'Speaker', 'Bag|beach bag',
      'Frisbee', 'Kite', 'Windbreak', 'Cool box|cooler', 'Lilo|airbed|inflatable', 'Bodyboard|boogie board',
      'Rubber ring|swim ring', 'Goggles', 'Snorkel', 'Surfboard', 'Camera', 'Wetsuit', 'Magazine', 'Money|wallet', 'Sandals',],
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
      'Mint choc chip|mint chocolate chip|mint', 'Cookie dough', 'Salted caramel', 'Cookies and cream|oreo',
      'Rum and raisin', 'Pistachio', 'Raspberry ripple|raspberry', 'Coffee', 'Banana', 'Neapolitan', 'Rocky road',
      'Honeycomb', 'Toffee|butterscotch', 'Lemon', 'Mango', 'Coconut', 'Bubblegum', 'Chocolate chip', 'Butter pecan',
      'Hazelnut', 'Cherry', 'Matcha|green tea', 'Tutti frutti', 'Peanut butter', 'Birthday cake', 'Stracciatella',
      'Peach', 'Blueberry', 'Caramel',],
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
      'Troodon', 'Hen',],
    // Birds are living dinosaurs; Irritator is a real genus named in frustration.
    ['Chicken', 'Irritator']),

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

  // ================================================================ Extra sets
  // Six more daily-shaped sets for second and third runs (EXTRA_SETS). Never in DAYS or ENDLESS.

  // ---------------------------------------------------------------- Extra set 1
  q('pet', 'Name a pet', 'nature', 1,
    ['Dog', 'Cat', 'Fish'],
    [
      'Hamster', 'Rabbit|bunny', 'Guinea pig', 'Budgie|budgerigar|parakeet', 'Parrot', 'Tortoise', 'Snake', 'Lizard',
      'Mouse', 'Rat', 'Gerbil', 'Turtle', 'Horse', 'Ferret', 'Bearded dragon', 'Chinchilla', 'Canary',
      'Tarantula', 'Chicken', 'Frog', 'Gecko', 'Axolotl', 'Cockatiel', 'Hedgehog', 'Stick insect', 'Pig|micro pig',
      'Goat', 'Degu', 'Duck', 'Iguana', 'Hermit crab', 'Chameleon', 'Lovebird', 'Sugar glider', 'Giant African land snail|snail', 'Puppy', 'Kitten', 'Goldfish', 'Pony', 'Spider',],
    // Sea-Monkeys are brine shrimp sold as pets; the Pet Rock was a 1975 craze.
    ['Sea-Monkeys|brine shrimp', 'Pet rock']),

  q('condiment', 'Name a sauce or condiment', 'food', 1,
    ['Ketchup|tomato ketchup|tomato sauce|catsup', 'Mayonnaise|mayo', 'Mustard|english mustard|dijon mustard|yellow mustard'],
    [
      'Brown sauce|hp sauce', 'Barbecue sauce|bbq sauce|bbq', 'Hot sauce|tabasco|chilli sauce|chili sauce', 'Soy sauce',
      'Salad cream', 'Gravy', 'Sriracha', 'Mint sauce', 'Ranch|ranch dressing', 'Sweet chilli sauce|sweet chili sauce',
      'Relish', 'Salsa', 'Garlic mayo|aioli', 'Tartare sauce|tartar sauce', 'Worcestershire sauce|worcester sauce',
      'Horseradish', 'Pesto', 'Vinegar|malt vinegar', 'Salt', 'Pepper|black pepper', 'Cranberry sauce', 'Apple sauce',
      'Peri-peri sauce|piri piri|peri peri', 'Branston Pickle|pickle', 'Piccalilli', 'Hollandaise', 'Thousand Island',
      'Caesar dressing', 'Blue cheese dressing', 'Teriyaki sauce|teriyaki', 'Mango chutney|chutney', 'Guacamole',
      'Tzatziki', 'Hummus|houmous', 'Honey',
    ],
    ['Gochujang', 'Marie Rose sauce|marie rose']),

  q('christmas-tree', 'Name something you hang on a Christmas tree', 'everyday', 2,
    ['Baubles|bauble|ornaments|balls', 'Lights|fairy lights|christmas lights', 'Tinsel'],
    [
      'Star|tree topper', 'Angel', 'Candy cane', 'Chocolates|chocolate decorations', 'Bells', 'Snowflakes', 'Icicles',
      'Ribbon|bows', 'Pine cones', 'Garland', 'Santa|father christmas', 'Snowman', 'Reindeer', 'Robin', 'Fairy',
      'Gingerbread man|gingerbread', 'Beads', 'Popcorn|popcorn garland', 'Candles', 'Photos|pictures', 'Hearts',
      'Sweets|candy', 'Stocking', 'Elf', 'Bird', 'Cranberries', 'Snow globe', 'Owl', 'Glass ball', 'Paper chain',
    ],
    // The Christmas pickle (US/German) and the Christmas spider web (Ukraine) are real tree traditions.
    ['Pickle|christmas pickle|gherkin', 'Spider web|christmas spider|cobweb']),

  q('water-sport', 'Name a water sport', 'sport', 2,
    ['Swimming', 'Surfing', 'Water polo'],
    [
      'Water skiing', 'Kayaking', 'Canoeing', 'Rowing', 'Sailing', 'Diving|high diving|platform diving',
      'Scuba diving|scuba', 'Jet skiing|jet ski', 'Windsurfing', 'Paddleboarding|paddle boarding|sup',
      'Bodyboarding|boogie boarding', 'Snorkelling|snorkeling', 'Kitesurfing|kiteboarding', 'Wakeboarding',
      'Synchronised swimming|synchronized swimming|artistic swimming', 'White water rafting|rafting', 'Fishing',
      'Cliff diving', 'Freediving|free diving', 'Dragon boat racing|dragon boat', 'Parasailing', 'Canoe polo',
      'Coasteering', 'Tubing', 'Flyboarding', 'Open water swimming|wild swimming', 'Powerboat racing|powerboating',
    ],
    ['Underwater hockey|octopush', 'Underwater rugby']),

  q('pokemon', 'Name a Pokémon', 'entertainment', 3,
    ['Pikachu', 'Charizard', 'Bulbasaur'],
    [
      'Squirtle', 'Charmander', 'Eevee', 'Mewtwo', 'Jigglypuff', 'Mew', 'Snorlax', 'Psyduck', 'Gengar', 'Meowth',
      'Lucario', 'Gyarados', 'Blastoise', 'Venusaur', 'Magikarp', 'Dragonite', 'Greninja', 'Ditto', 'Togepi', 'Vulpix',
      'Machamp', 'Onix', 'Raichu', 'Lapras', 'Arcanine', 'Rayquaza', 'Lugia', 'Umbreon', 'Sylveon', 'Pichu', 'Ivysaur',
      'Wartortle', 'Charmeleon', 'Growlithe', 'Ninetales', 'Piplup', 'Sprigatito', 'Mimikyu', 'Garchomp', 'Rowlet',
    ],
    // Trubbish is a bin bag; Klefki is a keyring.
    ['Trubbish', 'Klefki']),

  q('airline', 'Name an airline', 'brands', 3,
    ['British Airways|ba', 'Ryanair', 'easyJet|easy jet'],
    [
      'Emirates', 'Virgin Atlantic|virgin', 'American Airlines|american', 'Delta|delta air lines', 'United|united airlines',
      'Jet2', 'Qatar Airways|qatar', 'Lufthansa', 'Air France', 'KLM', 'Singapore Airlines', 'Southwest|southwest airlines',
      'Etihad', 'Qantas', 'TUI|tui airways', 'Turkish Airlines', 'Wizz Air|wizz', 'Aer Lingus', 'Cathay Pacific',
      'Air Canada', 'JetBlue', 'Iberia', 'Japan Airlines|jal', 'Air India', 'Alaska Airlines', 'Spirit|spirit airlines',
      'Air New Zealand', 'Norwegian', 'Vueling', 'Loganair', 'Frontier', 'Aeroflot', 'Ethiopian Airlines',
    ],
    // Air Koryo is North Korea's airline; Pan Am flew until 1991.
    ['Air Koryo', 'Pan Am|pan american']),

  q('river', 'Name a river', 'places', 4,
    ['Thames|river thames', 'Nile|river nile', 'Amazon|river amazon|amazon river'],
    [
      'Mississippi|mississippi river', 'Danube', 'Seine', 'Rhine', 'Severn|river severn', 'Ganges', 'Yangtze',
      'Mersey|river mersey', 'Missouri', 'Tyne|river tyne', 'Hudson|hudson river', 'Colorado|colorado river', 'Volga',
      'Shannon|river shannon', 'Clyde|river clyde', 'Trent|river trent', 'Avon|river avon', 'Liffey', 'Tiber',
      'Jordan|river jordan', 'Euphrates', 'Tigris', 'Zambezi', 'Congo|congo river', 'Rio Grande', 'Mekong', 'Indus',
      'Loire', 'Ouse|river ouse', 'Tay|river tay', 'Wear|river wear', 'Tees|river tees', 'Ohio', 'St Lawrence|saint lawrence',
      'Potomac', 'Po', 'Yukon', 'Dee|river dee',
    ],
    // The Fleet still flows under London; the Okavango never reaches the sea.
    ['Fleet|river fleet', 'Okavango']),

  q('royal-family', 'Name a member of the British royal family', 'people', 4,
    ['King Charles|charles|prince charles|charles iii', 'Prince William|william', 'Prince Harry|harry'],
    [
      'Kate|catherine|kate middleton|princess of wales', 'Queen Elizabeth|queen elizabeth ii|elizabeth|the queen',
      'Camilla|queen camilla', 'Meghan|meghan markle', 'Prince George|george', 'Princess Charlotte|charlotte',
      'Prince Louis|louis', 'Princess Diana|diana', 'Princess Anne|anne', 'Prince Andrew|andrew|andrew mountbatten windsor',
      'Prince Philip|philip', 'Prince Edward|edward', 'Princess Beatrice|beatrice', 'Princess Eugenie|eugenie',
      'Zara Tindall|zara', 'Princess Margaret|margaret', 'Archie', 'Lilibet', 'Sophie|duchess of edinburgh',
      'Mike Tindall', 'Peter Phillips', 'Lady Louise Windsor|lady louise', 'Queen Victoria|victoria',
      'James|earl of wessex', 'Jack Brooksbank',
    ],
    ['Prince Michael of Kent|michael of kent', 'Lady Amelia Windsor|amelia windsor']),

  q('planet', 'Name a planet or dwarf planet', 'nature', 5,
    ['Mars', 'Jupiter', 'Saturn'],
    ['Earth', 'Venus', 'Mercury', 'Pluto', 'Neptune', 'Uranus', 'Eris'],
    // Ceres sits in the asteroid belt; Makemake is a dwarf planet out beyond Neptune.
    ['Ceres', 'Makemake']),

  q('roald-dahl-book', 'Name a book by Roald Dahl', 'entertainment', 5,
    ['Charlie and the Chocolate Factory|charlie', 'Matilda', 'The BFG|big friendly giant'],
    [
      'James and the Giant Peach', 'The Witches', 'Fantastic Mr Fox', 'The Twits',
      "George's Marvellous Medicine|georges marvelous medicine", 'Danny the Champion of the World',
      'Charlie and the Great Glass Elevator|great glass elevator', 'Esio Trot', 'The Enormous Crocodile',
      'Revolting Rhymes', 'The Giraffe and the Pelly and Me', 'The Magic Finger',
    ],
    // Boy is his childhood memoir; The Gremlins (1943) was his first children's book.
    ['Boy|boy tales of childhood', 'The Gremlins']),

  // ---------------------------------------------------------------- Extra set 2
  q('room', 'Name a room in a house', 'everyday', 1,
    ['Kitchen', 'Bedroom', 'Bathroom'],
    [
      'Living room|lounge|sitting room|front room|family room', 'Dining room', 'Toilet|loo|downstairs toilet|wc',
      'Garage', 'Hallway|hall', 'Study|office|home office', 'Attic|loft', 'Basement|cellar',
      'Conservatory|sunroom', 'Utility room|laundry room', 'Playroom', 'Spare room|guest room|guest bedroom',
      'Landing', 'Pantry|larder', 'En suite|ensuite', 'Porch', 'Den', 'Games room|game room', 'Nursery', 'Library',
      'Cloakroom', 'Home gym|gym', 'Walk-in wardrobe|walk in closet', 'Boot room|mudroom', 'Box room', 'Snug',
      'Home cinema|cinema room|media room', 'Wine cellar', 'Music room', 'Sauna',
    ],
    ['Panic room|safe room', 'Priest hole']),

  q('celebration', 'Name a holiday or celebration', 'everyday', 1,
    ['Christmas|xmas', 'Easter', 'Halloween'],
    [
      'Birthday', 'New Year|new years eve|new years day', "Valentine's Day|valentines", 'Thanksgiving', 'Diwali',
      'Eid|eid al fitr|eid al adha', 'Hanukkah|chanukah', 'Bonfire Night|guy fawkes night|fireworks night',
      "St Patrick's Day|saint patricks day|paddys day", "Mother's Day|mothering sunday", "Father's Day",
      'Chinese New Year|lunar new year', 'Independence Day|fourth of july|4th of july', 'Wedding', 'Ramadan',
      'Boxing Day', 'Anniversary', 'Pancake Day|shrove tuesday|mardi gras', 'Passover', 'Holi', 'Hogmanay',
      'Christmas Eve', 'Burns Night', 'Kwanzaa', 'Labor Day|labour day', 'Memorial Day', 'Remembrance Day|armistice day',
      'Day of the Dead|dia de los muertos', 'Graduation', 'Baby shower', 'Oktoberfest', 'Carnival', 'Cinco de Mayo',
      'Yom Kippur', 'Rosh Hashanah', "St George's Day", "St David's Day", "St Andrew's Day",
    ],
    ['Pi Day', 'May the Fourth|star wars day|may the 4th']),

  q('mexican-food', 'Name a Mexican food', 'food', 2,
    ['Taco', 'Burrito', 'Nachos'],
    [
      'Quesadilla', 'Fajitas', 'Enchiladas', 'Guacamole|guac', 'Salsa', 'Churros', 'Tortilla',
      'Chilli con carne|chili con carne', 'Tamales|tamale', 'Refried beans', 'Chimichanga', 'Tostada', 'Taquitos',
      'Mole', 'Tortilla chips', 'Pico de gallo', 'Elote|mexican street corn', 'Empanadas', 'Pozole', 'Carnitas',
      'Tres leches|tres leches cake', 'Queso|chile con queso', 'Al pastor', 'Huevos rancheros', 'Chalupa', 'Flautas',
      'Ceviche', 'Barbacoa', 'Birria', 'Torta', 'Sopes', 'Horchata',
    ],
    // Chapulines are toasted grasshoppers; huitlacoche is a corn fungus eaten as a delicacy.
    ['Chapulines|grasshoppers', 'Huitlacoche|corn smut']),

  q('fairground-ride', 'Name a fairground ride', 'entertainment', 2,
    ['Rollercoaster|roller coaster', 'Ferris wheel|big wheel', 'Dodgems|bumper cars'],
    [
      'Carousel|merry-go-round|gallopers', 'Waltzer', 'Teacups', 'Log flume', 'Ghost train', 'Helter skelter',
      'Drop tower|freefall', 'Pirate ship', 'Swing ride|chair swing|chairoplane', 'Haunted house', 'Water slide',
      'Go-karts|karting', 'Twister', 'Octopus', 'Zipper', 'Tilt-A-Whirl', 'Bungee|reverse bungee', 'Gravitron|rotor',
      'Scrambler', 'Miniature railway|mini train', 'Big slide', 'Wild mouse', 'River rapids|rapids', 'Top Spin',
      'Paratrooper', 'Swingboats|swing boat', 'Booster', 'Matterhorn', 'Monorail', 'Bouncy castle',
    ],
    ['Cakewalk', 'Steam yachts']),

  q('mountain', 'Name a famous mountain', 'places', 3,
    ['Mount Everest|everest', 'Kilimanjaro|mount kilimanjaro', 'K2'],
    [
      'Ben Nevis', 'Snowdon|yr wyddfa|mount snowdon', 'Mont Blanc', 'Matterhorn', 'Mount Fuji|fuji|fujiyama',
      'Mount Olympus|olympus', 'Mount Etna|etna', 'Vesuvius|mount vesuvius', 'Table Mountain', 'Denali|mount mckinley',
      'Mount St Helens|mount saint helens', 'Scafell Pike|scafell', 'Eiger', 'Aconcagua', 'Mount Elbrus|elbrus',
      'Uluru|ayers rock', 'Sugarloaf Mountain|sugarloaf', 'Mount Kenya', 'Aoraki|mount cook', 'Annapurna',
      'Mount Ararat|ararat', 'Mount Kosciuszko|kosciuszko', 'Ben Lomond', 'Pen y Fan', 'Slieve Donard',
      'Mount Whitney', 'Mount Rainier|rainier', 'Pikes Peak', 'Mount Hood', 'Mont Ventoux|ventoux',
      'Mount Sinai|sinai', 'Kangchenjunga', 'Mount Rushmore|rushmore', 'Lhotse', 'Mount Kailash', "Arthur's Seat",
    ],
    // Olympus Mons is on Mars; Mauna Kea is taller than Everest measured from its base on the sea floor.
    ['Olympus Mons', 'Mauna Kea']),

  q('reptile', 'Name a reptile', 'nature', 3,
    ['Snake', 'Lizard', 'Crocodile'],
    [
      'Turtle', 'Tortoise', 'Alligator', 'Chameleon', 'Iguana', 'Gecko', 'Komodo dragon', 'Python', 'Cobra|king cobra',
      'Rattlesnake', 'Anaconda', 'Boa constrictor|boa', 'Bearded dragon', 'Terrapin', 'Viper|adder', 'Monitor lizard',
      'Gila monster', 'Skink', 'Caiman', 'Gharial', 'Mamba|black mamba', 'Frilled lizard', 'Thorny devil', 'Anole',
      'Horned lizard', 'Sidewinder', 'Grass snake', 'Garter snake', 'Sea turtle|leatherback', 'Basilisk lizard',
      'Dinosaur',
    ],
    // The slow worm is a legless lizard; the tuatara is the last of an ancient reptile order.
    ['Slow worm|slowworm', 'Tuatara']),

  q('tennis-player', 'Name a famous tennis player', 'sport', 4,
    ['Roger Federer|federer', 'Serena Williams|serena', 'Rafael Nadal|nadal|rafa'],
    [
      'Novak Djokovic|djokovic', 'Andy Murray|murray', 'Venus Williams|venus', 'Emma Raducanu|raducanu',
      'Carlos Alcaraz|alcaraz', 'Jannik Sinner|sinner', 'Maria Sharapova|sharapova', 'Pete Sampras|sampras',
      'Andre Agassi|agassi', 'John McEnroe|mcenroe', 'Bjorn Borg|borg', 'Steffi Graf|graf',
      'Martina Navratilova|navratilova', 'Billie Jean King', 'Naomi Osaka|osaka', 'Coco Gauff|gauff',
      'Boris Becker|becker', 'Tim Henman|henman', 'Aryna Sabalenka|sabalenka', 'Iga Swiatek|swiatek',
      'Jimmy Connors|connors', 'Andy Roddick|roddick', 'Arthur Ashe|ashe', 'Chris Evert|evert', 'Monica Seles|seles',
      'Martina Hingis|hingis', 'Kim Clijsters|clijsters', 'Ivan Lendl|lendl', 'Nick Kyrgios|kyrgios',
      'Daniil Medvedev|medvedev', 'Rod Laver|laver', 'Virginia Wade', 'Fred Perry', 'Jack Draper|draper',
      'Ashleigh Barty|ash barty|barty', 'Stan Wawrinka|wawrinka', 'Alexander Zverev|zverev',
    ],
    // Wheelchair tennis greats: Vergeer won 470 matches in a row; Hewett has a career Grand Slam.
    ['Esther Vergeer|vergeer', 'Alfie Hewett|hewett']),

  q('hotel-chain', 'Name a hotel chain', 'brands', 4,
    ['Hilton', 'Premier Inn', 'Marriott'],
    [
      'Holiday Inn', 'Travelodge', 'Hyatt', 'Ritz-Carlton|ritz', 'Best Western', 'Radisson', 'InterContinental',
      'Sheraton', 'Four Seasons', 'Ibis', 'Novotel', 'Crowne Plaza', 'Hampton Inn|hampton by hilton', 'Days Inn',
      'Motel 6', 'Comfort Inn', 'DoubleTree', 'Westin', 'Mandarin Oriental', 'Waldorf Astoria', 'Mercure', 'Wyndham',
      'Ramada', 'La Quinta', 'Embassy Suites', 'Courtyard', 'Shangri-La', 'Fairmont', 'Peninsula', 'W Hotels',
      'Raffles', 'Accor', 'Hoxton', 'Malmaison', 'Hotel du Vin',
    ],
    // OYO grew into one of the world's largest hotel networks; Toyoko Inn runs hundreds of hotels across Japan.
    ['OYO|oyo rooms', 'Toyoko Inn']),

  q('friends-character', 'Name a character from Friends', 'entertainment', 5,
    ['Ross|ross geller', 'Rachel|rachel green', 'Joey|joey tribbiani'],
    [
      'Chandler|chandler bing', 'Monica|monica geller', 'Phoebe|phoebe buffay', 'Gunther', 'Janice',
      'Mike|mike hannigan', 'Carol', 'Emily', 'Richard|richard burke', 'Ben', 'Ursula', 'Susan',
    ],
    // Marcel is Ross's monkey; Ugly Naked Guy lives across the street.
    ['Marcel|marcel the monkey', 'Ugly Naked Guy']),

  q('nut', 'Name a type of nut', 'food', 5,
    ['Peanut|monkey nut', 'Almond', 'Cashew'],
    ['Walnut', 'Hazelnut|cobnut|filbert', 'Pistachio', 'Brazil nut|brazil', 'Pecan', 'Macadamia', 'Chestnut', 'Pine nut', 'Coconut', 'Acorn'],
    // Kola nuts flavoured the first colas; candlenuts are so oily they were burned as candles.
    ['Kola nut|cola nut', 'Candlenut']),

  // ---------------------------------------------------------------- Extra set 3
  q('toy', 'Name a toy', 'everyday', 1,
    ['Teddy bear|teddy|soft toy', 'Lego', 'Barbie'],
    [
      'Doll', 'Ball', 'Yo-yo', 'Action figure', 'Toy car', 'Hot Wheels', "Rubik's Cube", 'Jigsaw|jigsaw puzzle|puzzle',
      'Kite', 'Skipping rope|jump rope', 'Spinning top', 'Slinky', 'Train set|toy train', 'Play-Doh|playdough',
      'Rocking horse', "Doll's house|dollhouse", 'Nerf gun|nerf', 'Scooter', 'Frisbee', 'Marbles',
      'Water pistol|water gun|squirt gun', 'Etch A Sketch', 'Transformers', 'Furby', 'Tamagotchi', 'Jack-in-the-box',
      'Fidget spinner', 'Pogo stick', 'Bubbles', 'Hula hoop', 'Remote control car|rc car', 'Kaleidoscope',
      'Bouncy ball', 'Toy soldiers|army men', 'Beanie Babies', 'Squishmallow', 'Polly Pocket', 'Sylvanian Families|calico critters',
    ],
    // Both are in the US National Toy Hall of Fame (2005 and 2008).
    ['Cardboard box', 'Stick']),

  q('can-fly', 'Name something that can fly', 'everyday', 1,
    ['Bird', 'Plane|aeroplane|airplane|aircraft|jet', 'Helicopter'],
    [
      'Bee|bumblebee', 'Butterfly', 'Kite', 'Drone', 'Rocket', 'Hot air balloon|balloon', 'Bat', 'Fly|housefly',
      'Superman', 'Dragon', 'Glider', 'Airship|blimp|zeppelin', 'Mosquito', 'Wasp', 'Eagle', 'Owl', 'Fairy',
      'Witch|broomstick', 'Pigeon', 'Paper aeroplane|paper plane|paper airplane', 'Frisbee', 'Dragonfly', 'Moth',
      'Ladybird|ladybug', 'Parrot', 'Seagull|gull', 'Duck', 'Peter Pan', 'Jetpack', 'Hang glider', 'Paraglider',
      'Space shuttle', 'Crow', 'Swan', 'Goose', 'Flying fish', 'Santa|father christmas',
    ],
    ['Sycamore seed|helicopter seed|maple seed', 'Dandelion seed|dandelion clock']),

  q('hot-drink', 'Name a hot drink', 'food', 2,
    ['Tea|cup of tea|cuppa', 'Coffee', 'Hot chocolate|cocoa|hot cocoa'],
    [
      'Latte', 'Cappuccino', 'Espresso', 'Green tea', 'Mocha', 'Americano', 'Flat white', 'Chai|chai latte',
      'Herbal tea|fruit tea', 'Peppermint tea|mint tea', 'Hot water|hot water and lemon', 'Mulled wine|gluhwein',
      'Horlicks', 'Ovaltine', 'Bovril', 'Hot toddy', 'Macchiato', 'Matcha|matcha latte', 'Earl Grey', 'Chamomile|camomile',
      'Rooibos|redbush', 'Hot milk|warm milk', 'Irish coffee', 'Cortado', 'Milo', 'Golden milk|turmeric latte', 'Oxo',
      'Mulled cider', 'Lemsip', 'Pumpkin spice latte', 'Hot Ribena', 'Yerba mate|mate', 'Babyccino', 'Masala chai',
    ],
    // Butter tea is drunk in Tibet; salep is a Turkish drink made from orchid roots.
    ['Butter tea|po cha', 'Salep|sahlab']),

  q('sweets', "Name a sweet or candy that isn't chocolate", 'brands', 2,
    ['Haribo', 'Skittles', 'Starburst|opal fruits'],
    [
      'Jelly Babies', 'Wine Gums', 'Fruit Pastilles', 'Gummy bears|jelly bears', 'Jelly beans|jelly belly',
      'Lollipop|lolly|chupa chups', 'Maoam', 'Sour Patch Kids', 'Love Hearts', 'Drumstick', 'Refreshers', 'Polo|polo mints',
      'Tic Tac', 'Mentos', "Werther's Original|werthers", 'Jolly Rancher', 'Twizzlers', 'Nerds', 'Airheads',
      'Laffy Taffy', 'Warheads', 'Life Savers', 'Swedish Fish', 'Toxic Waste', 'Candy floss|cotton candy',
      'Parma Violets', 'Black Jacks', 'Fruit Salad', 'Rhubarb and custard', 'Sherbet lemons|sherbet', 'Liquorice|licorice',
      'Candy cane', 'Marshmallows', 'Toffee', 'Gobstopper|jawbreaker', 'Fudge', 'Rock|seaside rock', 'Humbugs',
      'Turkish delight', 'Fizzers',
    ],
    // Kendal Mint Cake went up Everest in 1953; Pontefract cakes are liquorice sweets from Yorkshire.
    ['Kendal Mint Cake|mint cake', 'Pontefract cakes']),

  q('star-wars', 'Name a Star Wars character', 'entertainment', 3,
    ['Darth Vader|vader|anakin skywalker|anakin', 'Luke Skywalker|luke', 'Yoda'],
    [
      'Han Solo|han', 'Princess Leia|leia', 'Chewbacca|chewie', 'R2-D2|r2d2', 'C-3PO|c3po',
      'Obi-Wan Kenobi|obi wan|kenobi', 'Darth Maul|maul', 'Emperor Palpatine|palpatine|the emperor|darth sidious',
      'Boba Fett', 'Jabba the Hutt|jabba', 'Grogu|baby yoda', 'Kylo Ren', 'Rey', 'BB-8|bb8', 'Stormtrooper',
      'Lando Calrissian|lando', 'Padmé Amidala|padme', 'Jar Jar Binks|jar jar', 'Mace Windu', 'Qui-Gon Jinn|qui gon',
      'Count Dooku|dooku', 'General Grievous|grievous', 'Finn', 'Poe Dameron|poe', 'The Mandalorian|din djarin|mando',
      'Ahsoka Tano|ahsoka', 'Ewok|wicket', 'Admiral Ackbar|ackbar', 'Greedo', 'Grand Moff Tarkin|tarkin', 'Snoke',
      'Cassian Andor|andor', 'Jyn Erso', 'Captain Phasma|phasma', 'Porg', 'Wedge Antilles',
    ],
    // Max Rebo leads the band in Jabba's palace; Salacious Crumb is Jabba's cackling pet.
    ['Max Rebo', 'Salacious Crumb']),

  q('indian-dish', "Name a dish you'd order at an Indian restaurant", 'food', 3,
    ['Chicken tikka masala|tikka masala', 'Korma|chicken korma', 'Butter chicken|murgh makhani'],
    [
      'Naan|naan bread|nan', 'Onion bhaji|bhaji', 'Poppadoms|poppadum|papadum', 'Biryani', 'Vindaloo', 'Jalfrezi',
      'Madras', 'Balti', 'Rogan josh', 'Bhuna', 'Samosa', 'Pilau rice|pilau', 'Tandoori chicken|tandoori',
      'Dal|dhal|daal', 'Saag aloo|saag', 'Bombay potatoes|bombay aloo', 'Pakora', 'Dopiaza', 'Dhansak', 'Pasanda',
      'Chicken tikka|tikka', 'Aloo gobi', 'Chana masala|chole', 'Palak paneer|saag paneer', 'Paneer tikka', 'Keema',
      'Chapati|roti', 'Paratha', 'Raita', 'Mango chutney', 'Masala dosa|dosa', 'Mango lassi|lassi', 'Kulfi',
      'Gulab jamun', 'Chicken 65', 'Lamb chops', 'Puri',
    ],
    // Phaal, the hottest curry on the menu, was invented in British curry houses; a kati roll is Kolkata street food.
    ['Phaal|phall', 'Kati roll|kathi roll']),

  q('desert', 'Name a desert', 'places', 4,
    ['Sahara|sahara desert', 'Gobi|gobi desert', 'Kalahari|kalahari desert'],
    [
      'Mojave|mojave desert|mohave', 'Atacama|atacama desert', 'Arabian Desert|arabian', 'Death Valley',
      'Sonoran|sonoran desert', 'Thar|thar desert|great indian desert', 'Namib|namib desert',
      'Great Victoria Desert|great victoria', 'Simpson Desert|simpson', 'Negev|negev desert',
      'Taklamakan|taklamakan desert|taklimakan', 'Chihuahuan|chihuahuan desert', 'Great Basin|great basin desert',
      'Patagonian Desert|patagonian', 'Syrian Desert|syrian', 'Karakum|karakum desert|kara kum',
      'Kyzylkum|kyzylkum desert|kyzyl kum', 'Gibson Desert|gibson', 'Great Sandy Desert|great sandy',
      'Danakil|danakil desert', 'Wadi Rum', "Rub' al Khali|empty quarter", 'Painted Desert', 'Sinai|sinai desert',
      'Judean Desert|judean', 'Libyan Desert|libyan', 'Nubian Desert|nubian', 'Tanami|tanami desert',
      'Black Rock Desert|black rock', 'Dasht-e Kavir|kavir', 'Lut|lut desert|dasht e lut', 'Ténéré|tenere desert',
      'Colorado Desert', 'Strzelecki Desert|strzelecki', 'Arctic|arctic desert',
    ],
    // Antarctica is the largest desert on Earth; Tabernas in Spain is mainland Europe's only desert.
    ['Antarctica|antarctic desert|antarctic', 'Tabernas|tabernas desert']),

  q('bone', 'Name a bone in the human body', 'everyday', 4,
    ['Skull|cranium', 'Femur|thigh bone', 'Rib|ribcage|rib cage'],
    [
      'Spine|backbone|spinal column', 'Tibia|shin bone', 'Fibula', 'Humerus|funny bone', 'Pelvis|hip bone',
      'Collarbone|clavicle', 'Kneecap|patella', 'Radius', 'Ulna', 'Jawbone|jaw|mandible', 'Vertebra|vertebrae',
      'Sternum|breastbone', 'Shoulder blade|scapula', 'Coccyx|tailbone', 'Cheekbone|zygomatic bone', 'Stapes|stirrup',
      'Metacarpal', 'Metatarsal', 'Phalanges|phalanx|finger bone|toe bone', 'Carpal|wrist bone', 'Tarsal',
      'Talus|ankle bone', 'Heel bone|calcaneus', 'Sacrum', 'Incus|anvil', 'Malleus|hammer', 'Ilium', 'Ischium',
      'Scaphoid', 'Nasal bone', 'Maxilla', 'Occipital bone|occipital', 'Parietal bone|parietal', 'Frontal bone',
      'Temporal bone', 'Sphenoid', 'Ethmoid', 'Pubis',
    ],
    // The hyoid is the only bone not joined to another; the fabella is a small bone behind the knee some people have.
    ['Hyoid|hyoid bone', 'Fabella']),

  q('f1-team', 'Name a Formula 1 team', 'sport', 5,
    ['Ferrari', 'Mercedes', 'Red Bull'],
    [
      'McLaren', 'Williams', 'Aston Martin|racing point|force india', 'Alpine', 'Haas',
      'Racing Bulls|rb|toro rosso|alphatauri|minardi', 'Audi|sauber|kick sauber|alfa romeo', 'Lotus',
      'Renault|benetton', 'Jordan', 'Cadillac', 'Brawn GP|brawn',
    ],
    // Both are former champion teams: Tyrrell with Jackie Stewart, Brabham with its founder Jack Brabham.
    ['Tyrrell', 'Brabham']),

  q('muppet', 'Name a character from The Muppet Show', 'entertainment', 5,
    ['Kermit|kermit the frog', 'Miss Piggy|piggy', 'Fozzie|fozzie bear'],
    [
      'Gonzo', 'Animal', 'Swedish Chef', 'Beaker', 'Statler', 'Waldorf', 'Rowlf|rowlf the dog', 'Scooter',
      'Dr Bunsen Honeydew|bunsen honeydew|bunsen', 'Rizzo|rizzo the rat', 'Sam Eagle|sam the eagle', 'Sweetums',
    ],
    ['Uncle Deadly', 'Lew Zealand']),

  // ---------------------------------------------------------------- Extra set 4
  q('furniture', 'Name a piece of furniture', 'everyday', 1,
    ['Chair', 'Table', 'Sofa|couch|settee'],
    [
      'Bed', 'Wardrobe|armoire', 'Desk', 'Bookcase|bookshelf', 'Stool|bar stool', 'Chest of drawers|drawers|dresser',
      'Armchair', 'Cupboard|cabinet', 'Bench', 'Coffee table', 'Ottoman|footstool|pouffe', 'Bunk bed', 'Shelf|shelves',
      'Sideboard', 'Futon', 'Recliner', 'Rocking chair', 'Bean bag', 'Bedside table|nightstand|bedside cabinet',
      'TV stand|tv unit', 'Dining table', 'Cot|crib', 'Sofa bed', 'Coat stand|hat stand', 'Filing cabinet',
      'Chaise longue', 'Love seat', 'Highchair', 'Dressing table|vanity', 'Display cabinet', 'Blanket box|trunk',
      'Hammock', 'Headboard',
    ],
    // A whatnot is a Victorian stand of open shelves; a davenport is a writing desk in Britain and a sofa in America.
    ['Whatnot', 'Davenport']),

  q('forest-animal', 'Name an animal that lives in a forest', 'nature', 2,
    ['Deer', 'Bear', 'Squirrel'],
    [
      'Fox', 'Wolf', 'Owl', 'Rabbit', 'Badger', 'Hedgehog', 'Raccoon', 'Wild boar|boar', 'Moose', 'Woodpecker',
      'Chipmunk', 'Skunk', 'Porcupine', 'Lynx', 'Elk', 'Beaver', 'Mouse', 'Bat', 'Frog', 'Snake', 'Monkey',
      'Orangutan', 'Jaguar', 'Gorilla', 'Sloth', 'Tiger', 'Bobcat', 'Pine marten', 'Possum|opossum', 'Weasel', 'Stoat',
      'Toucan', 'Panda|giant panda', 'Koala', 'Red panda', 'Leopard', 'Cougar|puma|mountain lion', 'Spider',
    ],
    // The okapi is a forest giraffe; tree kangaroos climb in the rainforests of New Guinea.
    ['Okapi', 'Tree kangaroo']),

  q('soup', 'Name a type of soup', 'food', 2,
    ['Tomato|tomato soup|cream of tomato', 'Chicken noodle|chicken|chicken soup', 'Mushroom|cream of mushroom'],
    [
      'Vegetable', 'Minestrone', 'Leek and potato|potato and leek', 'French onion|onion', 'Pea and ham|split pea',
      'Carrot and coriander', 'Lentil', 'Butternut squash|squash', 'Broccoli and stilton|broccoli', 'Clam chowder|chowder',
      'Gazpacho', 'Miso', 'Pho', 'Ramen', 'Borscht|beetroot soup', 'Oxtail', 'Scotch broth', 'Cock-a-leekie', 'Gumbo',
      'Lobster bisque|bisque', 'Mulligatawny', 'Wonton', 'Bouillabaisse', 'Cullen skink', 'Matzo ball', 'Pumpkin',
      'Tom yum', 'Hot and sour', 'Laksa', 'Chicken and sweetcorn', 'Goulash', 'Potato', 'Beef and barley',
    ],
    // Bird's nest soup is made from swiftlet nests; mock turtle soup gave Alice in Wonderland its Mock Turtle.
    ["Bird's nest soup|birds nest", 'Mock turtle|mock turtle soup']),

  q('superpower', 'Name a superpower', 'entertainment', 2,
    ['Flying|flight|fly', 'Invisibility|invisible|being invisible', 'Super strength|strength'],
    [
      'Teleportation|teleport', 'Mind reading|telepathy|reading minds', 'Super speed|speed', 'X-ray vision',
      'Time travel', 'Shape-shifting|shapeshifting', 'Laser eyes|heat vision|laser vision', 'Healing',
      'Immortality|living forever', 'Telekinesis|moving things with your mind', 'Invincibility|invulnerability',
      'Breathing underwater|water breathing', 'Ice powers', 'Fire powers|fire|pyrokinesis', 'Mind control',
      'Stretching|elasticity', 'Shrinking', 'Weather control', 'Night vision', 'Wall crawling|climbing walls',
      'Super hearing', 'Regeneration', 'Electricity|lightning', 'Magnetism', 'Force field', 'Duplication|cloning',
      'Spider-sense', 'Talking to animals', 'Stopping time|freezing time', 'Super intelligence|genius',
      'Web slinging|webs', 'Magic', 'Seeing the future|precognition',
    ],
    // Batman's only "power" is his fortune; Superman really had super-ventriloquism in 1950s comics.
    ['Being rich|money|wealth', 'Super ventriloquism']),

  q('island', 'Name an island', 'places', 3,
    ['Hawaii', 'Jamaica', 'Ibiza'],
    [
      'Isle of Wight', 'Majorca|mallorca', 'Tenerife', 'Bali', 'Iceland', 'Ireland', 'Great Britain|britain', 'Sicily',
      'Crete', 'Cyprus', 'Malta', 'Madagascar', 'Greenland', 'Barbados', 'Cuba', 'Isle of Man', 'Sardinia', 'Corsica',
      'Santorini', 'Mykonos', 'Corfu', 'Tasmania', 'Sri Lanka', 'Lanzarote', 'Gran Canaria', 'Fiji', 'Zanzibar',
      'Borneo', 'Bermuda', 'Long Island', 'Manhattan', 'Anglesey', 'Skye|isle of skye', 'Jersey', 'Guernsey', 'Rhodes',
      'Phuket', 'Capri', 'Easter Island', 'Alcatraz',
    ],
    // Lindisfarne is cut off by the tide twice a day; Bouvet Island is the most remote island on Earth.
    ['Lindisfarne|holy island', 'Bouvet Island|bouvet']),

  q('streaming-service', 'Name a streaming service', 'brands', 3,
    ['Netflix', 'Disney+|disney plus', 'Amazon Prime Video|amazon prime|prime video|prime'],
    [
      'YouTube', 'Spotify', 'Apple TV|apple tv plus', 'Hulu', 'HBO Max|max|hbo', 'Paramount Plus|paramount', 'Peacock',
      'NOW|now tv', 'BBC iPlayer|iplayer', 'ITVX|itv hub', 'Channel 4|all 4', 'Twitch', 'Crunchyroll', 'Tubi',
      'Pluto TV', 'Discovery+|discovery plus', 'Sky Go', 'Apple Music', 'Amazon Music', 'Deezer', 'Tidal', 'SoundCloud',
      'Pandora', 'Mubi', 'Shudder', 'DAZN', 'ESPN+|espn plus', 'BritBox', 'Plex', 'Sling|sling tv', 'Fubo|fubotv', 'Kick',
    ],
    // Quibi launched in 2020 and shut six months later; Napster came back as a legal streaming service.
    ['Quibi', 'Napster']),

  q('gemstone', 'Name a gemstone', 'nature', 4,
    ['Diamond', 'Ruby', 'Emerald'],
    [
      'Sapphire', 'Amethyst', 'Pearl', 'Opal', 'Topaz', 'Jade', 'Garnet', 'Aquamarine', 'Turquoise', 'Onyx', 'Peridot',
      'Citrine', 'Tanzanite', 'Moonstone', 'Lapis lazuli|lapis', "Tiger's eye", 'Amber', 'Jasper', 'Quartz|rose quartz',
      'Coral', 'Malachite', 'Obsidian', 'Agate', 'Tourmaline', 'Zircon', 'Alexandrite', 'Spinel', 'Bloodstone',
      'Morganite', 'Jet', 'Kunzite', 'Beryl', 'Carnelian', 'Iolite', 'Sunstone',
    ],
    // Painite was once the rarest mineral known; ammolite is made from fossilised ammonite shells.
    ['Painite', 'Ammolite']),

  q('us-president', 'Name a US president', 'people', 4,
    ['Abraham Lincoln|lincoln|abe lincoln', 'Donald Trump|trump', 'George Washington|washington'],
    [
      'Barack Obama|obama', 'Joe Biden|biden', 'John F. Kennedy|jfk|kennedy|john kennedy', 'Bill Clinton|clinton',
      'George W. Bush|bush|george bush|dubya', 'Ronald Reagan|reagan', 'Franklin D. Roosevelt|fdr|franklin roosevelt',
      'Theodore Roosevelt|teddy roosevelt', 'Thomas Jefferson|jefferson', 'Richard Nixon|nixon',
      'Jimmy Carter|carter', 'Dwight D. Eisenhower|eisenhower|ike', 'Harry S. Truman|truman', 'Andrew Jackson|jackson',
      'John Adams|adams', 'Lyndon B. Johnson|lbj|lyndon johnson', 'George H. W. Bush|george hw bush|bush senior',
      'Gerald Ford|ford', 'James Madison|madison', 'Ulysses S. Grant|grant', 'Woodrow Wilson|wilson',
      'James Monroe|monroe', 'John Quincy Adams', 'Calvin Coolidge|coolidge', 'Herbert Hoover|hoover',
      'William McKinley|mckinley', 'William Howard Taft|taft', 'Grover Cleveland|cleveland', 'James K. Polk|polk',
      'Andrew Johnson', 'Martin Van Buren|van buren', 'James Buchanan|buchanan', 'Warren G. Harding|harding',
      'Rutherford B. Hayes|hayes', 'Zachary Taylor', 'Chester A. Arthur|chester arthur', 'James A. Garfield|garfield',
      'Benjamin Harrison|harrison', 'Franklin Pierce|pierce', 'John Tyler|tyler',
    ],
    // William Henry Harrison served 31 days; Millard Fillmore is famously the most forgotten president.
    ['William Henry Harrison', 'Millard Fillmore|fillmore']),

  q('star-sign', 'Name a star sign', 'everyday', 5,
    ['Leo', 'Scorpio', 'Gemini'],
    ['Aries', 'Virgo', 'Cancer', 'Libra', 'Sagittarius', 'Taurus', 'Capricorn', 'Aquarius', 'Pisces'],
    // The sun also passes through Ophiuchus, the "13th sign" of the zodiac.
    ['Ophiuchus']),

  q('toy-story', 'Name a character from Toy Story', 'entertainment', 5,
    ['Woody|sheriff woody', 'Buzz Lightyear|buzz', 'Jessie'],
    [
      'Mr Potato Head|potato head', 'Rex', 'Slinky|slinky dog', 'Hamm', 'Bo Peep|bo', 'Bullseye', 'Andy',
      'Lotso|lotso huggin bear', 'Sid', 'Aliens|little green men', 'Zurg|emperor zurg', 'Forky',
    ],
    // Wheezy is the squeakless penguin; Stinky Pete is the Prospector in Toy Story 2.
    ['Wheezy', 'Stinky Pete|the prospector']),

  // ---------------------------------------------------------------- Extra set 5
  q('chore', 'Name a household chore', 'everyday', 1,
    [
      'Washing up|doing the dishes|dishes|washing the dishes', 'Hoovering|vacuuming|hoover|vacuum',
      'Laundry|washing|doing the washing|washing clothes',
    ],
    [
      'Dusting', 'Ironing', 'Cooking', 'Taking out the bins|bins|taking out the trash|trash|rubbish', 'Making the bed',
      'Mopping', 'Tidying|tidying up|cleaning up', 'Sweeping', 'Cleaning the toilet|toilet', 'Cleaning the bathroom',
      'Mowing the lawn|mowing|cutting the grass', 'Gardening', 'Walking the dog', 'Food shopping|shopping|grocery shopping',
      'Cleaning the windows|windows', 'Feeding the pets|feeding the cat|feeding the dog', 'Washing the car',
      'Changing the sheets|changing the bed', 'Emptying the dishwasher|loading the dishwasher|unloading the dishwasher',
      'Folding clothes|folding laundry|putting clothes away', 'Wiping the table|wiping surfaces',
      'Setting the table|laying the table', 'Cleaning the oven', 'Weeding', 'Recycling', 'Polishing',
      'Hanging out the washing|hanging the washing', 'Decluttering', 'Cleaning the fridge', 'Scrubbing',
      'Cleaning the gutters|gutters', 'Raking leaves',
    ],
    ['Descaling the kettle|descaling', 'Defrosting the freezer|defrosting']),

  q('nursery-rhyme', 'Name a nursery rhyme', 'entertainment', 2,
    ['Twinkle Twinkle Little Star|twinkle twinkle', 'Humpty Dumpty', 'Baa Baa Black Sheep'],
    [
      'Mary Had a Little Lamb', 'Incy Wincy Spider|itsy bitsy spider', 'Jack and Jill', 'Hickory Dickory Dock',
      'Old MacDonald|old macdonald had a farm|old mcdonald', 'Row Row Row Your Boat', 'The Wheels on the Bus',
      'Hey Diddle Diddle', 'Little Miss Muffet', 'London Bridge Is Falling Down|london bridge',
      "Ring a Ring o' Roses|ring around the rosie", 'Three Blind Mice', 'Little Bo Peep', 'Pop Goes the Weasel',
      'Sing a Song of Sixpence', 'Polly Put the Kettle On', 'The Grand Old Duke of York|duke of york',
      'Oranges and Lemons', 'Old King Cole', 'Ding Dong Bell', 'Hot Cross Buns', 'Rock-a-bye Baby|hush a bye baby',
      'Little Jack Horner', 'Mary Mary Quite Contrary', 'Pat-a-cake', 'Georgie Porgie', 'Little Boy Blue',
      'Doctor Foster', 'This Little Piggy', 'Old Mother Hubbard', 'Peter Piper', 'The Muffin Man', 'Wee Willie Winkie',
      'Jack Be Nimble', 'Five Little Ducks', 'Hush Little Baby',
    ],
    ['Solomon Grundy', 'Goosey Goosey Gander']),

  q('phobia', 'Name something people are scared of', 'everyday', 2,
    ['Spiders', 'Heights', 'Snakes'],
    [
      'The dark|darkness', 'Clowns', 'Needles|injections', 'Death|dying', 'Flying', 'Dentist', 'Public speaking',
      'Sharks', 'Deep water|drowning', 'Ghosts', 'Small spaces|enclosed spaces|claustrophobia', 'Dogs', 'Wasps', 'Bees',
      'Thunder|thunderstorms|lightning', 'Failure', 'Being alone|loneliness', 'Rats', 'Blood', 'Crowds', 'Germs',
      'Birds', 'Mice', 'Holes|trypophobia', 'Moths', 'Doctors', 'Lifts|elevators', 'Exams|tests', 'Commitment',
      'Dolls', 'Insects|bugs', 'Fire', 'Monsters', 'Zombies', 'Being sick|vomit', 'Cockroaches', 'Getting old',
      'Rejection', 'The unknown', 'Bats',
    ],
    // Hippopotomonstrosesquippedaliophobia and arachibutyrophobia are both real, if jokey, phobia names.
    ['Long words|hippopotomonstrosesquippedaliophobia', 'Peanut butter sticking to the roof of your mouth|arachibutyrophobia']),

  q('day-out', 'Name somewhere you might go on a day out', 'places', 2,
    ['Zoo', 'Beach|seaside', 'Theme park|amusement park'],
    [
      'Cinema|movies', 'Museum', 'Park', 'Aquarium', 'Shopping centre|mall|shopping mall', 'Castle',
      'Farm|petting farm|city farm', 'Bowling|bowling alley', 'Restaurant', 'Safari park|wildlife park', 'Water park',
      'Funfair|fair|fairground', 'Stately home', 'Countryside', 'Lake', 'Woods|forest', 'Mountains', 'Art gallery|gallery',
      'Theatre|theater', 'Concert', 'Football match|football game', 'Ice rink|ice skating', 'Trampoline park', 'Soft play',
      'Swimming pool|swimming|pool', 'Escape room', 'Pub', 'Garden centre', 'Mini golf|crazy golf|adventure golf',
      'Go-karting', 'Botanical gardens', 'Waterfall', 'Festival', 'Pier', 'Picnic', 'London', 'Paris', 'Climbing wall',
    ],
    // Both are real British attractions: model villages, and the Derwent Pencil Museum in Keswick.
    ['Model village', 'Pencil museum']),

  q('band', 'Name a famous band', 'entertainment', 3,
    ['The Beatles', 'Queen', 'Coldplay'],
    [
      'The Rolling Stones|stones', 'ABBA', 'One Direction|1d', 'Oasis', 'Little Mix', 'BTS', 'Spice Girls', 'Take That',
      'U2', 'Arctic Monkeys', 'Nirvana', 'Led Zeppelin', 'Pink Floyd', 'AC/DC|acdc', 'Metallica',
      "Guns N' Roses|guns and roses", 'Maroon 5', 'Imagine Dragons', 'Fleetwood Mac', 'The Who', 'Linkin Park',
      'Green Day', 'Westlife', 'McFly', 'The Killers', 'Radiohead', 'Blur', 'Red Hot Chili Peppers|rhcp', 'Bon Jovi',
      'The Jackson 5|jackson five', 'Bee Gees', "Destiny's Child", 'Blackpink', 'Girls Aloud', 'Black Sabbath',
      'Iron Maiden', 'Foo Fighters', 'Muse', 'Busted', 'The Beach Boys',
    ],
    // Gorillaz are a cartoon band; The Wombles had real top-ten hits in the 1970s.
    ['Gorillaz', 'The Wombles']),

  q('chinese-takeaway', 'Name a dish from a Chinese takeaway', 'food', 3,
    ['Sweet and sour chicken|sweet and sour', 'Chow mein|chicken chow mein', 'Egg fried rice|fried rice'],
    [
      'Spring rolls', 'Crispy duck|crispy aromatic duck|duck pancakes', 'Prawn crackers', 'Chicken balls',
      'Kung pao chicken|kung po chicken', 'Chop suey', 'Dumplings|dim sum', 'Wonton', 'Orange chicken',
      "General Tso's chicken|general tsos", 'Beef in black bean sauce|black bean beef', 'Sesame prawn toast|prawn toast',
      'Singapore noodles', 'Salt and pepper chips', 'Salt and pepper chicken', 'Chicken satay|satay',
      'Char siu|char siu pork|bbq pork', 'Peking duck', 'Hot and sour soup', 'Crispy chilli beef|crispy shredded beef',
      'Lo mein', 'Egg rolls', 'Fortune cookies', 'Bao|bao buns', 'Mapo tofu', 'Egg foo young|egg fu yung',
      'Curry sauce|chinese curry', 'Chicken and cashew|cashew chicken', 'Spare ribs|ribs', 'Sweet chilli chicken',
      'Lemon chicken', 'Honey chilli chicken', 'Chicken and sweetcorn soup', 'Beef and broccoli', 'Sweet and sour pork',],
    // Takeaway "crispy seaweed" is usually shredded spring greens; bang bang chicken is a Sichuan cold dish.
    ['Crispy seaweed|seaweed', 'Bang bang chicken']),

  q('simpsons', 'Name a character from The Simpsons', 'entertainment', 4,
    ['Homer|homer simpson', 'Bart|bart simpson', 'Marge|marge simpson'],
    [
      'Lisa|lisa simpson', 'Maggie|maggie simpson', 'Mr Burns|burns|montgomery burns', 'Ned Flanders|flanders|ned',
      'Moe|moe szyslak', 'Krusty|krusty the clown', 'Milhouse', 'Apu', 'Smithers|waylon smithers', 'Barney|barney gumble',
      'Ralph Wiggum|ralph', 'Chief Wiggum|wiggum|clancy wiggum', 'Principal Skinner|skinner', 'Nelson|nelson muntz',
      'Sideshow Bob', 'Grandpa Simpson|grandpa|abe simpson', 'Patty', 'Selma', 'Comic Book Guy',
      'Groundskeeper Willie|willie', 'Otto', 'Mrs Krabappel|edna krabappel|krabappel', 'Lenny', 'Carl', 'Itchy',
      'Scratchy', "Santa's Little Helper", 'Snowball', 'Martin Prince|martin', 'Dr Hibbert|hibbert',
      'Mayor Quimby|quimby', 'Professor Frink|frink', 'Kang', 'Kodos', 'Duffman', 'Fat Tony', 'Troy McClure',
      'Hans Moleman', 'Superintendent Chalmers|chalmers', 'Disco Stu',
    ],
    // Jebediah Springfield founded the town; Sideshow Mel is Krusty's bone-haired sidekick.
    ['Jebediah Springfield', 'Sideshow Mel']),

  q('boxer', 'Name a famous boxer', 'sport', 4,
    ['Muhammad Ali|ali|cassius clay', 'Mike Tyson|tyson', 'Anthony Joshua|joshua|aj'],
    [
      'Tyson Fury|fury', 'Floyd Mayweather|mayweather', 'Manny Pacquiao|pacquiao', 'Rocky Marciano|marciano|rocky',
      'Joe Frazier|frazier', 'George Foreman|foreman', 'Sugar Ray Leonard', 'Sugar Ray Robinson', 'Lennox Lewis',
      'Frank Bruno|bruno', 'Amir Khan', 'Canelo Álvarez|canelo', 'Oleksandr Usyk|usyk', 'Deontay Wilder|wilder',
      'Evander Holyfield|holyfield', 'Joe Louis', 'Jake Paul', 'Chris Eubank', 'Nigel Benn', 'Prince Naseem|naseem hamed',
      'Ricky Hatton|hatton', 'Carl Froch|froch', 'Joe Calzaghe|calzaghe', 'Katie Taylor', 'Nicola Adams',
      'Claressa Shields', 'Gennady Golovkin|golovkin|ggg', 'Wladimir Klitschko|klitschko', 'Vitali Klitschko',
      'Oscar De La Hoya|de la hoya', 'Marvin Hagler|marvelous marvin hagler', 'Roberto Durán|duran', 'Jack Dempsey',
      'Thomas Hearns', 'Barry McGuigan', 'Henry Cooper', 'Terence Crawford', 'KSI',
    ],
    // Jack Johnson was the first Black world heavyweight champion (1908); Daniel Mendoza was champion in the 1790s.
    ['Jack Johnson', 'Daniel Mendoza|mendoza']),

  q('winter-olympic-sport', 'Name a sport in the Winter Olympics', 'sport', 5,
    ['Skiing|alpine skiing|downhill|slalom', 'Ice hockey', 'Figure skating|ice skating|skating'],
    [
      'Snowboarding', 'Curling', 'Bobsleigh|bobsled', 'Speed skating', 'Luge', 'Skeleton', 'Ski jumping', 'Biathlon',
      'Cross-country skiing|nordic skiing', 'Freestyle skiing|moguls|aerials|ski cross', 'Short track',
      'Nordic combined',
    ],
    // Ski mountaineering made its Olympic debut at Milan Cortina 2026.
    ['Ski mountaineering|skimo']),

  q('kardashian', 'Name a member of the Kardashian-Jenner family', 'people', 5,
    ['Kim|kim kardashian', 'Kylie|kylie jenner', 'Khloé|khloe kardashian'],
    [
      'Kourtney|kourtney kardashian', 'Kendall|kendall jenner', 'Kris|kris jenner', 'Rob|rob kardashian',
      'Caitlyn|caitlyn jenner|bruce jenner', 'North|north west', 'Robert Kardashian', 'Stormi', 'Mason|mason disick',
      'Penelope|penelope disick', 'True|true thompson', 'Saint|saint west',
    ],
    // Chicago is Kim's younger daughter; Brody Jenner is Caitlyn's son.
    ['Chicago|chicago west', 'Brody Jenner']),

  // ---------------------------------------------------------------- Extra set 6
  q('garden', 'Name something you find in a garden', 'everyday', 2,
    ['Flowers', 'Grass|lawn', 'Trees'],
    [
      'Shed', 'Plants', 'Bench|garden bench', 'Gnome|garden gnome', 'Pond', 'Fence', 'Hose|hosepipe',
      'Lawnmower|mower', 'Bird feeder|bird table', 'Swing', 'Trampoline', 'Barbecue|bbq|grill', 'Patio', 'Greenhouse',
      'Wheelbarrow', 'Watering can', 'Weeds', 'Bushes|hedge|shrubs', 'Worms', 'Snails', 'Bees', 'Birds', 'Rake',
      'Spade|shovel', 'Washing line|clothesline', 'Compost heap|compost', 'Vegetable patch|vegetables', 'Path', 'Gate',
      'Garden furniture|table and chairs', 'Fountain', 'Hot tub', 'Paddling pool', 'Statue', 'Bird bath', 'Butterflies',
      'Hedgehog', 'Sundial', 'Rocks|stones', 'Leaves', 'Slugs',],
    // A ha-ha is a sunken wall that keeps livestock out without blocking the view; a folly is a purely decorative building.
    ['Ha-ha|haha', 'Folly']),

  q('stripes', 'Name something that has stripes', 'everyday', 2,
    ['Zebra', 'Tiger', 'Bee|bumblebee'],
    [
      'Candy cane', 'Zebra crossing|crosswalk', 'Barcode', 'American flag|us flag|stars and stripes', 'Referee shirt|referee',
      'Wasp', 'Skunk', "Barber's pole|barber pole", 'Deckchair', 'Humbug', 'Football shirt|football kit',
      'Pyjamas|pajamas', 'Tabby cat|tabby', 'Clownfish', 'Ring-tailed lemur|lemur', 'Badger', 'Chipmunk', 'Raccoon',
      'Prison uniform', 'Jumper|sweater', 'Tie', 'Breton top|sailor top', 'Road markings', 'Rugby shirt', 'Toothpaste',
      'Scarf', 'Socks', 'Coral snake', 'Tiger shark', 'Rainbow', 'Beach towel', 'Awning', 'Mackerel',
    ],
    // Jupiter's cloud bands are its stripes; a sergeant wears three stripes on each sleeve.
    ['Jupiter', 'Sergeant']),

  q('party-game', 'Name a party game', 'entertainment', 2,
    ['Musical chairs', 'Pass the parcel', 'Pin the tail on the donkey|pin the tail'],
    [
      'Musical statues', 'Hide and seek', 'Charades', 'Twister', 'Musical bumps', 'Sleeping lions|dead fish|dead lions',
      'Truth or dare', 'Spin the bottle', 'Limbo', 'Piñata', 'Simon says', 'Duck duck goose', 'Hot potato', 'Sardines',
      'Wink murder|murder in the dark', 'Bobbing for apples|apple bobbing', 'Treasure hunt|scavenger hunt', 'Karaoke',
      'Pictionary', 'Heads Up', 'Never have I ever', 'Egg and spoon race', 'Sack race', 'Three-legged race', 'Tag|tig|it',
      'Mafia|werewolf', 'Two truths and a lie', 'Would you rather', 'Chinese whispers|telephone|broken telephone',
      'Who am I|post-it note game', 'Hangman', 'Corners', "Grandmother's footsteps", "What's the time Mr Wolf",],
    // The chocolate game: roll a six, then eat a bar with a knife and fork while wearing a hat, scarf and gloves.
    ['Chocolate game|chocolate dice game', 'Squeak piggy squeak']),

  q('biscuit', 'Name a biscuit or cookie', 'food', 2,
    ['Digestive|chocolate digestive', 'Chocolate chip cookie|chocolate chip|choc chip cookie', 'Oreo'],
    [
      'Custard cream', 'Bourbon', 'Jammie Dodger', 'Hobnob', 'Rich Tea', 'Shortbread', 'Ginger nut|ginger snap|gingersnap',
      'Jaffa Cake', 'Party Ring', 'Fig roll', 'Pink wafer|wafer', 'Malted milk', 'Nice', 'Penguin', 'Club', 'Chips Ahoy',
      'Nutter Butter', 'Snickerdoodle', 'Oatmeal raisin|oat and raisin', 'Graham cracker', 'Biscoff|lotus biscoff',
      'Garibaldi', 'Wagon Wheel', "Tunnock's caramel wafer|caramel wafer", 'Fig Newton', 'Animal crackers', 'Milano',
      'Thin Mints', 'Macaron', 'Florentine', 'Amaretti', 'Biscotti', 'Gingerbread|gingerbread man',
      'Ladyfingers|sponge fingers|savoiardi', 'Peanut butter cookie', 'Fortune cookie', 'Bourbon cream', 'Viennese whirl',
    ],
    // Hardtack (ship's biscuit) fed sailors for centuries; the Bath Oliver was invented by an 18th-century doctor.
    ["Hardtack|ship's biscuit", 'Bath Oliver']),

  q('dance', 'Name a type of dance', 'entertainment', 3,
    ['Salsa', 'Ballet', 'Tango'],
    [
      'Waltz', 'Hip hop', 'Breakdancing|breaking|breakdance', 'Tap|tap dancing', 'Cha-cha|cha cha cha', 'Foxtrot', 'Samba',
      'Rumba', 'Jive', 'Charleston', 'Disco', 'Line dancing', 'Irish dancing|riverdance', 'Flamenco', 'Ballroom',
      'Contemporary', 'Jazz', 'Macarena', 'Floss', 'Twist', 'Conga', 'Limbo', 'Belly dancing', 'Paso doble', 'Quickstep',
      'Swing', 'Lindy hop', 'Moonwalk', 'Zumba', 'Bollywood', 'Morris dancing', 'Ceilidh', 'Square dance', 'Hula', 'Polka',
      'Highland dancing|highland fling', 'Can-can|cancan', 'Krumping', 'Street dance',
    ],
    // The haka is a Maori war dance; dabke is a line dance from the Levant.
    ['Haka', 'Dabke']),

  q('author', 'Name a famous author', 'people', 3,
    ['J. K. Rowling|jk rowling|rowling', 'William Shakespeare|shakespeare', 'Roald Dahl|dahl'],
    [
      'Charles Dickens|dickens', 'Jane Austen|austen', 'Stephen King', 'Agatha Christie', 'J. R. R. Tolkien|tolkien',
      'George Orwell|orwell', 'Mark Twain', 'David Walliams|walliams', 'Ernest Hemingway|hemingway', 'Enid Blyton|blyton',
      'C. S. Lewis|cs lewis', 'Dr Seuss|seuss', 'Charlotte Brontë|bronte', 'Emily Brontë', 'Leo Tolstoy|tolstoy',
      'F. Scott Fitzgerald|fitzgerald', 'Oscar Wilde', 'Lewis Carroll', 'Mary Shelley', 'Jacqueline Wilson',
      'Julia Donaldson', 'Beatrix Potter', 'Edgar Allan Poe|poe', 'Harper Lee', 'Virginia Woolf', 'Homer',
      'Arthur Conan Doyle|conan doyle', 'Terry Pratchett|pratchett', 'John Steinbeck|steinbeck', 'Maya Angelou',
      'Rick Riordan', 'Suzanne Collins', 'Michael Morpurgo', 'Dan Brown', 'Toni Morrison', 'Jeff Kinney',
      'Margaret Atwood', 'George R. R. Martin|grrm', 'Anne Frank', 'Victor Hugo',
    ],
    // Barbara Cartland wrote over 700 novels; Roger Hargreaves created the Mr Men.
    ['Barbara Cartland', 'Roger Hargreaves']),

  q('theme-park', 'Name a theme park', 'places', 4,
    ['Disneyland|disney world|walt disney world|disneyland paris|disney', 'Alton Towers', 'Universal Studios|universal'],
    [
      'Thorpe Park', 'Legoland', 'Blackpool Pleasure Beach|pleasure beach', 'Chessington|chessington world of adventures',
      'Six Flags', 'Drayton Manor', 'Paultons Park|peppa pig world', 'SeaWorld', 'Busch Gardens', 'Cedar Point',
      "Knott's Berry Farm", 'PortAventura', 'Efteling', 'Europa-Park', 'Phantasialand', 'Tivoli Gardens|tivoli',
      'Dollywood', 'Flamingo Land', 'Fantasy Island', 'Gardaland', 'Liseberg', 'Parc Astérix|asterix park',
      'Puy du Fou', 'Epcot', 'Magic Kingdom', 'Ferrari World', 'Lightwater Valley', 'Oakwood', "Gulliver's World",
      'Dreamland', 'Coney Island', 'Hersheypark', 'Kings Island', 'Warner Bros. Movie World|movie world', 'Lotte World',
      'Everland', 'Adventure Island', 'Wonderland',
    ],
    // Diggerland lets visitors drive real diggers; Dismaland was Banksy's 2015 "bemusement park".
    ['Diggerland', 'Dismaland']),

  q('explorer', 'Name a famous explorer', 'people', 4,
    ['Christopher Columbus|columbus', 'Captain Cook|james cook', 'Marco Polo'],
    [
      'Neil Armstrong|armstrong', 'Ferdinand Magellan|magellan', 'Vasco da Gama|da gama', 'Roald Amundsen|amundsen',
      'Robert Falcon Scott|captain scott|scott of the antarctic', 'Ernest Shackleton|shackleton',
      'David Livingstone|livingstone|dr livingstone', 'Edmund Hillary|hillary', 'Lewis and Clark|meriwether lewis|william clark',
      'Leif Erikson|leif ericson', 'Francis Drake|drake|sir francis drake', 'Walter Raleigh|raleigh', 'Hernán Cortés|cortes',
      'Francisco Pizarro|pizarro', 'Henry Hudson', 'Zheng He', 'John Cabot|cabot', 'Amerigo Vespucci|vespucci',
      'Jacques Cartier', 'Samuel de Champlain|champlain', 'Bear Grylls', 'Ranulph Fiennes', 'Tenzing Norgay|tenzing',
      'Amelia Earhart|earhart', 'Yuri Gagarin|gagarin', 'Buzz Aldrin|aldrin', 'Jacques Cousteau|cousteau',
      'Henry Morton Stanley', 'Robert Peary|peary', 'Matthew Henson', 'Ponce de León', 'Abel Tasman|tasman',
      'Mungo Park', 'Erik the Red', 'Gertrude Bell',
    ],
    // Dora is the most famous explorer many children know; Ibn Battuta travelled about 75,000 miles in the 1300s.
    ['Dora the Explorer|dora', 'Ibn Battuta']),

  q('bird-of-prey', 'Name a bird of prey', 'nature', 5,
    ['Eagle|golden eagle|bald eagle', 'Owl|barn owl', 'Hawk'],
    [
      'Falcon|peregrine|peregrine falcon', 'Vulture', 'Kestrel', 'Buzzard', 'Osprey', 'Kite|red kite', 'Condor',
      'Harrier', 'Sparrowhawk', 'Secretary bird', 'Goshawk',
    ],
    // A merlin is a small falcon; the lammergeier (bearded vulture) lives mostly on bones.
    ['Merlin', 'Lammergeier|bearded vulture']),

  q('land-country', "Name a country with 'land' in its name", 'places', 5,
    ['Ireland', 'Finland', 'Poland'],
    [
      'Iceland', 'Scotland', 'England', 'Switzerland', 'New Zealand', 'Netherlands|holland', 'Thailand', 'Greenland',
      'Northern Ireland', 'Swaziland',
    ],
    // "Islands" contains "land".
    ['Solomon Islands', 'Marshall Islands']),
];

// Day schedule: each day is 10 question ids, easy to hard.
export const DAYS = [
  [
    'breakfast-food', 'farm-animal', 'fast-food-chain', 'ball-sport', 'dog-breed',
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

// Extra daily-shaped sets for a second or third run on the same day. Same shape as a DAYS set
// (1-4 easy, 5-8 medium, 9-10 brutal); never in DAYS or ENDLESS.
export const EXTRA_SETS = [
  [
    'pet', 'condiment', 'christmas-tree', 'water-sport', 'pokemon',
    'airline', 'river', 'royal-family', 'planet', 'roald-dahl-book',
  ],
  [
    'room', 'celebration', 'mexican-food', 'fairground-ride', 'mountain',
    'reptile', 'tennis-player', 'hotel-chain', 'friends-character', 'nut',
  ],
  [
    'toy', 'can-fly', 'hot-drink', 'sweets', 'star-wars',
    'indian-dish', 'desert', 'bone', 'f1-team', 'muppet',
  ],
  [
    'furniture', 'forest-animal', 'soup', 'superpower', 'island',
    'streaming-service', 'gemstone', 'us-president', 'star-sign', 'toy-story',
  ],
  [
    'chore', 'nursery-rhyme', 'phobia', 'day-out', 'band',
    'chinese-takeaway', 'simpsons', 'boxer', 'winter-olympic-sport', 'kardashian',
  ],
  [
    'garden', 'stripes', 'party-game', 'biscuit', 'dance',
    'author', 'theme-park', 'explorer', 'bird-of-prey', 'land-country',
  ],
];

// Endless mode pool: never scheduled in DAYS, so endless cannot spoil a daily run.
/** The tour and the home page's billboard use this question, so it never appears in a run. */
export const DEMO_QUESTION = 'pizza-topping';

export const ENDLESS = [
  'kitchen-item', 'body-part', 'school-subject', 'shape', 'vehicle',
  'bathroom-item', 'pencil-case', 'beach-item', 'chemical-element', 'shoe-type',
  'sandwich-filling', 'ice-cream-flavour', 'dessert', 'crisp-flavour',
  'pasta-shape', 'cheese', 'herb-spice', 'bakery-item', 'supermarket',
  'clothing-brand', 'tech-company', 'video-game', 'cartoon-character', 'card-game',
  'singer', 'scientist', 'painter', 'footballer', 'premier-league-club',
  'martial-art', 'insect', 'tree', 'flower', 'safari-animal',
  'dinosaur', 'weather', 'uk-city', 'landmark', 'language',
];

export const LAUNCH_DATE = SITE.launchDate;

// Daily schedule: the original three days, then the six extra sets. Cycles every SCHEDULE.length days.
export const SCHEDULE = [...DAYS, ...EXTRA_SETS];
