// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Persian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['سلام! حالتون خوبه؟', 'Hello! Are you well?'], ['اسمش ساراست.', 'Her name is Sara.'], ['ممنون، منم خوبم.', "Thanks, I'm fine too."], ['شب بخیر، مامان.', 'Good night, mum.']),
  S('getting-by', ['فارسی بلد نیستم.', "I don't speak Persian."], ['می‌فهمین؟', 'Do you understand?'], ['دوباره بگین، آروم‌تر.', 'Say it again, more slowly.'], ['نمی‌دونم این چیه.', "I don't know what this is."]),
  S('numbers', ['بیست سالمه.', "I'm twenty."], ['سه و چهار، هفت.', 'Three and four, seven.'], ['صد و یک.', 'A hundred and one.'], ['چند تا؟ پنج تا؟', 'How many? Five?']),
  S('money', ['این ده هزار تومنه.', 'This is ten thousand tomans.'], ['این خیلی ارزونه!', 'This is very cheap!'], ['نقد می‌شه؟', 'Is cash OK?'], ['کارت ندارم.', "I don't have a card."]),
  S('want-have-can', ['قهوه نمی‌خوام.', "I don't want coffee."], ['چای دارین؟', 'Do you have tea?'], ['وقت لازم دارم.', 'I need time.'], ['می‌تونم اینجا بشینم؟', 'Can I sit here?']),
  S('question-words', ['مادرت کجا زندگی می‌کنه؟', 'Where does your mother live?'], ['کی اونجاست؟', 'Who is there?'], ['چرا اینجایی؟', 'Why are you here?'], ['این از کجاست؟', 'Where is this from?']),
  S('cafe', ['دو تا قهوه، با شیر.', 'Two coffees, with milk.'], ['یه چای، بیرون‌بر.', 'One tea, to take away.'], ['یه آبِ سرد، لطفاً.', 'A cold water, please.'], ['منو دارین؟', 'Do you have a menu?']),
  S('food', ['ماهی نمی‌خورم.', "I don't eat fish."], ['این نون خیلی خوبه!', 'This bread is very good!'], ['مرغ و سیب‌زمینی.', 'Chicken and potatoes.'], ['کباب خیلی دوست دارم.', 'I like kebab a lot.']),
  S('market', ['سایزِ کوچیک‌تر دارین؟', 'Do you have a smaller size?'], ['می‌شه اینو ببینم؟', 'Can I see this?'], ['بازار بسته‌ست.', 'The bazaar is closed.'], ['دو تا برمی‌دارم.', "I'll take two."]),
  S('directions', ['بانک سمتِ راسته.', 'The bank is on the right.'], ['چپ، بعد مستقیم.', 'Left, then straight on.'], ['خیلی دوره.', "It's very far."], ['مسجد نزدیکه.', 'The mosque is nearby.']),
  S('transport', ['با اتوبوس می‌رم.', "I'm going by bus."], ['دو تا بلیت برای شیراز.', 'Two tickets to Shiraz.'], ['تاکسی کجاست؟', 'Where is the taxi?'], ['قطار ساعتِ پنجه.', 'The train is at five.']),
  S('airport', ['پاسپورتم کجاست؟', 'Where is my passport?'], ['برای یه هفته اومدم.', "I've come for a week."], ['چمدونم اینجاست.', 'My suitcase is here.'], ['اهلِ لندنم، شما چطور؟', "I'm from London, and you?"]),
  S('hotel', ['اتاق کوچیکه.', 'The room is small.'], ['صبحانه ساعتِ چنده؟', 'What time is breakfast?'], ['کلیدم کجاست؟', 'Where is my key?'], ['برای دو شب، لطفاً.', 'For two nights, please.']),
  S('about-you', ['من توی تهران زندگی می‌کنم.', 'I live in Tehran.'], ['شما معلمین؟', 'Are you a teacher?'], ['پدرم ایرانیه.', 'My father is Iranian.'], ['مجرد نیستم.', "I'm not single."]),
  S('family', ['برادرم دو تا پسر داره.', 'My brother has two sons.'], ['خواهرم دکتره.', 'My sister is a doctor.'], ['این مادربزرگمه.', 'This is my grandmother.'], ['بچه ندارم.', "I don't have children."]),
  S('free-time', ['شنا دوست دارم.', 'I like swimming.'], ['فوتبال دوست ندارم.', "I don't like football."], ['بریم پارک!', "Let's go to the park!"], ['جمعه‌ها استراحت می‌کنم.', 'On Fridays I rest.']),
  S('days', ['امروز شنبه‌ست.', 'Today is Saturday.'], ['دیروز جمعه بود.', 'Yesterday was Friday.'], ['هفته‌ی بعد میام.', "I'm coming next week."], ['صبح کار می‌کنم.', 'I work in the morning.']),
  S('telling-time', ['ساعت پنج و نیمه.', "It's half past five."], ['ده دقیقه‌ی دیگه میام.', "I'm coming in ten minutes."], ['الان ظهره.', "It's noon now."], ['ساعتِ هفت می‌بینمت.', 'See you at seven.']),
  S('weather', ['امروز سرده.', "It's cold today."], ['دیروز بارون اومد.', 'It rained yesterday.'], ['تابستون خیلی گرمه.', 'The summer is very hot.'], ['فردا آفتابیه.', 'Tomorrow is sunny.']),
  S('feelings', ['امروز خوشحالم.', "I'm happy today."], ['خسته نیستم.', "I'm not tired."], ['مامانم نگرانه.', 'My mum is worried.'], ['چرا ناراحتی؟', 'Why are you sad?']),
  S('health', ['خواهرم تب داره.', 'My sister has a fever.'], ['بیمارستان کجاست؟', 'Where is the hospital?'], ['دندونم درد می‌کنه.', 'My tooth hurts.'], ['این دارو خوبه؟', 'Is this medicine good?']),
  S('phone', ['بهم پیام بده.', 'Send me a message.'], ['فردا زنگ می‌زنم.', "I'll call tomorrow."], ['تلفنم کجاست؟', 'Where is my phone?'], ['با مادرم صحبت می‌کنم.', "I'm talking to my mother."]),
  S('city', ['موزه بازه؟', 'Is the museum open?'], ['پارک خیلی قشنگه.', 'The park is very beautiful.'], ['دو تا بلیت برای موزه.', 'Two tickets for the museum.'], ['کلیسا قدیمیه.', 'The church is old.']),
  S('faith', ['برای مامانم دعا می‌کنم.', 'I pray for my mum.'], ['امروز کریسمسه!', 'Today is Christmas!'], ['مسجد خیلی قشنگه.', 'The mosque is very beautiful.'], ['صلح برای همه.', 'Peace for everyone.']),
  S('manners', ['بفرمایید چای!', 'Please, have some tea!'], ['اول شما، بفرمایید.', 'After you, please.'], ['به مادرتون سلام برسونین.', 'Say hello to your mother.'], ['چشم، الان میام.', "Certainly, I'm coming now."]),
  S('reactions', ['وای، چه قشنگ!', 'Oh, how beautiful!'], ['دقیقاً، موافقم.', 'Exactly, I agree.'], ['جدی؟ نمی‌دونستم!', "Really? I didn't know!"], ['آفرین، عالی بود!', 'Well done, it was great!']),
  S('home', ['مامان توی آشپزخونه‌ست.', 'Mum is in the kitchen.'], ['خونه‌مون کوچیکه.', 'Our home is small.'], ['غذا خیلی خوشمزه بود.', 'The food was delicious.'], ['اتاقِ خواب کجاست؟', 'Where is the bedroom?']),
  S('problems', ['کلیدم گم شده.', 'My key is lost.'], ['تلفن کار نمی‌کنه.', "The phone doesn't work."], ['می‌شه به پلیس زنگ بزنین؟', 'Can you call the police?'], ['برق نیست.', "There's no power."]),
  S('opinions', ['به نظرم خوبه.', "I think it's good."], ['نه، این اشتباهه.', 'No, this is wrong.'], ['این کتاب مهمه.', 'This book is important.'], ['مطمئنین؟', 'Are you sure?']),
  S('work', ['فردا جلسه دارم.', 'I have a meeting tomorrow.'], ['خواهرم توی بانک کار می‌کنه.', 'My sister works in a bank.'], ['امروز تعطیلم.', "I'm off today."], ['رئیسم خوبه.', 'My boss is good.']),
  S('describing', ['خونه‌ی سفید قشنگه.', 'The white house is beautiful.'], ['این آسون نیست.', "This isn't easy."], ['اتاق تمیزه.', 'The room is clean.'], ['یه کیفِ آبی می‌خوام.', 'I want a blue bag.']),
  S('past', ['دیروز کتاب خوندم.', 'I read a book yesterday.'], ['پارسال تهران بودم.', 'I was in Tehran last year.'], ['چای خوردی؟', 'Did you drink tea?'], ['خواهرم رو دیدم.', 'I saw my sister.']),
  S('future', ['فردا خونه می‌مونم.', "Tomorrow I'll stay at home."], ['بهت زنگ می‌زنم.', "I'll call you."], ['هفته‌ی بعد می‌رم تهران.', "Next week I'm going to Tehran."], ['می‌خوام خونه بخرم.', 'I want to buy a house.']),
  S('doing-now', ['دارم چای می‌خورم.', "I'm drinking tea."], ['بچه‌ها دارن بازی می‌کنن.', 'The children are playing.'], ['بابا خوابه.', 'Dad is asleep.'], ['دارم به تو فکر می‌کنم.', "I'm thinking of you."]),
  S('comparing', ['چای از قهوه بهتره.', 'Tea is better than coffee.'], ['یزد از تهران کوچیک‌تره.', 'Yazd is smaller than Tehran.'], ['این از همه ارزون‌تره.', 'This is the cheapest of all.'], ['امروز از دیروز گرم‌تره.', 'Today is hotter than yesterday.']),
  S('connectors', ['خسته‌م، برای همین می‌رم خونه.', "I'm tired, so I'm going home."], ['اگه بارون بیاد، نمیام.', "If it rains, I won't come."], ['اون هنوز خوابه.', "He's still asleep."], ['می‌خوام بیام، ولی کار دارم.', "I want to come, but I'm busy."]),
  S('story', ['یه روز یه پسر رفت بازار.', 'One day a boy went to the bazaar.'], ['یهو برف اومد.', 'Suddenly it snowed.'], ['آخرش همه چی خوب شد.', 'In the end everything was fine.'], ['بعد از اون رفت خونه.', 'After that he went home.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
