// To add an object: put "emoji Name" in a letter's list (separate with |).
// For a drawing instead of an emoji use "@key Name" and add the key to DRAWINGS.
const ALPHABET = {
A:"🛺 Auto|🍎 Apple|✈️ Aeroplane|🐊 Alligator|🐜 Ant|🧑‍🚀 Astronaut|🚑 Ambulance|⚓ Anchor|🥑 Avocado",
B:"⚽ Ball|🍌 Banana|🦋 Butterfly|🐻 Bear|🚌 Bus|🎈 Balloon|🐦 Bird|⛵ Boat",
C:"🥥 Coconut|🏏 Cricket bat|🐱 Cat|🚗 Car|🐄 Cow|🎂 Cake|🥕 Carrot|👑 Crown|🦀 Crab|☁️ Cloud",
D:"🪔 Diya|🐶 Dog|🦆 Duck|🐬 Dolphin|🍩 Donut|🥁 Drum|🦕 Dinosaur|🚪 Door",
E:"🐘 Elephant|🥚 Egg|🦅 Eagle|👁️ Eye|👂 Ear|✉️ Envelope|🌍 Earth",
F:"🪈 Flute|🐟 Fish|🐸 Frog|🌸 Flower|🦊 Fox|🍟 Fries|🚒 Fire engine|🦩 Flamingo",
G:"🍇 Grapes|🎸 Guitar|🦒 Giraffe|🐐 Goat|🎁 Gift|👓 Glasses|🦍 Gorilla|🧤 Gloves",
H:"🏠 House|🐴 Horse|🎩 Hat|❤️ Heart|🚁 Helicopter|🦔 Hedgehog|🍯 Honey|🦛 Hippo",
I:"🍦 Ice cream|🧊 Ice cube|🏝️ Island|⛸️ Ice skate|🦗 Insect|@igloo Igloo",
J:"🧃 Juice|👖 Jeans|🧩 Jigsaw|🛩️ Jet|🧥 Jacket|🤹 Juggler",
K:"🔑 Key|🪁 Kite|🐨 Koala|🦘 Kangaroo|🥝 Kiwi|🤴 King|🐈 Kitten",
L:"🪷 Lotus|🦁 Lion|🍋 Lemon|🍃 Leaf|🐞 Ladybird|🍭 Lollipop|🦙 Llama|🦵 Leg",
M:"🐒 Monkey|🌙 Moon|🍄 Mushroom|🥭 Mango|🐭 Mouse|🥛 Milk|🏍️ Motorbike|⛰️ Mountain",
N:"👃 Nose|👩‍⚕️ Nurse|🍜 Noodles|📓 Notebook|🥜 Nuts|🔢 Numbers",
O:"🐙 Octopus|🦉 Owl|🍊 Orange|🧅 Onion|🦦 Otter|🦧 Orangutan|🐂 Ox",
P:"🦚 Peacock|🐼 Panda|🐷 Pig|🐧 Penguin|🍕 Pizza|🍍 Pineapple|✏️ Pencil|🦜 Parrot|🥞 Pancakes",
Q:"👸 Queen|❓ Question mark|@quilt Quilt|@quail Quail|@quarter Quarter",
R:"🫓 Roti|🐰 Rabbit|🌈 Rainbow|🚀 Rocket|🤖 Robot|🌹 Rose|💍 Ring|🐓 Rooster|🌧️ Rain",
S:"🥻 Sari|☀️ Sun|⭐ Star|🐍 Snake|🍓 Strawberry|🐑 Sheep|🥄 Spoon|👟 Shoe",
T:"🐯 Tiger|🌳 Tree|🚂 Train|🐢 Turtle|🍅 Tomato|🚜 Tractor|☎️ Telephone|🧸 Teddy bear",
U:"☂️ Umbrella|🦄 Unicorn|🩲 Underpants|@ukulele Ukulele|@unicycle Unicycle",
V:"🎻 Violin|🌋 Volcano|🚐 Van|🏺 Vase|🦺 Vest",
W:"🐳 Whale|⌚ Watch|🍉 Watermelon|🐺 Wolf|🪟 Window|💧 Water",
X:"@xylophone Xylophone|🩻 X-ray|@xrayfish X-ray fish",
Y:"🧘 Yoga|🪀 Yo-yo|🧶 Yarn|🛥️ Yacht|🥱 Yawn|🟡 Yellow",
Z:"🦓 Zebra|0️⃣ Zero|💤 Zzz|@zigzag Zigzag|@zip Zip"
};
const S = 'stroke="#3b2a5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
const g = body => `<svg viewBox="0 0 120 120" aria-hidden="true"><g ${S}>${body}</g></svg>`;
const rect = (x,y,w,h,f,r=4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const circ = (x,y,r,f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const path = (d,f='none') => `<path d="${d}" fill="${f}"/>`;
const DRAWINGS = {
igloo: g(path('M8 98 Q8 30 60 30 Q112 30 112 98Z','#d8f3ff')+path('M12 74H108M24 50H96M60 30V50M38 50V74M84 50V74')+path('M40 98V84Q60 60 80 84V98Z','#5a7fb5')),
quilt: g(['#ff6b8a','#ffd23f','#4cc9f0','#80ed99','#b388ff','#ff9f43','#ffd23f','#4cc9f0','#ff6b8a'].map((c,i)=>rect(15+i%3*30,15+(i/3|0)*30,30,30,c,3)).join('')),
quail: g(path('M58 30Q48 8 70 12')+circ(62,40,18,'#a9744f')+'<ellipse cx="56" cy="74" rx="36" ry="28" fill="#c8935f"/>'+path('M78 38L96 44L78 50Z','#ffb703')+circ(68,36,3,'#3b2a5a')+path('M36 68Q56 92 76 70')+path('M48 101V112M66 101V112')),
quarter: g(circ(60,60,48,'#d9dee8')+circ(60,60,36,'none')+'<text x="60" y="73" font-size="36" text-anchor="middle" fill="#3b2a5a" stroke="none">25</text>'),
ukulele: g(rect(53,8,14,60,'#8d5524')+circ(60,70,20,'#f4a259')+circ(60,92,24,'#f4a259')+circ(60,78,9,'#5c3317')+path('M56 14V100M64 14V100')+rect(48,96,24,7,'#5c3317')),
unicycle: g(circ(60,82,30,'#fff')+circ(60,82,6,'#ffd23f')+path('M60 82V34M60 52V112M30 82H90M60 82L76 96')+rect(36,22,48,14,'#ff6b8a',7)),
xylophone: g(path('M14 34L108 48M14 90L108 76')+['#ff5d73','#ff9f43','#ffd23f','#80ed99','#4cc9f0','#b388ff'].map((c,i)=>rect(16+i*15,22+i*4,13,80-i*8,c)).join('')+path('M50 8L74 36')+circ(76,39,7,'#ff5d73')),
xray: g(rect(20,8,80,104,'#26345c',10)+'<g style="stroke:#fff;stroke-width:6">'+path('M60 22V100M38 38Q60 26 82 38M36 56Q60 44 84 56M40 74Q60 62 80 74M44 100Q60 84 76 100')+'</g>'),
xrayfish: g(path('M92 60L114 36V84Z','#bdeeff')+'<ellipse cx="55" cy="60" rx="46" ry="30" fill="#d9f7ff"/>'+path('M34 60H92M52 44V76M66 46V74M80 50V70')+circ(28,52,6,'#3b2a5a')+path('M14 68Q22 76 32 70')),
zigzag: g('<path d="M10 80L32 36L54 80L76 36L98 80L112 52" fill="none" style="stroke:#ff5d73;stroke-width:12"/>'),
zip: g(rect(22,8,76,104,'#4cc9f0',12)+path('M60 14V58')+[18,28,38,48].map(y=>path(`M52 ${y}h16`)).join('')+path('M60 74L38 14M60 74L82 14')+rect(50,64,20,22,'#ffd23f')+rect(55,84,10,22,'#ffd23f'))
};
