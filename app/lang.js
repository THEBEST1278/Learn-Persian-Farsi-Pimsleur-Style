// The language this app teaches. Everything the engine (app.js) needs to know about Persian is here.
//
// Persian is written right to left in its own form of the Arabic script, and leaves the short vowels a, e and
// o out: کرم could be kerm, a worm, kerem, a cream, or karam, kindness. You are expected to know the word. So
// the pronunciation guide cannot be made from the spelling: every word the course uses is in WORDS below, with
// its guide, and that table is the one place to correct how a word is said. A few words that are spelled the
// same but said differently keep a small mark that tells them apart, in the text and for the voices: کِی key,
// when, and کی kee, who; گُل gol, a flower, and گِل gel, mud. The little e that joins two words (the ezafe) is
// written too: اسمِ من, esme man, my name.
// The course is in everyday Tehran speech, spelled the way people text it: خونه for خانه, می‌خوام for می‌خواهم.
// The guide:
//   long vowels are doubled: aa (father), ee (see), oo (food); short ones are single: a (cat), e (bed), o (more);
//   ey is the vowel of they, ow the vowel of low;
//   kh (خ) is the ch of Scottish loch; gh (غ and ق) is the same place with the voice on, close to a French r;
//   zh (ژ) is the s of measure; ' is a tiny catch in the voice (ع).
(function () {
  const NORM = s => String(s).normalize('NFC').replace(/\u0640/g, '').replace(/\u064A/g, '\u06CC').replace(/\u0643/g, '\u06A9'); // Persian's own ی and ک
  const MARKS = /[\u064B-\u0652\u0654\u0670]/;
  const STRIP = s => NORM(s).replace(/[\u064B-\u0652\u0670]/g, '');

  // Every word of the course and how it is said: word guide, word guide, ... in the order of the alphabet.
  const WORDS = {};
  for (const pair of `
باز baaz, عزیزم azeezam, مامانت maamaanet, میگه meege, بخواب bekhaab, بخور bokhor, نرو naro, اتوبوسم otoboosam, پولم poolam, گفت goft, برو boro, تخم‌مرغ tokhmemorgh, داریم daareem, نخر nakhar, شیرازم sheeraazam,
آب aab, آبی aabee, آب‌های aabhaaye, آجیل aajeel, آخرش aakharesh, آخرِ aakhare, آدرس aadres, آدم aadam,
آرشه aarashe, آره aare, آروم aaroom, آروم‌تر aaroomtar, آسانسور aasaansor, آسون aasoon, آش aash, آشنا aashnaa,
آشپز aashpaz, آشپزخونه aashpazkhoone, آشپزخونه‌ست aashpazkhoonast, آشپزی aashpazee, آفتابیه aaftaabeeye,
آفرین aafareen, آفرینش aafareenesh, آقا aaghaa, آمریکام aamreekaam, آمین aameen, آنتن aanten, آهان aahaan,
آورد aavarad, ابریه abreeye, اتاق otaagh, اتل atal, اتوبوس otoboos, اجازه‌تون ejaazatoon, احزان ahzaan,
احمدی ahmadee, اداره edaare, اداره‌ی edaareye, ارزون arzoon, ارزونه arzoone, ارزون‌تر arzoontar,
ارزون‌تره arzoontare, از az, است ast, استراحت esteraahat, اسم esm, اسمت esmet, اسمش esmesh, اشتباه eshtebaah,
اشتباهه eshtebaahe, اشتباهی eshtebaahee, اشکالی eshkaalee, اصفهان esfahaan, اصفهانم esfahaanam, اعضایِ a'zaaye,
الان alaan, الف alef, الله allaah, الو alo, امروز emrooz, امسال emsaal, امشب emshab, امید omeed,
امیدوارم omeedvaaram, انگلیسی engeleesee, ان‌شاءالله enshaa'allaah, اهلِ ahle, اورژانس oorzhaans, اول avval,
اولین avvaleen, اومد oomad, اومدم oomadam, اومدین oomadeen, اون oon, اونجا oonjaa, اونجاست oonjaast, اونو oono,
اگه age, ای ey, ایران eeraan, ایرانم eeraanam, ایرانی eeraanee, ایرانیه eeraaneeye, ایستگاه eestgaah,
ایشالا eeshaalaa, ایمان eemaan, این een, اینجا eenjaa, اینجاست eenjaast, اینجایی eenjaayee, اینجاییم eenjaayeem,
اینو eeno, این‌که eenke, ب be, با baa, بابا baabaa, بابابزرگ baabaabozorg, بابتِ baabate, باد baad, بار baar,
باره baare, بارون baaroon, بازآید baaz'aayad, بازار baazaar, بازم baazam, بازه baaze, بازی baazee, باش baash,
باشه baashe, باغ baagh, بانک baank, باید baayad, ببخشید bebakhsheed, ببر bebar, ببرین bebareen, ببینم bebeenam,
ببینیم bebeeneem, بخرم bekharam, بخورین bokhoreen, بخیر bekheyr, بد bad, بدتره badtare, بده bede, بدونِ bedoone,
بدیم bedeem, بدین bedeen, برات baraat, براتون baraatoon, برادر baraadar, برادرم baraadaram, برادرمه baraadarame,
برای baraaye, بردن bordan, برسونین beresooneen, برف barf, برق bargh, برقصیم beraghseem, برم beram,
برمی‌دارم barmeedaaram, برنامه‌ت barnaamat, برنج berenj, برکت barakat, برگشت bargasht, برگشتم bargashtam,
بریم bereem, برین bereen, بزرگ bozorg, بزرگ‌تر bozorgtar, بزرگ‌تره bozorgtare, بزن bezan, بزنیم bezaneem,
بزنین bezaneen, بسته‌ست bastast, بستگی bastegee, بشین besheen, بشینم besheenam, بشینین besheeneen, بعد ba'd,
بعداً ba'dan, بفرمایید befarmaayeed, بلد balad, بلدم baladam, بلدین baladeen, بلند boland, بلندتر bolandtar,
بلندترین bolandtareen, بله bale, بلیت beleet, بمونین bemooneen, بنی banee, به be, بهار bahaar, بهت behet,
بهتر behtar, بهترم behtaram, بهتره behtare, بهترین behtareen, بهم behem, بود bood, بودم boodam, بودی boodee,
بودیم boodeem, بَد bad, بپوشم bepoosham, بپیچین bepeecheen, بچه bachche, بچه‌ها bachchehaa, بچّه bachche,
بگو begoo, بگیرم begeeram, بگیرین begeereen, بگین begeen, بیا biyaa, بیاد biyaad, بیام biyaam, بیاین biyaayn,
بیدار beedaar, بیرون‌بر beeroonbar, بیست beest, بیشتر beeshtar, بیشتره beeshtare, بیمار beemaar,
بیمارستان beemaarestaan, بی‌مزه beemaze, ت te, تأخیر ta'kheer, تا taa, تاب taab, تابستون taabestoon,
تاکسی taaksee, تب tab, تبریک tabreek, تحویل tahveel, تختِ takhte, تخفیف takhfeef, تر tar, ترین tareen,
تشدید tashdeed, تشنمه teshname, تعارف ta'aarof, تعطیلم ta'teelam, تلفن telefon, تلفنتون telefonetoon,
تلفنم telefonam, تموم tamoom, تمیز tameez, تمیزه tameeze, تند tond, تنوین tanveen, تنگ tang, تهران tehraan,
تو to, توئه to'e, توتوله tootoole, تومن toman, تومنه tomane, توی tooye, ث se, جاتون jaatoon, جان jaan,
جدی jeddee, جلسه jalase, جمشید jamsheed, جمشیده jamsheede, جمعه jom'e, جمعه‌ها jom'ehaa, جوب joob, جوره joore,
جون joon, جیم jeem, ح he, حاضر haazer, حاضره haazere, حافظ haafez, حال haal, حالا haalaa, حالتون haaletoon,
حتماً hatman, حساسیت hassaaseeyat, حسن hasan, حق hagh, حل hal, حموم hamoom, حوصله‌م hoselam, حوله‌ی holeye,
حیف heyf, خ khe, خار khaar, خال khaal, خاله khaale, خالی khaalee, خالیه khaaleeye, خانه khaane,
خانواده khaanevaade, خانواده‌مه khaanevaadame, خانواده‌ی khaanevaadeye, خبرِ khabare, خدا khodaa,
خداحافظ khodaahaafez, خداوند khodaavand, خروجی khoroojee, خسته khaste, خسته‌م khastam, خواب khaab, خوابن khaaban,
خوابه khaabe, خوابیدم khaabeedam, خواهر khaahar, خواهرم khaaharam, خواهش khaahesh, خوب khoob, خوبم khoobam,
خوبه khoobe, خوبی khoobee, خوبیه khoobeeye, خود khod, خودتون khodetoon, خودتونه khodetoone, خودپرداز khodpardaaz,
خودکار khodkaar, خوردم khordam, خوردنیه khordaneeye, خوردی khordee, خوردین khordeen, خوش khosh, خوشحال khoshhaal,
خوشحالم khoshhaalam, خوشم khosham, خوشمزه khoshmaze, خوشمزه‌ست khoshmazast, خوشوقتم khoshvaghtam, خوندم khoondam,
خوندن khoondan, خونه khoone, خونه‌مون khoonamoon, خونه‌ی khooneye, خونواده khoonevaade, خیرت kheyret,
خیرتون kheyretoon, خیلی kheylee, خیلیا kheyleeyaa, داخل daakhel, دارم daaram, دارن daaran, داره daare,
دارو daaroo, داروخانه daarookhaane, داروی daarooye, داری daaree, دارین daareen, داشت daasht, دال daal,
دانش daanesh, دانشجو daaneshjoo, دانشجوئم daaneshjoo'am, دانشگاه daaneshgaah, دایی daayee, دختر dokhtar,
دختران dokhtaraan, در dar, دربیارم darbiyaaram, درجه‌ست darajast, درد dard, درست dorost, درسته doroste,
دزدیدن dozdeedan, دستتون dastetoon, دستشویی dastshooyee, دعا do'aa, دقیقاً dagheeghan, دقیقه dagheeghe,
دقیقه‌ی dagheegheye, دل del, دلم delam, دنبالِ donbaale, دندونم dandoonam, ده dah, دو do, دوازده davaazdah,
دوباره dobaare, دوره doore, دوست doost, دوستت dooset, دوستش doostesh, دوستمه doostame, دوشنبه doshanbe,
دویست deveest, دِل del, دکتر doktor, دکتره doktore, دکترین doktoreen, دگر degar, دیدم deedam, دیر deer,
دیره deere, دیروز deerooz, دیگه deege, ذال zaal, ر re, رئیسم ra'eesam, را raa, راحت raahat, راست raast,
راسته raaste, راننده raanande, رانندگی raanandegee, راهم raaham, ربع rob, رزرو rezerv, رسید reseed,
رضاست rezaast, رضام rezaam, رفت raft, رفتم raftam, رفته rafte, رفتی raftee, رمز ramz, رنگِ range, رنگی rangee,
رنگیه rangeeye, رهبری rahbaree, رو ro, روبه‌رو rooberoo, روز rooz, روزگار roozegaar, روزی roozee, روی rooye,
ز ze, زبان zabaan, زبر zebar, زرد zard, زمستون zemestoon, زنده zende, زندگی zendegee, زنگ zang, زود zood,
زیاده ziyaade, زیر zeer, سارا saaraa, ساراست saaraast, ساعت saa'at, سال saal, سالتونه saaletoone, سالمه saalame,
سایزِ saayze, سبز sabz, سبزی sabzee, ستاره setaare, ستان estaan, سخت sakht, سر sar, سرتون saretoon, سرد sard,
سرده sarde, سرفه sorfe, سرم saram, سرما sarmaa, سفید sefeed, سلام salaam, سلامت salaamat, سمتِ samte, سه se,
سه‌ست sest, سه‌شنبه seshanbe, سَر sar, سِر ser, سکو sakoo, سی see, سیاه siyaah, سیب seeb, سیب‌زمینی seebzameenee,
سیر seer, سیم‌کارت seemkaart, سین seen, سینما seenemaa, شارژم shaarzham, شام shaam, شاید shaayad, شب shab,
شبان shabaan, شبانِ shabaane, شد shod, شدم shodam, شده shode, شروع shoroo, شش sheesh, شعر she'r,
شغلتون shoghletoon, شما shomaa, شماره shomaare, شماره‌ی shomaareye, شماست shomaast, شمال shomaal, شنا shenaa,
شنبه shanbe, شنبه‌ست shanbast, شهر shahr, شو sho, شود shavad, شوهرم shoharam, شکر shekar, شیر sheer,
شیراز sheeraaz, شیرشو sheeresho, شین sheen, صاد saad, صبح sobh, صبحانه sobhaane, صبحانه‌ست sobhaanast,
صحبت sohbat, صد sad, صداتون sedaatoon, صفر sefr, صلح solh, صندلی sandalee, صورت‌حساب soorathesaab, ضاد zaad,
طا taa, طول tool, ظا zaa, ظهر zohr, ظهره zohre, عاشقِ aasheghe, عالی aalee, عالیه aaleeye, عصبانیم asabaaneeyam,
عصر asr, عضوها ozvhaa, عضوی ozvee, علاقه‌م alaagham, علاقه‌مه alaaghame, عمه amme, عمو amoo, عوض avaz, عکس aks,
عید eyd, عیسی eesaa, عین eyn, غاز ghaaz, غذا ghazaa, غم gham, غین gheyn, ف fe, فارسی faarsee, فارسیِ faarseeye,
فردا fardaa, فرق fargh, فرقی farghee, فروشگاه forooshgaah, فعلاً fe'lan, فقط faghat, فلفل felfel,
فوتبال footbaal, فکر fekr, فکرِ fekre, فیلم feelm, فیلمی feelmee, قابل ghaabel, قاف ghaaf, قدم ghadam,
قدیم ghadeem, قدیمی ghadeemee, قدیمیه ghadeemeeye, قرار gharaar, قراره gharaare, قربونِ ghorboone, قرمز ghermez,
قرمزه ghermeze, قرمه ghorme, قشنگ ghashang, قشنگه ghashange, قشنگی ghashangee, قشنگ‌ترین ghashangtareen,
قصه ghesse, قصه‌ی ghesseye, قطار ghataar, قهوه ghahve, قهوه‌ی ghahveye, قول ghol, لازم laazem, لام laam,
لباس lebaas, لحظه lahze, لطفاً lotfan, لندن landan, لندنم landanam, ما maa, مادر maadar, مادربزرگ maadarbozorg,
مادربزرگم maadarbozorgam, مادربزرگمه maadarbozorgame, مادرت maadaret, مادرتون maadaretoon, مادرتونه maadaretoone,
مادرم maadaram, مادرمه maadarame, ماشالا maashaalaa, مامان maamaan, مامانتون maamaanetoon, مامانم maamaanam,
مامان‌بزرگ maamaanbozorg, ماهِ maahe, ماهی maahee, مبارک mobaarak, متأهلم mote'ahhelam, متل matal, مثل mesl,
مجرد mojarrad, مجردم mojarradam, محتاج mohtaaj, مخور makhor, مرا maraa, مرتع‌ها marta'haa, مرتع‌های marta'haaye,
مرسی mersee, مرغ morgh, مریضه mareeze, مریمم maryamam, مریمه maryame, مزاحم mozaahem, مسافرت mosaaferat,
مستقیم mostagheem, مسجد masjed, مسیح maseeh, مشکل moshkel, مطمئن motma'en, مطمئنین motma'eneen, معلمم mo'allemam,
معلمین mo'allemeen, مغازه maghaaze, مقدس moghaddas, ممنون mamnoon, من man, منتظرتم montazeretam, منم manam,
منو menoo, مهمه mohemme, مواظب movaazeb, موافقم movaafegham, موردِ morede, موزه mooze, موسیقی mooseeghee,
مَرد mard, مَنو mano, مُرد mord, مکتب maktab, مگه mage, میاد miyaad, میام miyaam, میدون meydoon, میز meez,
میل meyl, میم meem, می‌بینمت meebeenamet, می‌بینمتون meebeenametoon, می‌ترسم meetarsam, می‌تونم meetoonam,
می‌خواباند meekhaabaanad, می‌خوام meekhaam, می‌خوای meekhaay, می‌خورم meekhoram, می‌خوری meekhoree,
می‌خورین meekhoreen, می‌خونم meekhoonam, می‌دم meedam, می‌دونم meedoonam, می‌رم meeram, می‌ره meere,
می‌ری meeree, می‌رین meereen, می‌زنم meezanam, می‌شم meesham, می‌شه meeshe, می‌فهمم meefahmam,
می‌فهمین meefahmeen, می‌مونم meemoonam, می‌مونین meemooneen, می‌کشه meekeshe, می‌کند meekonad, می‌کنم meekonam,
می‌کنن meekonan, می‌کنه meekone, می‌کنی meekonee, می‌کنین meekoneen, می‌گردم meegardam, می‌گم meegam,
می‌گیرم meegeeram, می‌گین meegeen, ناراحتم naaraahatam, ناراحتی naaraahatee, نان naan, ناهار naahaar,
نباش nabaash, نباشی nabaashee, نباشین nabaasheen, نبود nabood, نخواهم nakhaaham, ندارم nadaaram, نداره nadaare,
نزدِ nazde, نزدیکه nazdeeke, نزدیکِ nazdeeke, نشون neshoon, نصفِ nesfe, نظر nazar, نظرت nazaret,
نظرتون nazaretoon, نظرم nazaram, نفر nafar, نقد naghd, نقشه naghshe, نماند namaanad, نمایشگاه namaayeshgaah,
نمک namak, نمیاد nemiyaad, نمیام nemiyaam, نمی‌تونم nemeetoonam, نمی‌خوام nemeekhaam, نمی‌خورم nemeekhoram,
نمی‌دونستم nemeedoonestam, نمی‌دونم nemeedoonam, نمی‌رم nemeeram, نمی‌فهمم nemeefahmam, نمی‌کنم nemeekonam,
نمی‌کنه nemeekone, نه na, نو now, نوئه now'e, نوروز nowrooz, نوشِ nooshe, نون noon, نُه noh, نکن nakon,
نکنه nakone, نکنین nakoneen, نگاه negaah, نگران negaraan, نگرانم negaraanam, نگرانه negaraane, نگه negah,
نیست neest, نیستم neestam, نیستین neesteen, نیم neem, نیمه neeme, نیومده nayoomade, ه he, هتل hotel, هر har,
هزار hezaar, هشت hasht, هفت haft, هفته hafte, هفته‌ی hafteye, هم ham, همسر hamsar, همسرمه hamsarame, همن haman,
همه hame, همو hamo, همون hamoon, همکار hamkaar, همین hameen, همینو hameeno, همین‌جا hameenjaa,
همین‌طور hameentor, هندستون hendestoon, هنوز hanooz, هوا havaa, هیچ heech, هیچی heechee, هیچ‌کس heechkas, و o,
واقعاً vaaghe'an, والا vaallaa, واو vaav, وای vaay, وای‌فای vaayfaay, ورزش varzesh, وقت vaght, وقتی vaghtee,
ولم velam, ولی valee, پ pe, پا paa, پارسال paarsaal, پارسی paarsee, پارک paark, پاریس paarees, پاسپورت paasport,
پاسپورتم paasportam, پاسپورتمه paasportame, پاک paak, پاییز paayeez, پدر pedar, پدرم pedaram, پروازم parvaazam,
پزشک pezeshk, پس pas, پست post, پستون pestoon, پسر pesar, پسران pesaraan, پله pole, پلِ pole, پلیس polees,
پنج panj, پنجاه panjaah, پنجشنبه panjshanbe, پنجه panje, پنیر paneer, پول pool, پولمو poolamo, پونزده poonzdah,
پونصد poonsad, پُل pol, پیاده piyaade, پیام payaam, پیش peesh, پیشِ peeshe, پیکرند peykarand, چ che, چای chaay,
چتر chatr, چرا cheraa, چشم chashm, چطور chetor, چطوره chetore, چطوری chetoree, چقدر cheghadr, چقدره cheghadre,
چمدونم chamedoonam, چند chand, چندشنبه‌ست chandshanbast, چنده chande, چه che, چهار chahaar,
چهارشنبه chahaarshanbe, چهارصد chahaarsad, چو cho, چوب choob, چون chon, چپ chap, چی chee, چیز cheez, چیزِ cheeze,
چیزی cheezee, چیه cheeye, چیکار cheekaar, ژ zhe, ژاله zhaale, کار kaar, کارت kaart, کارتونو kaaretoono,
کارمو kaaramo, کاف kaaf, کافه kaafe, کافیه kaafeeye, کامپیوتر kaampyooter, کامپیوترم kaampyooteram, کباب kabaab,
کتاب ketaab, کتابخانه ketaabkhaane, کتابش ketaabesh, کثیف kaseef, کجا kojaa, کجاست kojaast, کجایی kojaayee,
کجایین kojaayeen, کدوم kodoom, کر kar, کرایه keraaye, کردم kardam, کرده karde, کردی kardee, کریسمس kereesmas,
کریسمسه kereesmase, کفشامو kafshaamo, کلانتری kalaantaree, کلاه kolaah, کلبه‌ی kolbeye, کلید keleed,
کلیدم keleedam, کلیده keleede, کلیسا keleesaa, کم kam, کمالِ kamaale, کمتر kamtar, کمک komak, کمکم komakam,
کن kon, کنارِ kenaare, کنعان kan'aan, کنم konam, کنی konee, کنین koneen, که ke, کهنه kohne, کوتاه kootaah,
کوه kooh, کوچیک koocheek, کوچیکه koocheeke, کوچیک‌تر koocheektar, کوچیک‌تره koocheektare, کَرَم karam,
کِرِم kerem, کِی key, کی kee, کیسه keese, کیف keef, کیلو keeloo, کیه keeye, گاز gaaz, گاف gaaf, گاو gaav,
گذشت gozasht, گرسنمه gorosname, گرفت gereft, گرفتین gerefteen, گرم garm, گرمه garme, گرم‌تره garmtare,
گرون geroon, گرونه geroone, گزه gaze, گلستان golestaan, گم gom, گمگشته gomgashte, گوجه goje, گوش goosh,
گوشت goosht, گوشتخوار gooshtkhaar, گوشیمو goosheemo, گول gool, گوهر gohar, گوهرند goharand, گُل gol, گِل gel,
گیاهخوارم giyaahkhaaram, گیتار geetaar, ی ye, یا yaa, یاد yaad, یادم yaadam, یازده yaazdah, یزد yazd,
یعنی ya'nee, یه ye, یهو yeho, یوسفِ yoosefe, یک yek, یکشنبه yekshanbe, یکشنبه‌ها yekshanbehaa, یکه yeke,
یکی yekee
`.split(/[,\n]+/)) {
    const [w, g] = pair.trim().split(' ');
    if (w) WORDS[NORM(w)] = g;
  }

  // For a word that is not in the table (a learner's own text): the consonants, and the vowels that are written.
  const CONS = {
    'ب': 'b', 'پ': 'p', 'ت': 't', 'ث': 's', 'ج': 'j', 'چ': 'ch', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z',
    'ژ': 'zh', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'z', 'ط': 't', 'ظ': 'z', 'ع': "'", 'غ': 'gh', 'ف': 'f', 'ق': 'gh', 'ک': 'k',
    'گ': 'g', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'ء': "'", 'أ': 'a', 'ئ': "'", 'ؤ': 'o',
    'ا': 'aa', 'آ': 'aa', 'و': 'oo', 'ی': 'ee', '\u064E': 'a', '\u0650': 'e', '\u064F': 'o', '\u0670': 'aa', '\u200C': '',
  };
  // A word with a joining e at the end that is only in the table without it: اسمِ esm + e.
  function lookup(w) {
    const n = NORM(w), hit = own(n);
    if (hit) return hit;
    if (n.endsWith('\u0650') && own(n.slice(0, -1))) return own(n.slice(0, -1)) + 'e';
    return MARKS.test(n) ? null : own(STRIP(n));
  }
  const own = w => (Object.prototype.hasOwnProperty.call(WORDS, w) ? WORDS[w] : null);
  const guess = w => [...NORM(w)].map((c, i, all) => (c === 'ه' && i === all.length - 1 && i > 1 ? 'e' : CONS[c] ?? '')).join('') || w;
  function word(w) {
    return lookup(w) || guess(w);
  }

  // The guide as sounds: consonants and vowels.
  const UNIT = /(kh|gh|sh|zh|ch|[bptdkgjszrlmnhfvy])|(aa|ee|oo|ey(?![aeiou])|ow|[aeo])|'/g;
  const LONG = new Set(['aa', 'ee', 'oo', 'ey', 'ow']);
  function sounds(g) {
    const out = [];
    g.replace(UNIT, (m, c, v) => {
      if (c) out.push({ t: 'C', r: c });
      else if (v) out.push({ t: 'V', r: v, v, long: LONG.has(v) });
      else if (out.length) out[out.length - 1].r += "'";
      return '';
    });
    return out;
  }
  // Which letters can write a sound (longest first).
  const SPELL = {
    k: ['ک'], g: ['گ'], kh: ['خو', 'خ'], gh: ['غ', 'ق'], ch: ['چ'], j: ['ج'], t: ['تت', 'ت', 'ط'], d: ['د'], n: ['ن', '\u064B'],
    p: ['پ'], f: ['ف'], b: ['ب'], m: ['م', 'ن'], y: ['ی', 'ئ', ''], r: ['ر'], l: ['ل'], v: ['و', ''],
    sh: ['ش'], zh: ['ژ'], s: ['س', 'ص', 'ث'], z: ['ز', 'ذ', 'ض', 'ظ'], h: ['ه', 'ح'],
    a: ['اَ', 'عَ', 'ا', 'أ', 'ع', 'ه', '\u064E', ''], e: ['اِ', 'عِ', 'ا', 'ع', 'ئ', 'ه', '\u0650', ''], o: ['اُ', 'عُ', 'ا', 'ع', 'و', '\u064F', ''],
    aa: ['آ', 'عا', 'ا', 'ی', 'ٰ', 'ع', ''], ee: ['ای', 'عی', 'ئی', 'ی', 'ِی', 'ئ', ''], oo: ['او', 'عو', 'ُو', 'و'],
    ey: ['ای', 'عی', 'ِی', 'ی'], ow: ['او', 'َو', 'و'],
  };
  const SILENT = new Set(['ع', 'ء', 'ئ', '\u0651', '\u0652', '\u200C', 'ه', 'و', 'ا', 'ل', '\u064B', '\u0654']);
  // Match the sounds of a word to its letters, so a syllable can be shown in Persian letters too.
  function align(w, snd) {
    const s = NORM(w), memo = new Set();
    const go = (i, k, prev) => {
      if (k === snd.length) return [...s.slice(i)].every(c => SILENT.has(c)) ? [s.slice(i)] : null;
      const id = `${i},${k}`;
      if (memo.has(id)) return null;
      const u = snd[k], base = u.t === 'V' ? u.v : u.r.replace("'", '');
      const list = SPELL[base] || [];
      const tries = [];
      for (const f of list) {
        if (!s.startsWith(f, i)) continue;
        tries.push(f);
      }
      // a doubled consonant is written once: بچه bachche
      if (u.t === 'C' && k && snd[k - 1].t === 'C' && snd[k - 1].r[0] === u.r[0]) tries.push('');
      if (u.t === 'C' && snd[k + 1] && snd[k + 1].t === 'C' && snd[k + 1].r.startsWith(u.r)) tries.push('');
      for (const f of tries) {
        const r = go(i + f.length, k + 1, f);
        if (r) return [f, ...r];
      }
      if (i < s.length && SILENT.has(s[i])) { const r = go(i + 1, k, ''); if (r) { r[0] = s[i] + r[0]; return r; } }
      memo.add(id);
      return null;
    };
    const r = go(0, 0, '');
    if (!r) return null;
    const tail = r.pop();
    if (tail) r[r.length - 1] += tail;
    return r;
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Persian letters, text in the guide).
  function syllables(w) {
    const g = word(w), snd = sounds(g);
    const vi = snd.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    const src = align(w, snd);
    const whole = [{ ch: NORM(w), text: g, long: snd.some(s => s.long) }];
    if (vi.length < 2 || !src) return whole;
    const groups = vi.map(() => []);
    let k = 0;
    snd.forEach((s, i) => {
      const x = { ...s, src: src[i] };
      if (s.t === 'V') { groups[k].push(x); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(x); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(x); return; }
      const run = nextV - prevV - 1, pos = i - prevV; // consonants between two vowels: one opens the next syllable
      if (pos === run) groups[k].push(x); else groups[k - 1].push(x);
    });
    return groups.map(x => ({ ch: x.map(s => s.src).join(''), text: x.map(s => s.r).join(''), long: x.some(s => s.long) }));
  }

  // The last one is the half-space (zero-width non-joiner) inside words such as می‌خوام.
  const LETTER = '\u0621-\u063A\u0641-\u0652\u0654\u0670\u067E\u0686\u0698\u06A9\u06AF\u06CC\u200C';
  const WORD = new RegExp(`[${LETTER}]+`, 'g');
  const CONSONANT = new RegExp(`[${LETTER.replace('\u0641-\u0652\u0654\u0670', '\u0641-\u064A').replace('\u200C', '')}]`);

  const api = {
    code: 'fa',
    bcp47: 'fa-IR',
    name: 'Persian',
    dir: 'rtl',
    // The two people in every conversation (Microsoft's voices Farid and Dilara, until native recordings
    // replace them).
    speakers: { male: 'Reza', female: 'Maryam' },
    testPhrase: 'سلام! حالتون چطوره؟',
    // Anything that is not part of a word: Persian letters, vowel marks and the half-space are.
    notLetters: new RegExp(`[^${LETTER}]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    combining: /[\u064B-\u0652\u0654\u0670]/,
    // Speech recognition: compare without vowel marks, hamza, punctuation or spaces.
    speechNorm: s => STRIP(s).replace(/[أإآ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ی').replace(/\u200C/g, '')
      .replace(/[\s.,!?…'"“”:;()—–،؟؛۔-]/g, ''),
    syncUrl: 'https://learn-persian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces.
    part(it, text) {
      const t = [...NORM(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NORM(it.th).replace(/[\u25CC\u0640]/g, '').split(/\s+/)).filter(Boolean).map(f => [...NORM(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
          if (f.length === 1 && CONSONANT.test(f[0])) for (let j = i + 1; j < t.length && MARKS.test(t[j]); j++) marks[j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: the Persian alphabet.
    letters: {
      tab: 'Letters',
      kinds: { letter: 'letter', long: 'letter', throat: 'letter', vowel: 'vowel mark', sign: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Persian letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NORM(text).replace(WORD, word).replace(/،/g, ',').replace(/؟/g, '?').replace(/؛/g, ';').replace(/۔/g, '.').replace(/[“”«»]/g, '"')
        .replace(/khodaa ro shekar/g, 'khodaa ro shokr'); // شکر is shekar, sugar, and shokr, thanks
    },
    // The key of a word's own recording and meaning: the word itself, with any mark it has.
    wordKey(text, from, to) {
      return NORM(text.slice(from, to)).replace(api.notLetters, '');
    },
    syllables,
    word,
    known: w => !!lookup(w), // in the table? (tools/check_course.js)
    aligned: w => !!align(w, sounds(word(w))), // does the guide fit the spelling? (tools/check_course.js)

    // Persian has no masculine or feminine at all, not even he and she (اون is both). The forms are only used
    // for the names of the two people:
    //   {m|f}      said by the man | said by the woman
    //   {>m|f}     said to a man | said to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
