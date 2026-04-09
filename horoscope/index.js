const zodiacName = [
  'Capricorn','Aquarius','Pisces','Aries','Taurus','Gemini',
  'Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius'
];

const zodiacSign = [
  '♑','♒','♓','♈','♉','♊',
  '♋','♌','♍','♎','♏','♐'
];

const zodiacFortune = [
  'Your determination will lead to great success this year.',
  'Innovation and creativity are your strengths. Use them wisely.',
  'Trust your intuition; it will guide you to the right path.',
  'Your courage will help you overcome any challenge ahead.',
  'Stability and patience are your allies. Good fortune awaits.',
  'Communication is key. Express yourself and be heard.',
  'Your emotional depth brings wisdom and compassion to others.',
  'Your confidence will shine. Seize every opportunity.',
  'Attention to detail brings you closer to your goals.',
  'Balance and harmony will bring peace to your life.',
  'Your passion and power will transform your destiny.',
  'Adventure awaits those who are brave enough to seek it.'
];

let randomIndex = Math.floor(Math.random() * zodiacName.length);

let name = zodiacName[randomIndex];
let sign = zodiacSign[randomIndex];
let fortune = zodiacFortune[randomIndex];

console.log("Your zodiac sign is: " + name + " " + sign);
console.log("Your fortune: " + fortune);