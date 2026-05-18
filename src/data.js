import teteImg from '../images/tete.png';

export const VOCAB = {
  animals: [
    { french: 'chat', phonetic: '/sha/', english: 'cat', emoji: '🐱' },
    { french: 'chien', phonetic: '/shee-en/', english: 'dog', emoji: '🐶' },
    { french: 'oiseau', phonetic: '/wah-zo/', english: 'bird', emoji: '🐦' },
    { french: 'poisson', phonetic: '/pwah-son/', english: 'fish', emoji: '🐟' },
    { french: 'lapin', phonetic: '/la-pan/', english: 'rabbit', emoji: '🐰' },
    { french: 'éléphant', phonetic: '/ay-lay-fon/', english: 'elephant', emoji: '🐘' },
    { french: 'lion', phonetic: '/lee-on/', english: 'lion', emoji: '🦁' },
    { french: 'grenouille', phonetic: '/gruh-noo-ee/', english: 'frog', emoji: '🐸' },
  ],
  colors: [
    { french: 'rouge', phonetic: '/rooj/', english: 'red', emoji: '🔴' },
    { french: 'bleu', phonetic: '/bluh/', english: 'blue', emoji: '🔵' },
    { french: 'jaune', phonetic: '/zhohn/', english: 'yellow', emoji: '🟡' },
    { french: 'vert', phonetic: '/vair/', english: 'green', emoji: '🟢' },
    { french: 'violet', phonetic: '/vee-o-lay/', english: 'purple', emoji: '🟣' },
    { french: 'orange', phonetic: '/o-ronj/', english: 'orange', emoji: '🟠' },
    { french: 'rose', phonetic: '/rohz/', english: 'pink', emoji: '🩷' },
    { french: 'blanc', phonetic: '/blon/', english: 'white', emoji: '⬜' },
  ],
  numbers: [
    { french: 'un', phonetic: '/un/', english: 'one', emoji: '1️⃣' },
    { french: 'deux', phonetic: '/duh/', english: 'two', emoji: '2️⃣' },
    { french: 'trois', phonetic: '/twah/', english: 'three', emoji: '3️⃣' },
    { french: 'quatre', phonetic: '/kat-ruh/', english: 'four', emoji: '4️⃣' },
    { french: 'cinq', phonetic: '/sank/', english: 'five', emoji: '5️⃣' },
    { french: 'six', phonetic: '/sees/', english: 'six', emoji: '6️⃣' },
    { french: 'sept', phonetic: '/set/', english: 'seven', emoji: '7️⃣' },
    { french: 'huit', phonetic: '/weet/', english: 'eight', emoji: '8️⃣' },
  ],
  food: [
    { french: 'pomme', phonetic: '/pom/', english: 'apple', emoji: '🍎' },
    { french: 'banane', phonetic: '/ba-nan/', english: 'banana', emoji: '🍌' },
    { french: 'lait', phonetic: '/lay/', english: 'milk', emoji: '🥛' },
    { french: 'pain', phonetic: '/pan/', english: 'bread', emoji: '🍞' },
    { french: 'gâteau', phonetic: '/gah-toh/', english: 'cake', emoji: '🎂' },
    { french: 'fromage', phonetic: '/fro-mazh/', english: 'cheese', emoji: '🧀' },
    { french: 'fraise', phonetic: '/frez/', english: 'strawberry', emoji: '🍓' },
    { french: 'carotte', phonetic: '/ka-rot/', english: 'carrot', emoji: '🥕' },
  ],
  body: [
    { french: 'tête', phonetic: '/tet/', english: 'head', emoji: '👤', image: teteImg },
    { french: 'main', phonetic: '/man/', english: 'hand', emoji: '🤚' },
    { french: 'pied', phonetic: '/pyay/', english: 'foot', emoji: '🦶' },
    { french: 'nez', phonetic: '/nay/', english: 'nose', emoji: '👃' },
    { french: 'yeux', phonetic: '/zy-euh/', english: 'eyes', emoji: '👀' },
    { french: 'bouche', phonetic: '/boosh/', english: 'mouth', emoji: '👄' },
    { french: 'oreille', phonetic: '/o-ray/', english: 'ear', emoji: '👂' },
    { french: 'cœur', phonetic: '/kur/', english: 'heart', emoji: '❤️' },
  ],
};

export const CATEGORY_COLORS = {
  animals: '#FF6B6B', colors: '#A78BFA', numbers: '#34D399',
  food: '#FBBF24', body: '#60A5FA'
};
