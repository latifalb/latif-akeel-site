/* The shelves: Latif's picks, from his posts. Built by build_data.py. */
const SHEETS = {"covers": {"cols": 8, "rows": 7, "w": 168, "h": 244}, "books": {"cols": 6, "rows": 7, "w": 210, "h": 305}, "pubs": {"cols": 5, "rows": 8, "w": 200, "h": 250}, "pods": {"cols": 6, "rows": 11, "w": 288, "h": 162}, "chan": {"cols": 6, "rows": 3, "w": 288, "h": 162}, "icons": {"cols": 7, "rows": 5, "w": 300, "h": 300, "x": "webp"}, "kids": {"cols": 8, "rows": 5, "w": 200, "h": 250}, "kidtv": {"cols": 6, "rows": 8, "w": 288, "h": 162}};
const SHOPS = [
{
"id": "books",
"n": "Books",
"ar": "كتب",
"c": 0,
"s": [
"covers",
"books",
"pubs"
],
"l": [
[
"Where to buy",
[
{
"k": "b:als",
"n": "Alseerat",
"p": "USA",
"d": "Dearborn Heights, Michigan",
"c": 4,
"u": "https://www.instagram.com/alseerat.usa/",
"ig": "alseerat.usa",
"f": "SO-17",
"i": 0
},
{
"k": "b:huj",
"n": "Hujjat Bookshop",
"p": "UK",
"d": "London. Ships worldwide",
"c": 4,
"u": "https://hujjatbookshop.co.uk",
"f": "SO-17",
"i": 4
},
{
"k": "b:gp",
"n": "GreenPalm",
"p": "India",
"d": "Delhi. Delivers across India",
"c": 4,
"u": "https://www.instagram.com/greenpalmindia/",
"ig": "greenpalmindia",
"f": "SO-17",
"i": 8
},
{
"k": "b:aus",
"n": "Shia Books",
"p": "Australia",
"d": "Sydney. Ships worldwide",
"c": 4,
"u": "https://www.instagram.com/_shiabooks/",
"ig": "_shiabooks",
"f": "SO-17",
"i": 12
},
{
"k": "b:bur",
"n": "al-Burāq",
"p": "Online",
"d": "US-based. Ships worldwide",
"c": 4,
"u": "https://www.instagram.com/alburaq.publications/",
"ig": "alburaq.publications",
"f": "SO-17",
"i": 16
},
{
"k": "b:sbc",
"n": "Sun Behind The Cloud",
"p": "Tafsir, poetry and kids’ stories",
"d": "UK. Ships internationally",
"c": 4,
"u": "https://www.instagram.com/sunbehindcloud/",
"ig": "sunbehindcloud",
"f": "SO-17",
"i": 20
},
{
"k": "b:sk",
"n": "Shia Kids",
"p": "Books and toys for kids",
"d": "UK. Ships to some countries",
"c": 4,
"u": "https://www.instagram.com/shiakidsorg/",
"ig": "shiakidsorg",
"f": "SO-17",
"i": 24
},
{
"k": "b:kisa",
"n": "Al-kisa Foundation",
"p": "Print, plus free downloads",
"d": "US store. Some titles are free as digital copies",
"c": 4,
"u": "https://www.instagram.com/alkisafoundation/",
"ig": "alkisafoundation",
"f": "SO-17",
"i": 28
},
{
"k": "b:shelves",
"n": "Shia Shelves",
"p": "Australia",
"d": "Sydney. Ships worldwide",
"c": 4,
"u": "https://shiashelves.com.au",
"ig": "shiashelves",
"f": "SO-05",
"i": 32
},
{
"k": "b:taha",
"n": "House of Taha",
"p": "UK",
"d": "London. Delivers globally",
"c": 4,
"u": "https://houseoftaha.com",
"ig": "houseoftaha",
"f": "SO-05",
"i": 36
},
{
"k": "b:cok",
"n": "City of Knowledge",
"p": "Canada",
"d": "Ships globally",
"c": 4,
"u": "https://cityofknowledge.ca",
"ig": "cityofknowledge_",
"f": "SO-05",
"i": 40
},
{
"k": "b:ahlulbayt",
"n": "Ahlulbayt Bookstore",
"p": "New Zealand",
"d": "Ships worldwide",
"c": 4,
"u": "https://ahlulbaytbookstore.com",
"ig": "ahlulbayt_bookstore",
"f": "SO-05",
"i": 44
},
{
"k": "b:shabab",
"n": "Shabab al-Janneh",
"p": "Lectures turned into books",
"d": "Written for youth",
"c": 4,
"u": "https://shababaljanneh.com",
"ig": "shababaljanneh",
"f": "SO-05",
"i": 48
}
]
],
[
"From the posts",
[
{
"k": "o:BA-11:0",
"n": "أصول تزكية النفس وتوعيتها",
"p": "السيد محمد باقر السيستاني",
"d": "الجزء الأول، ٣٤٦ صفحة",
"u": "https://alfeker.net/b/6223/",
"c": 1,
"f": "BA-11",
"g": "Get the book",
"ar": 1,
"i": 0
},
{
"k": "o:BA-11:1",
"n": "تهذيب النفس ودوره في بناء الفرد والمجتمع",
"p": "السيد محمد باقر السيستاني",
"d": "كتيّب من ٤٢ صفحة",
"u": "https://alfeker.net/b/5112/",
"c": 1,
"f": "BA-11",
"g": "Get the book",
"ar": 1,
"i": 1
},
{
"k": "o:BA-11:2",
"n": "تهذيب النفس، نسخة صوتية",
"p": "السيد محمد باقر السيستاني",
"d": "ساعة واحدة، قناة نقرأ الكتب على يوتيوب",
"u": "https://youtu.be/ZFE4tmaXeP0",
"c": 1,
"f": "BA-11",
"g": "Get the book",
"ar": 1,
"i": 2
},
{
"k": "o:BA-09:0",
"n": "Discovering Shi'i Islam",
"d": "Where Shi'i Islam comes from, what it teaches and how it is practised.",
"u": "https://www.shiabooks.com.au/products/discovering-shii-islam-m-a-shomali",
"c": 1,
"f": "BA-09",
"g": "Get the book",
"i": 3
},
{
"k": "o:BA-09:1",
"n": "Lessons on Islamic Beliefs",
"d": "The five principles of religion, based on his lecture series.",
"u": "https://www.shiabooks.com.au/products/lessons-on-islamic-beliefs-m-a-shomali",
"c": 1,
"f": "BA-09",
"g": "Get the book",
"i": 4
},
{
"k": "o:BA-09:2",
"n": "Self Development",
"d": "Eight essays on Islamic spirituality, with practical steps for the journey.",
"u": "https://www.shiabooks.com.au/products/self-development-essays-on-islamic-spirituality-m-a-shomali",
"c": 1,
"f": "BA-09",
"g": "Get the book",
"i": 5
},
{
"k": "o:BA-09:3",
"n": "Lessons on Knowing the Qur'an",
"d": "What the Qur'an really is, and how to build a better connection with it.",
"u": "https://al-buraq.org/products/lessons-on-knowing-the-quran",
"c": 1,
"f": "BA-09",
"g": "Get the book",
"i": 6
},
{
"k": "o:BA-09:4",
"n": "Connection Between Imam Husayn & Imam Mahdi",
"d": "Why Imam Mahdi (aj) speaks so much of Imam Husayn (a).",
"u": "https://al-buraq.org/products/connection-between-imam-husayn-imam-mahdi",
"c": 1,
"f": "BA-09",
"g": "Get the book",
"i": 7
},
{
"k": "o:BA-06:0",
"n": "تجربتي مع الدين",
"d": "كيف ينسجم الدين مع ضمير الإنسان؟ من تجربة المؤلف نفسه",
"u": "https://alfeker.net/b/5106/",
"c": 1,
"f": "BA-06",
"g": "Get the book",
"ar": 1,
"i": 8
},
{
"k": "o:BA-06:1",
"n": "أفي الله شكّ؟",
"d": "جواب عقلي هادئ على الشكّ في وجود الله تعالى",
"u": "https://alfeker.net/b/5107/",
"c": 1,
"f": "BA-06",
"g": "Get the book",
"ar": 1,
"i": 9
},
{
"k": "o:BA-06:2",
"n": "تجربتي التربوية في الحياة",
"d": "كيف يعرف الإنسان نفسه، ويقوّي إرادته، ويحاسبها؟",
"u": "https://alfeker.net/b/5111/",
"c": 1,
"f": "BA-06",
"g": "Get the book",
"ar": 1,
"i": 10
},
{
"k": "o:BA-06:3",
"n": "تهذيب النفس",
"d": "كيف يبدأ بناء المجتمع من تهذيب النفس؟",
"u": "https://alfeker.net/b/5112/",
"c": 1,
"f": "BA-06",
"g": "Get the book",
"ar": 1,
"i": 11
},
{
"k": "o:BA-06:4",
"n": "رسالة المرأة في الحياة",
"d": "مكانة المرأة ودورها في الأسرة والمجتمع",
"u": "https://alfeker.net/b/5113/",
"c": 1,
"f": "BA-06",
"g": "Get the book",
"ar": 1,
"i": 12
},
{
"k": "o:BA-05:0",
"n": "ومضات",
"d": "خواطر قصيرة في تهذيب النفس والسير إلى الله تعالى",
"u": "https://alseraj.net/compositions/%D9%83%D8%AA%D8%A7%D8%A8-%D9%88%D9%85%D8%B6%D8%A7%D8%AA/",
"c": 1,
"f": "BA-05",
"g": "Get the book",
"ar": 1,
"i": 13
},
{
"k": "o:BA-05:1",
"n": "الوصايا الأربعون",
"d": "وصايا عملية في النفس والزواج والصيام والحج والزيارة",
"u": "https://alseraj.net/compositions/%D9%83%D8%AA%D8%A7%D8%A8-%D8%A7%D9%84%D9%88%D8%B5%D8%A7%D9%8A%D8%A7-%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%B9%D9%88%D9%86/",
"c": 1,
"f": "BA-05",
"g": "Get the book",
"ar": 1,
"i": 14
},
{
"k": "o:BA-05:2",
"n": "أسرار الصلاة",
"d": "كيف تنتقل الصلاة من حركات معتادة إلى حضور القلب؟",
"u": "https://alseraj.net/compositions/%D9%83%D8%AA%D8%A7%D8%A8-%D8%A3%D8%B3%D8%B1%D8%A7%D8%B1-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9/",
"c": 1,
"f": "BA-05",
"g": "Get the book",
"ar": 1,
"i": 15
},
{
"k": "o:BA-05:3",
"n": "نحو أسرة سعيدة",
"d": "كيف نبني بيتًا تسكن إليه النفس، في ضوء القرآن والروايات؟",
"u": "https://alseraj.net/compositions/%D9%83%D8%AA%D8%A7%D8%A8-%D9%86%D8%AD%D9%88-%D8%A3%D8%B3%D8%B1%D8%A9-%D8%B3%D8%B9%D9%8A%D8%AF%D8%A9/",
"c": 1,
"f": "BA-05",
"g": "Get the book",
"ar": 1,
"i": 16
},
{
"k": "o:BA-05:4",
"n": "نحو عشق الحسين (ع)",
"d": "تهيئة روحية تقرّب القلب من الإمام الحسين (ع)",
"u": "https://alseraj.net/compositions/%D9%83%D8%AA%D8%A7%D8%A8-%D9%86%D8%AD%D9%88-%D8%B9%D8%B4%D9%82-%D8%A7%D9%84%D8%AD%D8%B3%D9%8A%D9%86/",
"c": 1,
"f": "BA-05",
"g": "Get the book",
"ar": 1,
"i": 17
},
{
"k": "o:BA-02:0",
"n": "صلح الإمام الحسن (ع)",
"d": "قراءة جديدة تبيّن أنّ الصلح كان فتحًا مبينًا لمشروع الإمام علي (ع)",
"u": "https://albadri.info/hadi/?p=1879",
"c": 1,
"f": "BA-02",
"g": "Get the book",
"ar": 1,
"i": 18
},
{
"k": "o:BA-02:1",
"n": "شبهات وردود",
"d": "ردّ على شبهات أحمد الكاتب حول الإمامة ووجود الإمام المهدي (عج)",
"u": "https://albadri.info/hadi/?p=1380",
"c": 1,
"f": "BA-02",
"g": "Get the book",
"ar": 1,
"i": 19
},
{
"k": "o:BA-02:2",
"n": "السيرة النبوية",
"d": "سيرة النبي صلى الله عليه وآله من آبائه الكرام إلى وفاته، مع تحقيقات جديدة",
"u": "http://albadri.info/books/seerah/index.htm",
"c": 1,
"f": "BA-02",
"g": "Get the book",
"ar": 1,
"i": 20
},
{
"k": "o:BA-02:3",
"n": "النجف مرسى سفينة نوح (ع)",
"d": "دراسة جديدة ترى أنّ سفينة نوح (ع) رست في النجف، في ضوء القرآن والحديث والتراث القديم",
"u": "https://albadri.info/hadi/?p=997",
"c": 1,
"f": "BA-02",
"g": "Get the book",
"ar": 1,
"i": 21
},
{
"k": "o:SO-21:0",
"n": "Tafsir al-Mizan",
"p": "Allamah Tabataba'i",
"d": "All 114 surahs",
"u": "https://almizan.org",
"c": 1,
"f": "SO-21",
"g": "Get the book",
"i": 22
},
{
"k": "o:SO-21:1",
"n": "The Qur'an: An Explanatory Translation",
"p": "Sayyid Muhammad Rizvi",
"d": "Free online and in the app",
"u": "https://alquran.ca/chapters",
"c": 1,
"f": "SO-21",
"g": "Get the book",
"i": 23
},
{
"k": "o:SO-21:2",
"n": "Tafsir al-Tasnim",
"p": "Ayatollah Jawadi Amuli",
"d": "Al-Fatiha and key verses so far",
"u": "https://altasnim.org",
"c": 1,
"f": "SO-21",
"g": "Get the book",
"i": 24
},
{
"k": "o:SO-21:3",
"n": "The Pooya commentary",
"p": "Ayatollah Mahdi Pooya and S.V. Mir Ahmed Ali",
"d": "All 30 juz",
"u": "https://al-islam.org/person/mirza-mahdi-pooya",
"c": 1,
"f": "SO-21",
"g": "Read it free",
"i": 25
},
{
"k": "o:SO-21:4",
"n": "The Illuminating Lantern",
"p": "Shaykh Habib al-Kadhimi",
"d": "Juz 30",
"u": "https://al-islam.org/illuminating-lantern-exposition-subtleties-quran-part-thirty-habib-al-kazimi",
"c": 1,
"f": "SO-21",
"g": "Read it free",
"i": 26
},
{
"k": "o:SO-21:5",
"n": "Tafsir Tadabbur",
"p": "The World Federation",
"d": "Free app, al-Fatiha and Juz 25 to 30 so far",
"u": "https://apps.apple.com/us/app/tafsir-tadabbur-al-quran/id6760207918",
"c": 1,
"f": "SO-21",
"g": "Get the book",
"i": 27
},
{
"k": "o:SO-21:6",
"n": "Quran Hadi",
"p": "English and Arabic apps",
"d": "Free, tafsir on every verse",
"u": "https://hadiapp.net/quran-english/",
"c": 1,
"f": "SO-21",
"g": "Get the book",
"i": 28
},
{
"k": "o:B-02:0",
"n": "The Life of the Commander of the Faithful",
"p": "Shaykh al-Mufid",
"d": "11 min read",
"u": "https://www.al-islam.org/articles/life-commander-faithful-ali-ibn-abu-talib",
"c": 1,
"f": "B-02",
"g": "Read it free",
"i": 29
},
{
"k": "o:B-02:1",
"n": "A Letter from Father to Son",
"p": "Imam Ali (a)",
"d": "30 min read",
"u": "https://www.al-islam.org/articles/letter-father-son-last-will-ali-ibn-abi-talib",
"c": 1,
"f": "B-02",
"g": "Read it free",
"i": 30
},
{
"k": "o:B-02:2",
"n": "Nahj al-Balaghah for Children",
"p": "Ahlul Bayt World Assembly · for kids",
"d": "42 short passages",
"u": "https://www.al-islam.org/nahj-al-balaghah-children",
"c": 1,
"f": "B-02",
"g": "Read it free",
"i": 31
},
{
"k": "o:BS-SECOND-CHANCE:0",
"n": "A Second Chance: The Road from Prison to Karbala",
"p": "Sheikh Mateen Charbonneau",
"u": "https://www.amazon.com/dp/B0HRJZ57SJ",
"c": 1,
"f": "BS-SECOND-CHANCE",
"g": "Get the book",
"i": 32
},
{
"k": "o:B-01:0",
"n": "The Infallibles: Imam al-Baqir (a)",
"p": "Shaykh al-Mufid",
"d": "21 min read",
"u": "https://www.al-islam.org/articles/infallibles-imam-muhammad-ibn-ali-al-baqir-shaykh-al-mufid",
"c": 1,
"f": "B-01",
"g": "Read it free",
"i": 33
},
{
"k": "o:B-01:1",
"n": "Narratives of Imam al-Baqir (a)",
"p": "Tuhaf al-'Uqul · Ibn Shu'ba",
"d": "23 min read",
"u": "https://www.al-islam.org/tuhaf-al-uqul-ibn-shuba-al-harrani/narratives-imam-al-baqir",
"c": 1,
"f": "B-01",
"g": "Read it free",
"i": 34
},
{
"k": "o:B-01:2",
"n": "The Coins of Victory",
"p": "Mustafa Rahmandoust · for kids",
"d": "9 min read",
"u": "https://www.al-islam.org/coins-victory-mustafa-rahmandoust",
"c": 1,
"f": "B-01",
"g": "Read it free",
"i": 35
},
{
"k": "o:SH-01:0",
"n": "The Trustee of Allah: A Spiritual Journey Through Ziyārat Amīnullāh",
"p": "Sheikh Mustafa Ali Masood",
"u": "https://www.amazon.com.au/TRUSTEE-ALLAH-Spiritual-Journey-Am%C4%ABnull%C4%81h/dp/B0G6XBY9GR",
"c": 1,
"f": "SH-01",
"g": "Get the book",
"i": 36
}
]
],
[
"Publishers",
[
{
"k": "u:babulqaim",
"n": "Bab Ul Qaim Publications",
"d": "Two of the Four Books, volume by volume in English",
"c": 4,
"u": "https://www.instagram.com/babulqaim/",
"ig": "babulqaim",
"f": "SO-24",
"i": 0
},
{
"k": "u:reflect_14",
"n": "Reflect 14",
"d": "Shia literature, redesigned for this generation",
"c": 4,
"u": "https://www.instagram.com/reflect_14/",
"ig": "reflect_14",
"f": "SO-24",
"i": 4
},
{
"k": "u:jafari_propagation",
"n": "JPC",
"d": "Shia books in English and Urdu, from Mumbai",
"c": 4,
"u": "https://www.instagram.com/jafari_propagation/",
"ig": "jafari_propagation",
"f": "SO-24",
"i": 8
},
{
"k": "u:islamic_publishing_house",
"n": "IPH",
"d": "Translations like Sunan an-Nabi and House of Sorrows",
"c": 4,
"u": "https://www.instagram.com/islamic_publishing_house/",
"ig": "islamic_publishing_house",
"f": "SO-24",
"i": 12
},
{
"k": "u:ansariyan_publications",
"n": "ansariyanpublications",
"d": "A Qom publisher with a book in almost every post",
"c": 4,
"u": "https://www.instagram.com/ansariyan_publications/",
"ig": "ansariyan_publications",
"f": "SO-24",
"i": 16
},
{
"k": "u:tasneeminstitute",
"n": "Tasneem Institute",
"d": "11 books from trusted scholars, plus free short reads",
"c": 4,
"u": "https://www.instagram.com/tasneeminstitute/",
"ig": "tasneeminstitute",
"f": "SO-01",
"i": 20
},
{
"k": "u:alburaq.publications",
"n": "al-Buraq Publications",
"d": "US publisher and marketplace that ships worldwide",
"c": 4,
"u": "https://www.instagram.com/alburaq.publications/",
"ig": "alburaq.publications",
"f": "SO-01",
"i": 24
},
{
"k": "u:sunbehindcloud",
"n": "Sun Behind The Cloud",
"d": "Books for adults and kids, from parenting to tafsir",
"c": 4,
"u": "https://www.instagram.com/sunbehindcloud/",
"ig": "sunbehindcloud",
"f": "SO-01",
"i": 28
},
{
"k": "u:householdpublications",
"n": "Household Publications",
"d": "Books about the Household of the Prophet (s)",
"c": 4,
"u": "https://www.instagram.com/householdpublications/",
"ig": "householdpublications",
"f": "SO-01",
"i": 32
},
{
"k": "u:lanternpublications",
"n": "Lantern Publications",
"d": "Islam through the teachings of the Ahlulbayt (as)",
"c": 4,
"u": "https://www.instagram.com/lanternpublications/",
"ig": "lanternpublications",
"f": "SO-01",
"i": 36
}
]
]
]
},
{
"id": "podcasts",
"n": "Podcasts",
"ar": "بودكاست",
"c": 1,
"s": [
"pods",
"pods",
"chan"
],
"l": [
[
"English",
[
{
"k": "p:am",
"n": "After Maghrib",
"d": "Big community debates, with laughs",
"c": 3,
"u": "https://www.youtube.com/@AfterMaghrib",
"f": "SO-07",
"i": 0
},
{
"k": "p:vibes",
"n": "Shia Vibes",
"d": "Faith and daily life, on Imam Hussein TV",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLgz_bSlK7VLy3J3__3Y-UMr_TbienAIWa",
"f": "SO-07",
"i": 3
},
{
"k": "p:twelver",
"n": "The Twelver Podcast",
"d": "One scholar, one topic, in depth",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLcnwLREXLhXQ",
"f": "SO-07",
"i": 6
},
{
"k": "p:minbar",
"n": "Behind the Minbar",
"d": "From Masjid Al-Rasool in Toronto",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLf9l5LjLMTTUolc1p5X-WSU9Y0RgSmMC7",
"f": "SO-07",
"i": 9
},
{
"k": "p:prog",
"n": "Progeny Podcast",
"d": "Guest chats with Haj Mustafa Masoud",
"c": 3,
"u": "https://www.youtube.com/@ProgenyPodcast",
"f": "SO-07",
"i": 12
}
]
],
[
"Arabic",
[
{
"k": "p:ubur",
"n": "عبور من أفريقيا",
"d": "علماء من أفريقيا يروون قصة تشيّعهم",
"c": 3,
"u": "https://www.youtube.com/@sh_muhammad_qomi_kenya",
"f": "SO-22",
"ar": 1,
"i": 15
},
{
"k": "p:rawad",
"n": "رواد",
"d": "المنبر والتبليغ مع نخبة من المشايخ",
"c": 3,
"u": "https://www.youtube.com/@-rawadfoundation/search?query=%D8%A8%D9%88%D8%AF%D9%83%D8%A7%D8%B3%D8%AA",
"f": "SO-22",
"ar": 1,
"i": 18
},
{
"k": "p:h61",
"n": "٦١ هـ",
"d": "القصيدة والإنتاج الحسيني",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLn3t7Wp7SuOFLcVJ2j0T8BskHOgIw8E1V",
"f": "SO-22",
"ar": 1,
"i": 21
},
{
"k": "p:damgha",
"n": "دمغة",
"d": "أفكار وتجارب مع باقر عبدالكريم",
"c": 3,
"u": "https://www.youtube.com/@maprintfinger",
"f": "SO-22",
"ar": 1,
"i": 24
},
{
"k": "p:wy",
"n": "وياكم",
"d": "الدين والأسرة والمجتمع، من البحرين",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLPeKclGCsrUn0ODifG5XbaIuPRM4JsMuk",
"f": "SO-22",
"ar": 1,
"i": 27
},
{
"k": "p:hira",
"n": "حيرة",
"d": "الفكر والفلسفة مع الشيخ هادي اللواتي",
"c": 3,
"u": "https://www.youtube.com/@Hira-Hadi",
"f": "SO-10",
"ar": 1,
"i": 30
},
{
"k": "p:tasnim",
"n": "تسنيم",
"d": "قضايا فكرية معاصرة مع د. أحمد فيصل",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLxDVYJ08V_2r3I9rJs9ZbAqsXNXiS1VFr",
"f": "SO-10",
"ar": 1,
"i": 33
},
{
"k": "p:maeen",
"n": "معين",
"d": "رحلة مع أهل الحوزة والمنبر",
"c": 3,
"u": "https://www.youtube.com/@ma3een",
"f": "SO-10",
"ar": 1,
"i": 36
},
{
"k": "p:mu",
"n": "مثقف",
"d": "حوارات فكرية وثقافية للشباب",
"c": 3,
"u": "https://www.youtube.com/@Muthaqaf313",
"f": "SO-10",
"ar": 1,
"i": 39
},
{
"k": "p:sirat",
"n": "الصراط",
"d": "السيرة والعقيدة مع الشيخ جعفر الوائلي",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLvj6TD61dCDi-zXRYyE_idLBwF-uGFJ1n",
"f": "SO-10",
"ar": 1,
"i": 42
},
{
"k": "p:hujjah",
"n": "الحجة",
"d": "حوارات متنوعة مع إبراهيم حسن",
"c": 3,
"u": "https://www.youtube.com/@Al-Hujjah_Podcast",
"f": "SO-10",
"ar": 1,
"i": 45
},
{
"k": "p:shaq",
"n": "شقشقة",
"d": "العقيدة والسيرة مع الملا أحمد صدّيق",
"c": 3,
"u": "https://www.youtube.com/@AhmadSeddiq",
"f": "SO-06",
"ar": 1,
"i": 48
},
{
"k": "p:najaf",
"n": "بتوقيت النجف",
"d": "النجف الأشرف وحوزتها العلمية",
"c": 3,
"u": "https://www.youtube.com/@najaf.time0",
"f": "SO-06",
"ar": 1,
"i": 51
},
{
"k": "p:qaida",
"n": "١٠٠ قاعدة قرآنية",
"d": "مع الشيخ زمان الحسناوي",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLd8ISZnHEDu0",
"f": "SO-06",
"ar": 1,
"i": 54
},
{
"k": "p:hynama",
"n": "هَيْنَمة",
"d": "قضايا المجتمع بمنظور ديني",
"c": 3,
"u": "https://www.youtube.com/@HYNAMA",
"f": "SO-06",
"ar": 1,
"i": 57
},
{
"k": "p:kash",
"n": "كشكول",
"d": "حوارات دينية وثقافية من البحرين",
"c": 3,
"u": "https://www.youtube.com/@KashkoolBahrani",
"f": "SO-06",
"ar": 1,
"i": 60
}
]
],
[
"YouTube",
[
{
"k": "c:jalsat",
"n": "جلسات فكرية",
"d": "جلسات في العقيدة والفكر وقضايا العصر",
"c": 3,
"u": "https://www.youtube.com/@jalsatfekria",
"f": "SO-12",
"ar": 1,
"i": 0
},
{
"k": "c:fajr",
"n": "فجر عاشوراء",
"d": "مواعظ أسبوعية وسيرة أهل البيت (ع)",
"c": 3,
"u": "https://www.youtube.com/@fajrashura",
"f": "SO-12",
"ar": 1,
"i": 3
},
{
"k": "c:madr",
"n": "مدرك",
"d": "محاضرات ودورات للباحثين وطلبة العلم",
"c": 3,
"u": "https://www.youtube.com/@madrkiq",
"f": "SO-12",
"ar": 1,
"i": 6
},
{
"k": "c:mahdi",
"n": "مركز الإمام المهدي",
"d": "كل ما يخص الإمام المهدي (عج)",
"c": 3,
"u": "https://www.youtube.com/@tvmahdi",
"f": "SO-12",
"ar": 1,
"i": 9
},
{
"k": "c:rawad",
"n": "روّاد",
"d": "لإعداد الخطباء والمبلّغين",
"c": 3,
"u": "https://www.youtube.com/@-rawadfoundation",
"f": "SO-12",
"ar": 1,
"i": 12
}
]
]
]
},
{
"id": "apps",
"n": "Apps",
"ar": "تطبيقات",
"c": 2,
"s": [
"icons",
"icons"
],
"l": [
[
"English",
[
{
"k": "a:Shia+",
"n": "Shia+",
"l": "Shia+",
"h": "Prayer times.",
"b": "On your wrist.",
"d": "An Apple Watch app, Lock Screen widgets, the adhan and a daily a'mal tracker. No ads.",
"s": "1511772373",
"p": "com.alkisa.ShiaPlus",
"ig": "alkisafoundation",
"u": "https://apps.apple.com/app/id1511772373",
"f": "SO-11",
"i": 0
},
{
"k": "a:ShiaNūr",
"n": "ShiaNūr",
"l": "ShiaNūr",
"h": "Recite the Quran.",
"b": "It follows you.",
"d": "Skip a word and it turns red until you say it right. Plus duas and ziyarat, in 17 languages.",
"s": "6784434772",
"p": "com.nahiaahmad.shianur",
"ig": "shianurofficial",
"u": "https://apps.apple.com/app/id6784434772",
"f": "SO-11",
"i": 1
},
{
"k": "a:Anwaar",
"n": "Anwaar",
"l": "Anwaar",
"h": "Find a hadith.",
"b": "With its source.",
"d": "4,450 hadith in Arabic, 2,800 in English. Search by topic, speaker or book, even offline.",
"s": "1544517430",
"p": "com.hhafiz.anwaar",
"ig": "anwaarhadithapp",
"u": "https://apps.apple.com/app/id1544517430",
"f": "SO-11",
"i": 2
},
{
"k": "a:Habib",
"n": "Habib",
"l": "Habib",
"h": "Ask for a dua.",
"b": "It opens it.",
"d": "An AI assistant for 1,000+ duas, 13,000 books and the full Quran, in 20 languages.",
"s": "1658719511",
"p": "com.habibapp.habib",
"ig": "habibofficial_en",
"u": "https://apps.apple.com/app/id1658719511",
"f": "SO-11",
"i": 3
},
{
"k": "a:Al-Ayn",
"n": "Al-Ayn",
"l": "Al-Ayn",
"h": "Support an orphan.",
"b": "In a few taps.",
"d": "Donate to the care of orphaned children, and keep track of what you give.",
"s": "1424196412",
"p": "com.tis.alayn",
"ig": "alaynuk",
"u": "https://apps.apple.com/app/id1424196412",
"f": "SO-11",
"i": 4
},
{
"k": "a:Balagha",
"n": "Balagha",
"l": "Balagha",
"h": "Nahj al-Balagha.",
"b": "In your language.",
"d": "The words of Imam Ali (a) in English, Urdu, Farsi, French and more than 20 others.",
"p": "balagha.app",
"w": "https://balagha.app",
"u": "https://balagha.app",
"f": "SO-11",
"i": 5
},
{
"k": "a:Mimber",
"n": "Mimber",
"l": "Mimber",
"h": "A Shia library.",
"b": "Even offline.",
"d": "Dozens of books and audiobooks, plus a 40-day Ziyarat Ashura streak. No ads, no account.",
"s": "6826908309",
"p": "com.mimber.reader",
"ig": "imam.and.science",
"u": "https://apps.apple.com/app/id6826908309",
"f": "SO-03",
"i": 6
},
{
"k": "a:Mizan Institute",
"n": "Mizan Institute",
"l": "Mizan",
"h": "Take a class.",
"b": "On the drive.",
"d": "Podcasts on Nahj al-Balagha and Sahifa Sajjadiya, plus full courses with lessons and quizzes.",
"s": "6781542232",
"p": "org.mizaninstitute.app",
"ig": "mizan.institute",
"u": "https://apps.apple.com/app/id6781542232",
"f": "SO-03",
"i": 7
},
{
"k": "a:Divine Pearls",
"n": "Divine Pearls",
"l": "Divine Pearls",
"h": "All of Mafatih.",
"b": "In your pocket.",
"d": "The full Quran, Mafatih and Sahifa Sajjadiya, with audio and translation for almost everything.",
"s": "958928454",
"p": "com.namazandduas",
"u": "https://apps.apple.com/app/id958928454",
"f": "SO-03",
"i": 8
},
{
"k": "a:Shia Toolkit",
"n": "Shia Toolkit",
"l": "Shia Toolkit",
"h": "3,000+ ebooks.",
"b": "And the adhan.",
"d": "Prayer times, monthly a'mal, Hajj and ziyarat guides, plus hyder.ai to ask questions.",
"s": "702458202",
"p": "anywheresoftware.b4a.SIAToolKit",
"ig": "shia.toolkit",
"u": "https://apps.apple.com/app/id702458202",
"f": "SO-03",
"i": 9
},
{
"k": "a:Shia Muslim",
"n": "Shia Muslim",
"l": "Shia Muslim",
"h": "Qadha to make up?",
"b": "Track it here.",
"d": "Logs your missed prayers and fasts. Also has the Quran in 20 languages and 6,000+ hadith.",
"s": "1613187510",
"p": "com.shiamuslimproject.main",
"ig": "shiamuslim_app",
"u": "https://apps.apple.com/app/id1613187510",
"f": "SO-03",
"i": 10
},
{
"k": "a:Tafsir Tadabbur al-Qur'an",
"n": "Tafsir Tadabbur al-Qur'an",
"l": "Tadabbur",
"h": "Don't just recite.",
"b": "Understand it.",
"d": "Tafsir Tadabbur al-Qur'an: verse commentary and reflections, from The World Federation.",
"s": "6760207918",
"p": "org.worldfederation.tafsirapp",
"ig": "wfksimc",
"u": "https://apps.apple.com/app/id6760207918",
"f": "SO-03",
"i": 11
},
{
"k": "a:Hujjah.org",
"n": "Hujjah.org",
"l": "Hujjah",
"h": "A direct line",
"b": "to Najaf.",
"d": "Ask a ruling and see its source in Sayyid al-Sistani's books.",
"p": "org.hujjah.app",
"w": "https://hujjah.org",
"o": "The iPhone app is on its way.",
"ig": "hujjah_org",
"u": "https://hujjah.org",
"f": "SO-03",
"i": 12
},
{
"k": "a:Thaqalayn",
"n": "Thaqalayn",
"l": "Thaqalayn",
"h": "32,000+ hadith.",
"b": "One app.",
"d": "Al-Kafi, Nahj al-Balagha and the Quran with tafsir, all searchable offline.",
"s": "1632308350",
"p": "com.thaqa.book_app",
"ig": "thaqalayn.foundation",
"u": "https://apps.apple.com/app/id1632308350",
"f": "SO-02",
"i": 13
},
{
"k": "a:Quran Hadi",
"n": "Quran Hadi",
"l": "Quran Hadi",
"h": "Ask the tafsir.",
"b": "Get answers.",
"d": "AI chat built on Ahlul Bayt tafsir, plus word-by-word English for every ayah.",
"s": "1448200816",
"p": "net.firstcause.quran_english",
"u": "https://apps.apple.com/app/id1448200816",
"f": "SO-02",
"i": 14
},
{
"k": "a:Rawda",
"n": "Rawda",
"l": "Rawda",
"h": "Name any latmiya.",
"b": "In seconds.",
"d": "Shiazam listens and finds it. Thousands of latmiyat, duas and ziyarat, no ads.",
"s": "6747696109",
"p": "com.rawdaplayer.rawda",
"ig": "rawda.app",
"u": "https://apps.apple.com/app/id6747696109",
"f": "SO-02",
"i": 15
},
{
"k": "a:Deen",
"n": "Deen",
"l": "Deen",
"h": "Learn your deen.",
"b": "Step by step.",
"d": "Lessons from Tawhid to Imamate, plus an AI that cites its source. Fiqh rulings from sistani.org.",
"s": "6762211567",
"p": "com.thedeenfoundation.deen",
"ig": "thedeen.foundation",
"u": "https://apps.apple.com/app/id6762211567",
"f": "SO-02",
"i": 16
},
{
"k": "a:Shia Research",
"n": "Shia Research",
"l": "Shia Research",
"h": "Ask anything.",
"b": "See the source.",
"d": "AI answers from 375,000+ passages of the Four Books and more, cited line by line.",
"s": "6794732891",
"p": "org.shiaresearch.library",
"ig": "shiaresearchorg",
"u": "https://apps.apple.com/app/id6794732891",
"f": "SO-02",
"i": 17
},
{
"k": "a:DeenWell",
"n": "DeenWell",
"l": "DeenWell",
"h": "Short lessons.",
"b": "Real sources.",
"d": "Illustrated chapters on the Prophets, Ahlul Bayt and Karbala, cited from al-Kafi and Nahj al-Balagha.",
"s": "6784243129",
"p": "com.deenwell.app",
"ig": "deenwellco",
"u": "https://apps.apple.com/app/id6784243129",
"f": "SO-02",
"i": 18
}
]
],
[
"Arabic",
[
{
"k": "a:Thaqalayn Library",
"n": "Thaqalayn Library",
"l": "مكتبة الثقلين",
"h": "مكتبة شيعية كاملة.",
"b": "في هاتفك.",
"d": "نحو ١٨ ألف كتاب ومجلد، ومساعد ذكي يجيبك من كتب المكتبة ويذكر مصدر كل جواب.",
"s": "6807913283",
"p": "com.thaqalaynlibrary.app",
"u": "https://apps.apple.com/app/id6807913283",
"f": "SO-13",
"ar": 1,
"i": 19
},
{
"k": "a:Atharah",
"n": "Atharah",
"l": "أثارة",
"h": "ابحث عن الحديث.",
"b": "وارجع إلى مصدره.",
"d": "موقع للبحث في الحديث والقرآن وفتاوى السيد السيستاني (دام ظله). البحث النصي مجاني.",
"w": "https://atharah.ai",
"o": "Opens in any browser.",
"ig": "atharah.ai",
"u": "https://atharah.ai",
"f": "SO-13",
"ar": 1,
"i": 20
},
{
"k": "a:Al-Masdar",
"n": "Al-Masdar",
"l": "المصدر",
"h": "دروس الحوزة.",
"b": "أينما كنت.",
"d": "أكثر من ١٣ ألف ملف صوتي، من المقدمات إلى السطوح العليا، مع معاجم فقهية وأصولية.",
"s": "1300480541",
"p": "iq.alhikmeh.the_source",
"u": "https://apps.apple.com/app/id1300480541",
"f": "SO-13",
"ar": 1,
"i": 21
},
{
"k": "a:Madinat al-Hikma",
"n": "Madinat al-Hikma",
"l": "مدينة الحكمة",
"h": "حِكم أهل البيت.",
"b": "وسيرتهم وأدعيتهم.",
"d": "أقوال وتفسير وزيارات وقصائد، مع مواقيت الصلاة.",
"s": "976556518",
"p": "com.mohd.wisdomcity",
"ig": "hekm01",
"u": "https://apps.apple.com/app/id976556518",
"f": "SO-13",
"ar": 1,
"i": 22
},
{
"k": "a:Nibras al-Zairin",
"n": "Nibras al-Zairin",
"l": "نبراس الزائرين",
"h": "زيارات الأئمة.",
"b": "في مكان واحد.",
"d": "نصوص الزيارات مع تسجيلات صوتية، وعند وصولك إلى المرقد يعرض لك زيارته.",
"s": "1643485576",
"p": "org.masaha.nebras",
"u": "https://apps.apple.com/app/id1643485576",
"f": "SO-13",
"ar": 1,
"i": 23
},
{
"k": "a:Awrad",
"n": "Awrad",
"l": "أوراد",
"h": "وِردك اليومي.",
"b": "مع من تحب.",
"d": "أدعية وأذكار وزيارات، وختمة جماعية يأخذ فيها كل واحد جزءًا. بلا إعلانات.",
"s": "6824476619",
"p": "com.thediarybyghost.wird",
"u": "https://apps.apple.com/app/id6824476619",
"f": "SO-13",
"ar": 1,
"i": 24
},
{
"k": "a:Haqibat al-Mumin",
"n": "Haqibat al-Mumin",
"l": "حقيبة المؤمن",
"h": "عبادات يومك.",
"b": "في حقيبة واحدة.",
"d": "مواقيت الصلاة، وأكثر من ٧٠٠ دعاء وزيارة وذكر، وعدّاد للركعات لمن يسهو في صلاته.",
"s": "935681991",
"p": "net.alkafeel.mcb",
"ig": "haqybatelmomen",
"u": "https://apps.apple.com/app/id935681991",
"f": "SO-08",
"ar": 1,
"i": 25
},
{
"k": "a:Al-Mojib",
"n": "Al-Mojib",
"l": "المجيب",
"h": "عندك سؤال شرعي؟",
"b": "اسأل المجيب.",
"d": "أرسل سؤالك دون ذكر اسمك، ويأتيك الجواب وفق آراء المراجع، ومنهم السيد السيستاني (دام ظله).",
"s": "1478516416",
"p": "com.almojib.app",
"ig": "almojib.application",
"u": "https://apps.apple.com/app/id1478516416",
"f": "SO-08",
"ar": 1,
"i": 26
},
{
"k": "a:Quran Hadi ar",
"n": "Quran Hadi",
"l": "القرآن الهادي",
"h": "اقرأ الآية.",
"b": "وافهم تفسيرها.",
"d": "تفاسير الميزان والأمثل والنور، وتفسير روائي عن أهل البيت (عليهم السلام).",
"s": "1099481888",
"p": "net.firstcause.quran_arabic",
"u": "https://apps.apple.com/app/id1099481888",
"f": "SO-08",
"ar": 1,
"i": 27
},
{
"k": "a:Mafatih al-Jinan",
"n": "Mafatih al-Jinan",
"l": "مفاتيح الجنان",
"h": "مفاتيح الجنان.",
"b": "قراءةً واستماعًا.",
"d": "أعمال اليوم جاهزة أمامك، وأدعية الشهر تظهر لك تلقائيًا.",
"s": "1556901446",
"p": "com.inhousecode.todayprayers",
"u": "https://apps.apple.com/app/id1556901446",
"f": "SO-08",
"ar": 1,
"i": 28
},
{
"k": "a:Wafid",
"n": "Wafid",
"l": "وافد",
"h": "زيارة العتبات.",
"b": "أسهل مع وافد.",
"d": "بثّ مباشر وحجز المضيف وإرشاد الزائر، من العتبة العلوية المقدسة.",
"s": "6741360214",
"p": "net.imamali.wafid",
"ig": "imamalinet",
"u": "https://apps.apple.com/app/id6741360214",
"f": "SO-08",
"ar": 1,
"i": 29
},
{
"k": "a:Pure Self",
"n": "Pure Self",
"l": "النفس الزكية",
"h": "مواقيت الصلاة.",
"b": "ومناسبات الشيعة.",
"d": "مع أدعية وزيارات كل يوم، وأكثر من ١٦ ألف تقييم في متجر السعودية.",
"s": "409021279",
"o": "iPhone only.",
"u": "https://apps.apple.com/app/id409021279",
"f": "SO-08",
"ar": 1,
"i": 30
}
]
]
],
"need": [
[
"Qur'an and tafsir",
[
1,
11,
14,
27
]
],
[
"Hadith and books",
[
2,
5,
6,
13,
19,
22
]
],
[
"Duas and a'mal",
[
8,
24,
25,
28
]
],
[
"Prayer, every day",
[
0,
9,
10,
30
]
],
[
"Ask a question",
[
3,
12,
17,
20,
26
]
],
[
"Listen and learn",
[
7,
15,
16,
18,
21
]
],
[
"Give and visit",
[
4,
23,
29
]
]
],
"spot": [
[
19,
81.0,
235.1
],
[
19,
233.0,
331.1
],
[
20,
119.0,
235.1
],
[
21,
157.0,
235.1
],
[
22,
195.0,
235.1
],
[
23,
233.0,
235.1
],
[
24,
271.0,
235.1
],
[
0,
309.0,
235.1
],
[
1,
81.0,
259.1
],
[
1,
271.0,
331.1
],
[
2,
119.0,
259.1
],
[
3,
157.0,
259.1
],
[
4,
233.0,
259.1
],
[
5,
271.0,
259.1
],
[
25,
309.0,
259.1
],
[
26,
81.0,
283.1
],
[
26,
309.0,
331.1
],
[
27,
119.0,
283.1
],
[
28,
157.0,
283.1
],
[
29,
233.0,
283.1
],
[
30,
271.0,
283.1
],
[
6,
309.0,
283.1
],
[
7,
81.0,
307.1
],
[
8,
119.0,
307.1
],
[
9,
157.0,
307.1
],
[
10,
233.0,
307.1
],
[
11,
271.0,
307.1
],
[
14,
309.0,
307.1
],
[
16,
81.0,
331.1
],
[
17,
119.0,
331.1
],
[
18,
157.0,
331.1
],
[
13,
195,
283.4,
29.7
],
[
15,
185.2,
314.7,
16.9
],
[
12,
204.8,
314.7,
16.9
]
],
"z": 19.0
},
{
"id": "kids",
"n": "Kids",
"ar": "أطفال",
"c": 4,
"s": [
"kids",
"kidtv"
],
"l": [
[
"Books and toys",
[
{
"k": "k:saabiqoonbooks",
"n": "Saabiqoon Books",
"d": "Books that give children divine role models",
"c": 4,
"u": "https://www.instagram.com/saabiqoonbooks/",
"ig": "saabiqoonbooks",
"f": "SO-15",
"i": 0
},
{
"k": "k:aqeelahpublishing",
"n": "Aqeelah Books",
"d": "Board books on Sayyida Zaynab and Abbas (as)",
"c": 4,
"u": "https://www.instagram.com/aqeelahpublishing/",
"ig": "aqeelahpublishing",
"f": "SO-15",
"i": 4
},
{
"k": "k:mecca_llc",
"n": "Makers Educational Creative Collaborative for Arts",
"d": "The story of Khaybar, told by a little bird",
"c": 4,
"u": "https://www.instagram.com/mecca_llc/",
"ig": "mecca_llc",
"f": "SO-15",
"i": 8
},
{
"k": "k:littlemominspublishing",
"n": "Little Mo'mins Publishing",
"d": "Illustrated short stories of the Imams (as)",
"c": 4,
"u": "https://www.instagram.com/littlemominspublishing/",
"ig": "littlemominspublishing",
"f": "SO-15",
"i": 12
},
{
"k": "k:lanternkidspublications",
"n": "Lantern Kids",
"d": "Comics, picture books and handwriting practice",
"c": 4,
"u": "https://www.instagram.com/lanternkidspublications/",
"ig": "lanternkidspublications",
"f": "SO-15",
"i": 16
},
{
"k": "k:umaimenbooks",
"n": "UmAimen Books Ltd",
"d": "Stories and toys about the Ahlulbayt (as)",
"c": 4,
"u": "https://www.instagram.com/umaimenbooks/",
"ig": "umaimenbooks",
"f": "SO-04",
"i": 20
},
{
"k": "k:kisapublications",
"n": "Kisa Publications",
"d": "Scholar-led books, starting from age 0 to 3",
"c": 4,
"u": "https://www.instagram.com/kisapublications/",
"ig": "kisapublications",
"f": "SO-04",
"i": 24
},
{
"k": "k:sanadipublications",
"n": "Sanadi Publications",
"d": "Usul al-Deen and ABCs for little ones",
"c": 4,
"u": "https://www.instagram.com/sanadipublications/",
"ig": "sanadipublications",
"f": "SO-04",
"i": 28
},
{
"k": "k:figsnolive",
"n": "Figs & Olives",
"d": "For the child who asks why we pray",
"c": 4,
"u": "https://www.instagram.com/figsnolive/",
"ig": "figsnolive",
"f": "SO-04",
"i": 32
},
{
"k": "k:uswah_books",
"n": "Uswah Books",
"d": "Karbala stories for ages 5 to 15",
"c": 4,
"u": "https://www.instagram.com/uswah_books/",
"ig": "uswah_books",
"f": "SO-04",
"i": 36
}
]
],
[
"YouTube",
[
{
"k": "c:hakaya",
"n": "حكايا",
"d": "مسلسلات وتجارب علمية وأناشيد تربوية",
"c": 3,
"u": "https://www.youtube.com/@hakayabh",
"f": "SO-26",
"ar": 1,
"i": 0
},
{
"k": "c:waad",
"n": "فريق وعد",
"d": "أناشيد ورسوم متحركة في العقيدة والأخلاق",
"c": 3,
"u": "https://www.youtube.com/@w3dteam",
"f": "SO-26",
"ar": 1,
"i": 3
},
{
"k": "c:merza",
"n": "أناشيد ميرزا",
"d": "أناشيد للأطفال من سنتين إلى عشر سنوات",
"c": 3,
"u": "https://www.youtube.com/@ali-merza-official",
"f": "SO-26",
"ar": 1,
"i": 6
},
{
"k": "c:iso",
"n": "آيزو ميديا",
"d": "مسلسل رحلة خاصة وأناشيد بابا أمير",
"c": 3,
"u": "https://www.youtube.com/@isomedia_official",
"f": "SO-26",
"ar": 1,
"i": 9
},
{
"k": "c:four",
"n": "الأبطال الأربعة",
"d": "مسلسل كرتوني من العتبة العلوية المقدسة",
"c": 3,
"u": "https://www.youtube.com/playlist?list=PLIK_n34fCzaY",
"f": "SO-26",
"ar": 1,
"i": 12
},
{
"k": "c:nahj",
"n": "نهج علي",
"d": "مسلسل الجاندول وأفلام وأناشيد وبودكاست",
"c": 3,
"u": "https://www.youtube.com/@nahjali-313",
"f": "SO-26",
"ar": 1,
"i": 15
},
{
"k": "c:pearls",
"n": "Pearls of Light",
"d": "Mehdi and Layla ask the big questions",
"c": 3,
"u": "https://www.youtube.com/@PearlsofLight",
"f": "SO-23",
"i": 18
},
{
"k": "c:sktv",
"n": "Shia Kids TV",
"d": "Cartoons, nasheeds and duas on the Ahlulbayt (as)",
"c": 3,
"u": "https://www.youtube.com/@shiakidstv",
"f": "SO-23",
"i": 21
},
{
"k": "c:momin",
"n": "Little Mo'mins Publishing",
"d": "Story time from their books on the Imams (as)",
"c": 3,
"u": "https://www.youtube.com/@LMPublishing14",
"f": "SO-23",
"i": 24
},
{
"k": "c:mlm",
"n": "Mindful Little Muslims",
"d": "The 12 Imams on the Bus, and more rhymes",
"c": 3,
"u": "https://www.youtube.com/@MindfulLittleMuslims",
"f": "SO-23",
"i": 27
},
{
"k": "c:sabeel",
"n": "Sabeel Toons",
"d": "Rhymes in English and Urdu",
"c": 3,
"u": "https://www.youtube.com/@SabeelToonsOfficial",
"f": "SO-23",
"i": 30
},
{
"k": "c:huda",
"n": "Huda Kidz TV",
"d": "Ali and Zahra step into stories of the Ahlulbayt (as)",
"c": 3,
"u": "https://www.youtube.com/@HudaKidzTV",
"f": "SO-19",
"i": 33
},
{
"k": "c:fatimiyah",
"n": "Fatimiyah Animations",
"d": "Short stories with lessons from the Imams (as)",
"c": 3,
"u": "https://www.youtube.com/@Fatimiyah_Animations",
"f": "SO-19",
"i": 36
},
{
"k": "c:lfk",
"n": "Lady Fatemah Kids TV",
"d": "Home of The Ali & Zahra Show",
"c": 3,
"u": "https://www.youtube.com/@LadyFatemahKidsTV",
"f": "SO-19",
"i": 39
},
{
"k": "c:kisa",
"n": "Kisa Kids",
"d": "Cartoons, rhymes and Quran words",
"c": 3,
"u": "https://www.youtube.com/@KisaKids",
"f": "SO-19",
"i": 42
},
{
"k": "c:faraj",
"n": "Faraj Kids",
"d": "Nasheeds and cartoon adventures",
"c": 3,
"u": "https://www.youtube.com/@farajkids",
"f": "SO-19",
"i": 45
}
]
]
]
}
];
