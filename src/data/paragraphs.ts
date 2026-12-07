export const wordsData = {
  easy: [
    "cat", "dog", "sun", "run", "box", "car", "hat", "pen", "cup", "bed", "red", "bat", "rat", "pig", "cow", "toy", "boy", "girl", "tree", "bird", "fish", "ball", "book", "door", "room", "home", "food", "water", "milk", "apple"
  ],
  medium: [
    "mountain", "keyboard", "window", "picture", "computer", "bottle", "orange", "yellow", "purple", "brother", "sister", "friend", "school", "teacher", "student", "pencil", "paper", "number", "letter", "music", "guitar", "piano", "doctor", "hospital", "police", "driver"
  ],
  hard: [
    "encyclopedia", "hippopotamus", "chrysanthemum", "unbelievable", "extraordinary", "architecture", "biodiversity", "circumstances", "disproportionate", "entrepreneur", "flabbergasted", "gastroenteritis", "heterogeneous", "incomprehensible", "juxtaposition", "kaleidoscope", "lexicographer", "macromolecule", "onomatopoeia", "parallelogram"
  ]
};

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Language = 'en' | 'hi';

export const paragraphsData: Record<Difficulty, string[]> = {
  easy: [
    "The sun is shining in the sky. Birds are singing a sweet song. A gentle breeze is blowing through the trees. It is a beautiful day to go for a walk in the park. Children are playing on the swings and having fun.",
    "I like to read books in my free time. My favorite stories are about brave knights and dragons. Reading takes me on amazing adventures without leaving my room. I can learn new things and imagine wonderful worlds.",
    "My dog loves to play fetch. When I throw the ball, he runs as fast as he can to get it. He always brings it back to me with a happy wag of his tail. He is my best friend and we have lots of fun together.",
    "We went to the beach last summer. The water was cool and the sand was warm. My sister and I built a big sand castle with tall towers. In the evening we ate ice cream and watched the sun go down.",
    "Every morning I wake up early and drink a glass of water. Then I brush my teeth, take a bath and eat a healthy breakfast. I pack my bag, wear my shoes and walk to school with my friends.",
    "There is a small garden behind our house. My mother grows tomatoes, chillies and many kinds of flowers. I help her water the plants every evening. It makes me happy to see the plants grow a little each day.",
    "A good friend is kind and honest. A good friend helps you when you are sad and shares your joy when you are happy. Try to be a good friend to others and you will never feel alone.",
    "The train left the station at nine in the morning. We sat near the window and looked at green fields, small villages and long rivers. The journey was long, but it was full of new sights and sounds."
  ],
  medium: [
    "Technology has drastically changed the way we communicate and work. With the advent of the internet and smartphones, information is available at our fingertips. However, this constant connectivity also brings challenges, such as the need to balance screen time with real-world interactions.",
    "Learning a new language can be a challenging but incredibly rewarding experience. It opens up opportunities to connect with people from different cultures and broadens your understanding of the world. Consistency and practice are key to achieving fluency.",
    "The importance of a healthy lifestyle cannot be overstated. Eating a balanced diet, engaging in regular physical activity, and getting enough sleep are essential components. Taking care of your physical and mental health lays the foundation for a happy and productive life.",
    "Typing is one of the most useful skills in the modern workplace. Whether you write emails, prepare reports or enter data, a good typing speed saves hours every week. The secret is simple: keep your fingers on the home row, look at the screen and practice a little every day.",
    "India is a land of great diversity. People speak hundreds of languages, celebrate many festivals and enjoy a wide variety of food. Despite these differences, a shared history and common values bring the country together as one nation.",
    "Saving money is a habit that should be built early. Making a simple monthly budget helps you understand where your money goes. Small savings, when invested wisely over a long period, can grow into a meaningful amount for the future.",
    "Climate change is one of the biggest challenges of our time. Rising temperatures, melting glaciers and unpredictable rainfall affect farmers, cities and wildlife alike. Using clean energy, planting trees and reducing waste are small steps that every person can take.",
    "A good leader listens more than they speak. They set clear goals, trust their team and take responsibility when things go wrong. Leadership is not about a title or position; it is about the example you set for the people around you."
  ],
  hard: [
    "The fundamental principles of quantum mechanics challenge our classical intuition about the nature of reality. Concepts such as superposition and entanglement suggest a universe that is far more interconnected and bizarre than classical physics could ever account for.",
    "The Renaissance was a period of immense cultural, artistic, and intellectual rebirth in Europe. Spanning from the 14th to the 17th century, it marked the transition from the Middle Ages to modernity, characterized by a renewed interest in classical antiquity.",
    "In the realm of software engineering, architectural patterns provide generalized solutions to recurring design problems. Understanding the trade-offs between monolithic architectures and microservices is crucial for building scalable, maintainable, and resilient systems.",
    "The Constitution of India, adopted on 26 November 1949, is the longest written constitution of any sovereign nation. It establishes a federal structure with a parliamentary system of government, guarantees fundamental rights to citizens, and lays down directive principles of state policy.",
    "Macroeconomic stability depends on a delicate balance between fiscal discipline and monetary policy. When inflation accelerates, central banks typically raise interest rates, which cools demand but may simultaneously slow investment, employment, and overall economic growth.",
    "Photosynthesis is the biochemical process through which chlorophyll-containing organisms convert light energy into chemical energy. Carbon dioxide and water are transformed into glucose and oxygen, sustaining virtually every food chain on the planet.",
    "Cybersecurity professionals emphasize that the weakest link in any system is often human behaviour. Sophisticated encryption, firewalls, and intrusion-detection mechanisms are rendered ineffective when users reuse passwords or click on unverified links in phishing emails.",
    "Judicial review empowers courts to examine the constitutionality of legislative enactments and executive actions. Through landmark judgments, the Supreme Court has repeatedly reaffirmed that the basic structure of the Constitution cannot be amended by Parliament."
  ]
};

