// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Persian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["باز", null, "Open"],
    ["امروز بسته‌ست", null, "Closed today"],
    ["خروجی", null, "Exit"],
    ["دستشویی", null, "Toilet"],
    ["داروخانه", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Maryam introduces herself", kind: "An introduction", lines: [
    ["سلام! اسمِ من مریمه.", null, "Hello! My name is Maryam."],
    ["توی تهران زندگی می‌کنم.", null, "I live in Tehran."],
    ["سی سالمه و معلمم.", null, "I'm thirty, and I'm a teacher."],
    ["متأهلم و دو تا بچه دارم.", null, "I'm married and I have two children."],
    ["موسیقی دوست دارم.", null, "I like music."],
  ], questions: [
    ["How old is Maryam?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["سلام! ببخشید، دیر کردم.", null, "Hi! Sorry, I'm late."],
    ["خیلی بارون میاد.", null, "It's raining a lot."],
    ["توی اتوبوسم.", null, "I'm on the bus."],
    ["ده دقیقه‌ی دیگه میام کافه.", null, "I'll be at the café in ten minutes."],
    ["خیلی گرسنمه! می‌بینمت!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["لطفاً برو بازار.", null, "Please go to the market."],
    ["نون و شیر و تخم‌مرغ لازم داریم.", null, "We need bread, milk and eggs."],
    ["و یه کیلو گوجه.", null, "And a kilo of tomatoes."],
    ["ماهی نخر، خیلی گرونه.", null, "Don't buy fish: it's too expensive."],
    ["ممنون! عصر می‌بینمت.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Shiraz", kind: "A message", lines: [
    ["سلام! الان توی شیرازم.", null, "Hi! I'm in Shiraz now."],
    ["اولین باره میام اینجا. خیلی قشنگه.", null, "This is my first time here, and it's very beautiful."],
    ["دیروز رفتم موزه.", null, "Yesterday I went to the museum."],
    ["غذا خیلی خوشمزه‌ست و ارزونه.", null, "The food is very good, and it's cheap."],
    ["فردا بارون میاد، برای همین توی هتل می‌مونم.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["دلم برات تنگ شده!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["سلام عزیزم! امروز چطوری؟", null, "Hello, my dear! How are you today?"],
    ["مامانت میگه تب داری.", null, "Your mum says you have a fever."],
    ["چای بخور و خیلی بخواب.", null, "Drink tea and sleep a lot."],
    ["فردا نرو سرِ کار.", null, "Don't go to work tomorrow."],
    ["برات دعا می‌کنم.", null, "I'm praying for you."],
    ["زود خوب شو! خدا خیرت بده!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["یه روز سارا رفت بازار.", null, "One day Sara went to the market."],
    ["یهو گفت: \"کیفِ پولم کجاست؟\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["خیلی نگران بود.", null, "She was very worried."],
    ["یه آقا گفت: \"این کیفِ پولِ شماست؟\"", null, "A man said: “Is this your wallet?”"],
    ["سارا گفت: \"بله! ممنون!\"", null, "“Yes! Thank you!” said Sara."],
    ["آخرش خوشحال بود. \"خدا رو شکر!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Sara go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