/** Hindi (Unicode / Mangal) passages, simple to moderately hard. */
export const hindiParagraphs: string[] = [
  "भारत एक विशाल देश है। यहाँ अनेक धर्मों, भाषाओं और संस्कृतियों के लोग मिलजुल कर रहते हैं। हमारे देश की सबसे बड़ी शक्ति इसकी विविधता में एकता है। हर नागरिक का कर्तव्य है कि वह देश की प्रगति में अपना योगदान दे।",
  "कंप्यूटर आज के समय की सबसे महत्वपूर्ण आवश्यकता बन गया है। बैंक, रेलवे, अस्पताल और सरकारी कार्यालयों में लगभग हर काम कंप्यूटर की सहायता से किया जाता है। इसलिए हिंदी और अंग्रेजी टाइपिंग का ज्ञान रोजगार पाने में बहुत सहायक होता है।",
  "स्वच्छता केवल सरकार की जिम्मेदारी नहीं है, बल्कि यह हम सभी का कर्तव्य है। यदि हम अपने घर, गली और गाँव को साफ रखें तो अनेक बीमारियों से बचा जा सकता है। स्वच्छ वातावरण में रहने से मन भी प्रसन्न रहता है।",
  "समय सबसे मूल्यवान धन है। जो व्यक्ति समय का सही उपयोग करता है, वह जीवन में अवश्य सफल होता है। विद्यार्थियों को चाहिए कि वे अपनी दिनचर्या बनाएँ और प्रतिदिन नियमित रूप से अध्ययन करें।",
  "पर्यावरण की रक्षा करना आज की सबसे बड़ी चुनौती है। बढ़ते प्रदूषण के कारण वायु, जल और मिट्टी सभी दूषित हो रहे हैं। हमें अधिक से अधिक पेड़ लगाने चाहिए और प्लास्टिक का प्रयोग कम करना चाहिए।",
  "किसान हमारे देश की रीढ़ हैं। वे दिन रात मेहनत करके अन्न उगाते हैं जिससे पूरे देश का पेट भरता है। सरकार ने किसानों की आय बढ़ाने के लिए अनेक योजनाएँ शुरू की हैं ताकि उनका जीवन बेहतर हो सके।",
  "शिक्षा मनुष्य के जीवन का आधार है। शिक्षित व्यक्ति अपने अधिकारों और कर्तव्यों को भली भाँति समझता है। एक शिक्षित समाज ही देश को उन्नति के मार्ग पर आगे ले जा सकता है।",
  "डिजिटल इंडिया अभियान का उद्देश्य देश के हर नागरिक तक इंटरनेट और ऑनलाइन सेवाएँ पहुँचाना है। आज लोग मोबाइल फोन से ही बिजली का बिल भरते हैं, टिकट बुक करते हैं और सरकारी प्रमाण पत्र प्राप्त करते हैं।",
  "खेलकूद हमारे शरीर और मन दोनों के लिए आवश्यक हैं। नियमित व्यायाम करने से शरीर स्वस्थ रहता है और मन में उत्साह बना रहता है। खेल हमें अनुशासन, धैर्य और मिलकर काम करना सिखाते हैं।",
  "संविधान देश का सर्वोच्च कानून होता है। भारतीय संविधान छब्बीस जनवरी सन उन्नीस सौ पचास को लागू हुआ था। यह सभी नागरिकों को समानता, स्वतंत्रता और न्याय का अधिकार प्रदान करता है।"
];

const PUNCT_RE = /[.,;:!?'"()\-–—]/g;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface TextOptions {
  language: Language;
  difficulty: Difficulty;
  /** keep capital letters and punctuation (exam style) */
  punctuation: boolean;
  /** minimum number of words to generate */
  minWords: number;
}

/** Build a list of words long enough for the chosen test duration. */
export function generateWords({ language, difficulty, punctuation, minWords }: TextOptions): string[] {
  const source = language === 'hi' ? hindiParagraphs : paragraphsData[difficulty];
  const words: string[] = [];
  while (words.length < minWords) {
    for (const para of shuffle(source)) {
      let p = para;
      if (!punctuation && language === 'en') p = p.replace(PUNCT_RE, ' ').toLowerCase();
      words.push(...p.split(/\s+/).filter(Boolean));
      if (words.length >= minWords) break;
    }
  }
  return words;
}
