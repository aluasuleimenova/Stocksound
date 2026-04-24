document.addEventListener('DOMContentLoaded', () => {
    
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    const noteData = {
        //Dombra notes with actual PDF links
        "1": { title: "Сылқым қыз", author: "Тәттімбет", desc: "Махаббатқа, жігіттің көңілін жаулайтын сиқырлы сезімдерге арналған нәзік әуен.", pdf: "https://www.dombra-master.kz/api/sheet-music/53/download" },
        "2": { title: "Шалқыма", author: "Айтқали Жайымов", desc: "Көтеріңкі көңіл-күй мен серпінді ырғақты білдіретін дәстүрлі туынды.", pdf: "https://www.dombra-master.kz/api/sheet-music/52/download" },
        "3": { title: "Би күйі", author: "Ахмет Жұбанов", desc: "Қазақ билерінің екпіні мен ырғағын бейнелейтін классикалық шығарма.", pdf: "https://www.dombra-master.kz/api/sheet-music/51/download" },
        "4": { title: "Түрік Маршы", author: "Моцарт", desc: "Әлемге әйгілі классикалық туындының домбыраға арналған өңдеуі.", pdf: "https://www.dombra-master.kz/api/sheet-music/50/download" },
        "5": { title: "Көңіл ашар", author: "Түркеш", desc: "Көңілді сергітетін, жарқын және тез орындалатын халықтық күй.", pdf: "https://www.dombra-master.kz/api/sheet-music/49/download" },
        "6": { title: "Ана толғауы", author: "Қаршыға", desc: "Анаға деген терең махаббат пен сағынышты білдіретін лирикалық туынды.", pdf: "https://www.dombra-master.kz/api/sheet-music/48/download" },
        "7": { title: "Қосбасар", author: "Тәттімбет", desc: "Тәттімбеттің шертпе күйлер мектебінің озық үлгісі, терең философиялық туынды.", pdf: "https://www.dombra-master.kz/api/sheet-music/47/download" },
        "8": { title: "Би", author: "Хабидолла Тастанов", desc: "Қазақ музыкасының заманауи ырғақтарымен ұштасқан би әуені.", pdf: "https://www.dombra-master.kz/api/sheet-music/46/download" },
        "9": { title: "Көкіл", author: "Қазанғап", desc: "Қазанғаптың ерекше стилін көрсететін, күрделі әрі бай мазмұнды күй.", pdf: "https://www.dombra-master.kz/api/sheet-music/45/download" },
        //piano notes with placeholder PDF links
        "10": { title: "Chasing Kou", author: "Antonio Passaretti", desc: "Батыр жоғалған махаббаттың символы — Kou-ды қуа беріп, естеліктердің, үміттің және өткенді қоя алмаудың ауыр күйінде адасады..", pdf: "" },
        "11":{ title: "Hit The Road Jack", author: "Ray Charles", desc: "Әйел өз серіктесінен шаршаған және олардың қарым-қатынасы біржола аяқталғанын білдіріп, оны батыл түрде кетуін сұрайды...", pdf: "" },
        "12":{ title: "River Flows in You", author: "Yiruma", desc: "Жұмсақ, романтикалық әрі арманшыл атмосфераны жеткізетін аспаптық фортепиано композициясы — сезімдер өзені тыңдаушының жүрегі арқылы баяу ағып жатқандай әсер қалдырады...", pdf: "." },
        "13":{ title: "Stay With Me", author: "Sam Smith", desc: "Бұл — жақындық пен жұбаныш іздеген адам туралы, сүйіктісінен біраз уақыт қасында қалып, кетпеуін өтінгені жайлы әңгіме..", pdf: "." },
        "14":{ title: "Young and Beautiful", author: "Lana Del Rey", desc: "Бұл — махаббат пен уақыт туралы ой-толғау, жастық пен сұлулық өткенде де серіктестің байланысы сақтала ма деген сұрақ..", pdf: "." },
        "15":{ title: "Perfect", author: "Ed Sheeran", desc: "Бұл — екі адам бір-бірін тауып, үйлесім сезініп, бірге өткізген сәттерден ләззат алатын шынайы, нәзік махаббаттың тарихы..", pdf: "." },
        "16":{ title: "  If I Ain’t Got You", author: "Alicia Keys", desc: "Бұл — нағыз махаббатсыз, шынайы сезімдер мен жақын қарым-қатынастарсыз байлық пен жетістіктің түкке тұрғысыз екенін, ал дәл солар өмірді толық ететінін баяндайды..", pdf: "." },
        "17":{ title: "Sparkle", author: "Kimi no na wa", desc: "Бұл — ғашықтық пен тағдырлы кездесудің сезімдерін жеткізеді, екі адам уақыт пен кеңістік арқылы өздерінің бытыраңқы тағдырларын біріктіруге тырысатын сәт.", pdf: "." },
        "18":{ title: " A Thousand Years", author: "Christina Perri", desc: "Бұл — уақытқа, сынақтарға және қашықтыққа төтеп беріп, өзгермей, терең күйінде қалатын мәңгілік, адал махаббат туралы әңгіме..", pdf: "." },
        //violin notes with placeholder PDF links
        "19":{ title: "The Four Seasons", author: "Antonio Vivaldi", desc: "Бұл туынды төрт бөліктен тұрады: «Жаз», «Күз», «Қыс» және «Көктем», әрқайсысы сәйкес мезгілдің табиғатын, сезімдерін және көріністерін музыка арқылы бейнелейді.", pdf: ",,,,,," },
        "20":{ title: "Meditation", author: "Jules  Massenet", desc: "Бұл — терең эмоцияларды, ішкі күрес пен рухани ізденісті жеткізетін лирикалық және медитативті туынды..", pdf: "." },
        "21":{ title: "Merry Go Round of Life", author: "Howl’s Moving Castle", desc: "Бұл — өмірдің айналмалы табиғатын, оның көтеріңкі сәттері мен қиындықтарын, сондай-ақ махаббат пен тағдырдың өзара байланысын жеткізетін әуен..", pdf: "." },
        "22":{ title: "Rewrite the Stars", author: "The Greatest Showman", desc: "Бұл — екі адамның бір-біріне деген сезімдерін, олардың арасындағы кедергілерді және оларды жеңу үшін бірге күресуге деген ұмтылыстарын жеткізетін романтикалық дуэт..", pdf: "." },
        "23":{ title: "Let Me Down Slowly", author: "Alec Benjamin", desc: "Бұл — бір адамның өз сезімдерін, үміттерін және қорқыныштарын жеткізетін, сондай-ақ қарым-қатынастың аяқталуымен күресуді қалайтынын баяндайтын әуен..", pdf: "." },
        "24":{ title: "Skyfall", author: "Adele", desc: "Бұл — қауіп-қатер мен құлдырау сезімдерін, сондай-ақ күш пен төзімділікті жеткізетін драмалық және эпикалық туынды..", pdf: "." },
        "25":{ title: "Orange", author: "Your Lie in April OST", desc: "Бұл — жастықтың қуанышы мен ауыртпалығын, сондай-ақ музыка мен махаббаттың емдік күшін жеткізетін әуен..", pdf: "." },
        "26":{ title: "Theme", author: "Violet Evergarden", desc: "Бұл — үміт пен қалпына келтіру сезімдерін, сондай-ақ өткенді қоя алмау мен алға жылжу арасындағы күресті жеткізетін әуен..", pdf: "." },
        "27":{ title: "Viva La Vida", author: "Coldplay", desc: "Бұл — билік пен сәттіліктің жоғалуын, сондай-ақ өкіну мен үміт сезімдерін жеткізетін әуен..", pdf: "." },
        //bayan notes with actual PDF links
        "28": { title: "Коробейники", author: "народная мелодия", desc: "Классическая русская народная песня, которая стала популярной благодаря фильму «Иван Васильевич меняет профессию».", pdf: "https://www.dombra-master.kz/api/sheet-music/54/download" },
        "29": { title: "Ягодка красная", author: "казачья народная песня", desc: "Казачья народная песня, которая рассказывает о красной ягодке, символизирующей любовь и страсть.", pdf: "https://www.dombra-master.kz/api/sheet-music/55/download" },
        "30": { title: "Катюша", author: "популярная советская песня", desc: "Знаменитая советская песня, посвященная девушке по имени Катюша, которая ждет своего возлюбленного с фронта.", pdf: "https://www.dombra-master.kz/api/sheet-music/56/download" },
        "31": { title: "Ой, мороз, мороз", author: "классическая русская народная песня", desc: "Русская народная песня, которая описывает суровую зиму и морозы, а также надежду на теплые дни.", pdf: "https://www.dombra-master.kz/api/sheet-music/57/download" },
        "32": { title: "Калинка", author: "русская народная мелодия", desc: "Знаменитая русская народная мелодия, которая стала символом русской культуры и часто исполняется на праздниках и концертах.", pdf: "https://www.dombra-master.kz/api/sheet-music/58/download" },
        "33": { title: "Одинокая гармонь", author: "романтическая советская песня", desc: "Романтическая советская песня, которая рассказывает о одинокой гармони, символизирующей тоску и одиночество.", pdf: "https://www.dombra-master.kz/api/sheet-music/59/download" },
        "34": { title: "Эй, ухнем!", author: "знаменитая русская народная песня", desc: "Знаменитая русская народная песня, которая описывает тяжелый труд и усталость, а также призывает к отдыху и веселью.", pdf: "https://www.dombra-master.kz/api/sheet-music/60/download" },
        "35": { title: "Валенки", author: "традиционная русская народная песня", desc: "Традиционная русская народная песня, которая рассказывает о валенках, символизирующих тепло и уют в холодную погоду.", pdf: "https://www.dombra-master.kz/api/sheet-music/61/download" },
        "36": { title: "Калинка", author: "русская народная мелодия", desc: "Знаменитая русская народная мелодия, которая стала символом русской культуры и часто исполняется на праздниках и концертах.", pdf: "https://www.dombra-master.kz/api/sheet-music/62/download" },
        //sybysgy notes with placeholder PDF links
        "37":{ title: "Гүлдерайым", author: "Жамал Омарова", desc: "Қазақтың халық әні. Махаббат пен жастық сезімді жырлайды. Ел арасында кең тараған лирикалық ән.", pdf: "." },
        "38":{ title: "Елім-ай", author: "қазақ халық әні", desc: "Қазақтың халық әні. Елге деген сағыныш пен туған жердің сұлулығын жырлайды. Көңілге жылы тиетін әуен.", pdf: "." },
        "39":{ title: "Дударай", author: "қазақ халық әні", desc: "Қазақтың халық әні. Махаббат пен сағынышты жырлайды. Көңілге жылы тиетін әуен.", pdf: "." },
        "40":{ title: "Япурай", author: "қазақ халық әні", desc: "Қазақтың халық әні. Елге деген сағыныш пен туған жердің сұлулығын жырлайды. Көңілге жылы тиетін әуен.", pdf: "." },
        "41":{ title: "Сәулем-айl", author: "қазақ халық әні", desc: "Қазақтың халық әні. Махаббат пен жастық сезімді жырлайды. Ел арасында кең тараған лирикалық ән.", pdf: "." },
        "42":{ title: "Балқадиша", author: "қазақ халық әні", desc: "Қазақтың халық әні. Махаббат пен жастық сезімді жырлайды. Ел арасында кең тараған лирикалық ән.", pdf: "." },
        "43":{ title: "Қараторғай", author: "халық әні", desc: "Қазақтың халық әні. Елге деген сағыныш пен туған жердің сұлулығын жырлайды. Көңілге жылы тиетін әуен.", pdf: "." },
        "44":{ title: "Келіншек", author: "халық күй-әуені", desc: "Қазақтың халық әні. Махаббат пен жастық сезімді жырлайды. Ел арасында кең тараған лирикалық ән.", pdf: "." },
        "45":{ title: "Ақ көгершін", author: "әні Ахмет Жұбанов", desc: "Қазақтың халық әні. Елге деген сағыныш пен туған жердің сұлулығын жырлайды. Көңілге жылы тиетін әуен.", pdf: "." },
        //kobyz notes with actual PDF links
        "46":{ title: "Қоңыр", author: "Қорқыт ата", desc: "Терең ойға жетелейтін, мұңлы әрі сабырлы күй. Адам жанының тыныштығын суреттейді.", pdf: "." },
        "47":{ title: " Аққу", author: "Қорқыт ата", desc: " Аққудың киелі құс ретіндегі бейнесі. Тазалық, адалдық пен қоштасу сарыны бар.", pdf: "." },
        "48":{ title: "Желмая", author: "Қорқыт ата", desc: "Желмаяның ерлігі мен батылдығын жырлайтын күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        "49":{ title: "Жез киік", author: "Ықылас Дүкенұлы", desc: "Жез киіктің сұлулығы мен ерлігін жырлайтын күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        "50":{ title: "Айрауық", author: "Ықылас Дүкенұлы", desc: "Айрауықтың нәзік әуені мен терең философиялық мағынасы бар күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        "51":{ title: "Қазан", author: "Ықылас Дүкенұлы", desc: "Қазанның құпиялығын, тереңдігін және күшін жырлайтын күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        "52":{ title: "Толғау", author: "Тілеп Аспантайұлы", desc: "Толғаудың терең философиялық мағынасы мен лирикалық әуені бар күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        "53":{ title: "Аллам жар", author: "Тілеп Аспантайұлы", desc: "Аллам жардың рухани тереңдігі мен лирикалық әуені бар күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        "54":{ title: "Сағыныш", author: "Тілеп Аспантайұлы", desc: "Сағыныштың терең философиялық мағынасы мен лирикалық әуені бар күй. Қорқыттың шеберлігін көрсетеді.", pdf: "." },
        //baraban notes with placeholder PDF links
        "55":{ title: "Ақпен бірге", author: "Moldanazar", desc: "«Ақпен бірге» — Moldanazar әні. Авторы — Галымжан Молданазар. Заманауи инди-поп бағытындағы шығарма, жеңіл синтезаторлық әуен мен терең сезімге құрылған..", pdf: "." },
        "56":{ title: "Той жыры", author: "Дос-Мұқасан", desc: "«Той жыры» — Дос-Мұқасанның әні. Авторы — Дос-Мұқасан. Қазақтың халықтық рок-музыкасының классикасы, тойдың қуанышы мен бірлігін жырлайды..", pdf: "." },
        "57":{ title: "Двигаться", author: "Raim", desc: "«Двигаться» — Raim әні. Авторы — Raim. Современный трек в жанре хип-хоп, который призывает двигаться вперед, несмотря на трудности и препятствия..", pdf: "." },
        "58":{ title: "Айыптама", author: "Ninety One", desc: "«Айыптама» — Ninety One әні. Авторы — Ninety One. Современный трек в жанре поп-музыки, который рассказывает о сложных отношениях и чувствах..", pdf: "." },
        "59":{ title: "Аңсау", author: "The Magic of Nomads", desc: "«Аңсау» — The Magic of Nomads әні. Авторы — The Magic of Nomads. Современный трек в жанре инди-рок, который передает чувства тоски и желания быть рядом с любимым человеком..", pdf: "." },
        "60":{ title: "Ziruza", author: "Ice", desc: "«Ziruza» — Ice әні. Авторы — Ice. Современный трек в жанре хип-хоп, который рассказывает о жизни, борьбе и стремлении к успеху..", pdf: "." },
        "61":{ title: "Жұмыр қылы", author: "Ұлытау", desc: "«Жұмыр қылы» — Ұлытау әні. Авторы — Ұлытау. Современный трек в жанре этно-рок, который сочетает традиционные казахские мотивы с современными ритмами..", pdf: "." },
        "62":{ title: "Беспечный ангел", author: "Motor-Roller", desc: "«Беспечный ангел» — Motor-Roller әні. Авторы — Motor-Roller. Современный трек в жанре рок-музыки, который рассказывает о беззаботной жизни и стремлении к свободе..", pdf: "." },
        "63":{ title: "Не оставляй", author: "Mad Men", desc: "«Не оставляй» — Mad Men әні. Авторы — Mad Men. Современный трек в жанре поп-музыки, который рассказывает о сложных отношениях и чувствах..", pdf: "." },
        //guitar notes with placeholder PDF links
        "64":{ title: "Япурай", author: "Үкілі Ыбырай", desc: "«Япурай» — қазақ даласында туған халық әні, көбіне махаббат пен сағынышты баяндайды, ауыздан ауызға жеткен дәстүрлі туынды..", pdf: "." },
        "65":{ title: "Сегіз аяқ", author: "Абай Құнанбайұлы", desc: "«Сегіз аяқ» — қазақ халық поэзиясындағы дәстүрлі өлең үлгісі. Ол 8 буынды қысқа өлеңдерден құралған, көбіне батырлық, махаббат немесе тұрмыстық тақырыптарды жеткізу үшін қолданылған. Әнге де айналған, халық арасында ауызша таралған..", pdf: "." },
        "66":{ title: "Адай", author: "Құрманғазы Сағырбайұлы", desc: "«Адай» — қазақтың әйгілі күйі, Құрманғазы Сағырбайұлы шығармасы. Бұл күй далалық, батырлық сипатқа ие, жиі жорық, салт-дәстүр мен ерлікті бейнелейді. Ән мен аспаптық орындауға да бейімделген...", pdf: "." },
        "67":{ title: "Гәкку", author: "Үкілі Ыбырай", desc: "«Гәкку» — Үкілі Ыбырай шығармасы. Бұл лирикалық ән махаббат пен нәзік сезімді бейнелейді, қазақ музыкасының классикалық мұрасына жатады..", pdf: "." },
        "68":{ title: "Арыс жағасында", author: "Шәмші Қалдаяқов", desc: "«Арыс жағасында» — Шәмші Қалдаяқов әні. Лирикалық шығарма туған жерге, сағыныш пен махаббат сезіміне арналған, қазаҡ эстрадасының алтын қорына енген...", pdf: "." },
        "69":{ title: "Дударай", author: "Үкілі Ыбырай", desc: "«Дударай» — Үкілі Ыбырай әні. Лирикалық шығарма махаббат пен адал сезімді суреттейді, қазақ классикалық ән өнерінің маңызды үлгілерінің бірі... ", pdf: "." },
        "70":{ title: "Ақпен бірге", author: "Үкілі Ыбырай", desc: "«Ақпен бірге» — Үкілі Ыбырай әні. Лирикалық шығарма махаббат пен адал сезімді суреттейді, қазақ классикалық ән өнерінің маңызды үлгілерінің бірі... ", pdf: "." },
        "71":{ title: "Менің Қазақстаным", author: "Шәмші Қалдаяқов", desc: "«Менің Қазақстаным» — Шәмші Қалдаяқов әні. Сөзін Жұмекен Нәжімеденов жазған. Патриоттық шығарма, кейін Қазақстан Республикасының мемлекеттік әнұранының негізіне айналды... ", pdf: "." },
        "72":{ title: "Назқоңыр", author: "Coldplay", desc: "«Назқоңыр» — Шәмші Қалдаяқов әні. Лирикалық шығарма нәзік сезім мен сағынышты бейнелейді, қазақ эстрадасының кең танымал туындыларының бірі..", pdf: "." },

    };

    const authContainer = document.getElementById("authContainer");
    const modalOverlay = document.getElementById("modalOverlay");
    const loginModal = document.getElementById("loginModal");
    const profileModal = document.getElementById("profileModal");
    const authForm = document.getElementById("authForm");
    const modalTitle = document.getElementById("modalTitle");
    const submitAuthBtn = document.getElementById("submitAuthBtn");
    const switchModeBtn = document.getElementById("switchModeBtn");
    const switchText = document.getElementById("switchText");
    const nameGroup = document.getElementById("nameGroup");
    const registerName = document.getElementById("registerName");
    const authEmail = document.getElementById("authEmail");
    const authPassword = document.getElementById("authPassword");

    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");
    const profilePhone = document.getElementById("profilePhone");
    const addPhoneBtn = document.getElementById("addPhoneBtn");
    const phoneFormWrap = document.getElementById("phoneFormWrap");
    const phoneInput = document.getElementById("phoneInput");
    const savePhoneBtn = document.getElementById("savePhoneBtn");
    const recentNotesList = document.getElementById("recentNotesList");
    const logoutFromProfileBtn = document.getElementById("logoutFromProfileBtn");

    const favoritesKey = "favNotes";
    let favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];
    let isRegisterMode = false;

    function getUsers() {
        return JSON.parse(localStorage.getItem("users")) || [];
    }

    function saveUsers(users) {
        localStorage.setItem("users", JSON.stringify(users));
    }

    function getCurrentUser() {
        return JSON.parse(localStorage.getItem("currentUser")) || null;
    }

    function saveCurrentUser(user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
    }

    function getRecentNotesKey(email) {
        return `recentNotes_${email}`;
    }

    function getRecentNotes() {
        const currentUser = getCurrentUser();
        if (!currentUser) return [];
        return JSON.parse(localStorage.getItem(getRecentNotesKey(currentUser.email))) || [];
    }

    function saveRecentNotes(notes) {
        const currentUser = getCurrentUser();
        if (!currentUser) return;
        localStorage.setItem(getRecentNotesKey(currentUser.email), JSON.stringify(notes));
    }

    function addRecentNote(note) {
        const currentUser = getCurrentUser();
        if (!currentUser) return;

        let notes = getRecentNotes();
        notes = notes.filter(item => !(item.id === note.id && item.page === note.page));
        notes.unshift(note);

        if (notes.length > 6) {
            notes = notes.slice(0, 6);
        }

        saveRecentNotes(notes);
    }

    function renderRecentNotes() {
        if (!recentNotesList) return;

        const notes = getRecentNotes();

        if (!notes.length) {
            recentNotesList.innerHTML = "<li>Әзірге қаралған ноталар жоқ</li>";
            return;
        }

        recentNotesList.innerHTML = notes.map(note => {
            return `<li><a href="${note.page}">${note.title}</a></li>`;
        }).join("");
    }

    function openOverlay() {
        if (modalOverlay) modalOverlay.classList.add("active");
    }

    function closeOverlay() {
        if (modalOverlay) modalOverlay.classList.remove("active");
    }

    function openLoginModal() {
        if (loginModal) loginModal.classList.add("active");
        openOverlay();
    }

    function closeLoginModal() {
        if (loginModal) loginModal.classList.remove("active");
        if (authForm) authForm.reset();
        closeOverlay();
    }

    function openProfileModal() {
        fillProfileModal();
        if (profileModal) profileModal.classList.add("active");
        openOverlay();
    }

    function closeProfileModal() {
        if (profileModal) profileModal.classList.remove("active");
        if (phoneFormWrap) phoneFormWrap.style.display = "none";
        if (phoneInput) phoneInput.value = "";
        closeOverlay();
    }

    function closeNoteModal() {
        const noteModal = document.getElementById("noteModal");
        if (noteModal) noteModal.classList.remove("active");
        closeOverlay();
    }

    function closeAllModals() {
        closeLoginModal();
        closeProfileModal();
        closeNoteModal();
    }

    function setLoginMode() {
        isRegisterMode = false;
        if (modalTitle) modalTitle.textContent = "Кіру";
        if (submitAuthBtn) submitAuthBtn.textContent = "Кіру";
        if (switchText) switchText.textContent = "Аккаунтыңыз жоқ па?";
        if (switchModeBtn) switchModeBtn.textContent = "Тіркелу";
        if (nameGroup) nameGroup.style.display = "none";
        if (registerName) registerName.required = false;
    }

    function setRegisterMode() {
        isRegisterMode = true;
        if (modalTitle) modalTitle.textContent = "Тіркелу";
        if (submitAuthBtn) submitAuthBtn.textContent = "Тіркелу";
        if (switchText) switchText.textContent = "Аккаунтыңыз бар ма?";
        if (switchModeBtn) switchModeBtn.textContent = "Кіру";
        if (nameGroup) nameGroup.style.display = "block";
        if (registerName) registerName.required = true;
    }

    function renderAuthUI() {
        if (!authContainer) return;

        const currentUser = getCurrentUser();

        if (currentUser) {
            authContainer.innerHTML = `
                <button class="profile-trigger" id="profileTrigger" type="button">
                    <div class="profile-avatar">
                        ${currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <span class="profile-trigger-name">${currentUser.name || "User"}</span>
                </button>
            `;

            const profileTrigger = document.getElementById("profileTrigger");
            if (profileTrigger) {
                profileTrigger.addEventListener("click", openProfileModal);
            }
        } else {
            authContainer.innerHTML = `
                <a href="#" class="btn-login" id="openLoginBtn">Кіру</a>
            `;

            const openLoginBtn = document.getElementById("openLoginBtn");
            if (openLoginBtn) {
                openLoginBtn.addEventListener("click", (e) => {
                    e.preventDefault();
                    setLoginMode();
                    openLoginModal();
                });
            }
        }
    }

    function fillProfileModal() {
        const currentUser = getCurrentUser();
        if (!currentUser) return;

        if (profileName) profileName.textContent = currentUser.name || "-";
        if (profileEmail) profileEmail.textContent = currentUser.email || "-";

        if (currentUser.phone && currentUser.phone.trim() !== "") {
            if (profilePhone) profilePhone.textContent = currentUser.phone;
            if (addPhoneBtn) addPhoneBtn.textContent = "Өзгерту";
        } else {
            if (profilePhone) profilePhone.textContent = "Қосылмаған";
            if (addPhoneBtn) addPhoneBtn.textContent = "Нөмір қосу";
        }

        renderRecentNotes();
    }

    function updateCurrentUserInUsers(currentUser) {
        let users = getUsers();
        users = users.map(user => {
            if (user.email === currentUser.email) {
                return { ...user, ...currentUser };
            }
            return user;
        });
        saveUsers(users);
        saveCurrentUser(currentUser);
    }

    function savePhoneNumber() {
        const currentUser = getCurrentUser();
        if (!currentUser) return;

        const phone = phoneInput ? phoneInput.value.trim() : "";

        if (!phone) {
            alert("Нөмірді енгізіңіз");
            return;
        }

        currentUser.phone = phone;
        updateCurrentUserInUsers(currentUser);

        if (profilePhone) profilePhone.textContent = phone;
        if (addPhoneBtn) addPhoneBtn.textContent = "Өзгерту";
        if (phoneFormWrap) phoneFormWrap.style.display = "none";
        if (phoneInput) phoneInput.value = "";
    }

    function logoutUser() {
        localStorage.removeItem("currentUser");
        closeProfileModal();
        renderAuthUI();
    }

    function updateFavoritesUI() {
        const favContainer = document.getElementById("favoritesContainer");
        const emptyState = document.getElementById("emptyState");
        const navHeart = document.querySelector(".btn-fav-square i");

        if (navHeart) {
            navHeart.style.color = favorites.length > 0 ? "#f2a341" : "white";
        }

        if (favContainer) {
            favContainer.innerHTML = "";

            if (favorites.length === 0) {
                if (emptyState) emptyState.style.display = "block";
                favContainer.style.display = "none";
            } else {
                if (emptyState) emptyState.style.display = "none";
                favContainer.style.display = "grid";

                favorites.forEach(id => {
                    const data = noteData[id];
                    if (!data) return;

                    favContainer.insertAdjacentHTML("beforeend", `
                        <div class="note-card" data-id="${id}">
                            <div class="note-info">
                                <h3>${data.title}</h3>
                                <p>${data.author}</p>
                            </div>
                            <div class="note-actions">
                                <button class="btn-view">Қарау</button>
                                <button class="fav-btn"><i class="fa-solid fa-heart active-heart"></i></button>
                            </div>
                        </div>
                    `);
                });
            }
        }

        document.querySelectorAll(".note-card").forEach(card => {
            const id = card.getAttribute("data-id");
            const icon = card.querySelector(".fav-btn i");

            if (!icon) return;

            if (favorites.includes(id)) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid", "active-heart");
            } else {
                icon.classList.remove("fa-solid", "active-heart");
                icon.classList.add("fa-regular");
            }
        });
    }
function openNoteModalById(id) {
    const data = noteData[id];
    const noteModal = document.getElementById("noteModal");
    const titleEl = document.getElementById("modalNoteTitle");
    const authorEl = document.getElementById("modalNoteAuthor");
    const descEl = document.getElementById("modalNoteDescription");

    console.log("Клик по note id:", id);
    console.log("data:", data);
    console.log("noteModal:", noteModal);
    console.log("titleEl:", titleEl);
    console.log("authorEl:", authorEl);
    console.log("descEl:", descEl);

    if (!data || !noteModal || !titleEl || !authorEl || !descEl) {
        alert("Модалка не найдена или noteData не совпадает");
        return;
    }

    titleEl.innerText = data.title;
    authorEl.innerText = data.author;
    descEl.innerText = data.desc;

    noteModal.classList.add("active");
    openOverlay();

    addRecentNote({
        id,
        title: data.title,
        page: window.location.pathname.split("/").pop() || "index.html"
    });
}

    if (switchModeBtn) {
        switchModeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (isRegisterMode) {
                setLoginMode();
            } else {
                setRegisterMode();
            }
        });
    }

    if (authForm) {
        authForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = authEmail ? authEmail.value.trim().toLowerCase() : "";
            const password = authPassword ? authPassword.value.trim() : "";
            const name = registerName ? registerName.value.trim() : "";

            if (!email || !password) {
                alert("Барлық міндетті өрістерді толтырыңыз");
                return;
            }

            let users = getUsers();

            if (isRegisterMode) {
                if (!name) {
                    alert("Атыңызды енгізіңіз");
                    return;
                }

                const userExists = users.find(user => user.email === email);
                if (userExists) {
                    alert("Бұл email арқылы аккаунт тіркелген");
                    return;
                }

                const newUser = {
                    name,
                    email,
                    password,
                    phone: ""
                };

                users.push(newUser);
                saveUsers(users);
                saveCurrentUser({
                    name: newUser.name,
                    email: newUser.email,
                    phone: ""
                });

                closeLoginModal();
                renderAuthUI();
                alert("Тіркелу сәтті аяқталды!");
            } else {
                const foundUser = users.find(user => user.email === email && user.password === password);

                if (!foundUser) {
                    alert("Email немесе құпия сөз қате");
                    return;
                }

                saveCurrentUser({
                    name: foundUser.name,
                    email: foundUser.email,
                    phone: foundUser.phone || ""
                });

                closeLoginModal();
                renderAuthUI();
                alert("Кіру сәтті орындалды!");
            }
        });
    }

    if (addPhoneBtn) {
        addPhoneBtn.addEventListener("click", () => {
            if (!phoneFormWrap) return;
            phoneFormWrap.style.display =
                phoneFormWrap.style.display === "block" ? "none" : "block";
        });
    }

    if (savePhoneBtn) {
        savePhoneBtn.addEventListener("click", savePhoneNumber);
    }

    if (logoutFromProfileBtn) {
        logoutFromProfileBtn.addEventListener("click", logoutUser);
    }

    document.addEventListener("click", (e) => {
        const favBtn = e.target.closest(".fav-btn");
        const viewBtn = e.target.closest(".btn-view");
        const closeLoginBtn = e.target.closest("#closeModal");
        const closeProfileBtn = e.target.closest("#closeProfileModal");
        const closeNoteBtn = e.target.closest("#closeNoteModalX");
        const downloadBtn = e.target.closest(".btn-download-note");

        if (favBtn) {
            const card = favBtn.closest(".note-card");
            if (!card) return;

            const id = card.getAttribute("data-id");
            const index = favorites.indexOf(id);

            if (index > -1) {
                favorites.splice(index, 1);
            } else {
                favorites.push(id);
            }

            localStorage.setItem(favoritesKey, JSON.stringify(favorites));
            updateFavoritesUI();
            return;
        }

        if (viewBtn) {
            e.preventDefault();
            const card = viewBtn.closest(".note-card");
            if (!card) return;

            const id = card.getAttribute("data-id");
            openNoteModalById(id);
            return;
        }

        if (downloadBtn) {
            const titleEl = document.getElementById("modalNoteTitle");
            const title = titleEl ? titleEl.innerText : "";
            const currentNote = Object.values(noteData).find(note => note.title === title);

            if (currentNote && currentNote.pdf && currentNote.pdf !== ".") {
                window.open(currentNote.pdf, "_blank");
            } else {
                alert("Кешіріңіз, бұл файл әлі жүктелмеген.");
            }
            return;
        }

        if (closeLoginBtn) {
            closeLoginModal();
            return;
        }

        if (closeProfileBtn) {
            closeProfileModal();
            return;
        }

        if (closeNoteBtn) {
            closeNoteModal();
            return;
        }

        if (e.target.id === "modalOverlay") {
            closeAllModals();
        }
    });

    const searchInput = document.getElementById("instrumentSearch");
    const instrumentsSection = document.getElementById("Toolbox");
    const instrumentCards = document.querySelectorAll(".instrument-card");

    if (searchInput && instrumentsSection && instrumentCards.length) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();

                const query = searchInput.value.toLowerCase().trim();

                instrumentsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                instrumentCards.forEach(card => {
                    const title = card.querySelector("h3")?.innerText.toLowerCase() || "";
                    const desc = card.querySelector("p")?.innerText.toLowerCase() || "";

                    if (!query || title.includes(query) || desc.includes(query)) {
                        card.style.display = "flex";
                    } else {
                        card.style.display = "none";
                    }
                });
            }
        });
    }

    const catalogSearchInput = document.getElementById("catalogSearchInput");
    if (catalogSearchInput) {
        catalogSearchInput.addEventListener("input", () => {
            const query = catalogSearchInput.value.toLowerCase().trim();

            document.querySelectorAll(".note-card").forEach(card => {
                const title = card.querySelector("h3")?.innerText.toLowerCase() || "";
                const author = card.querySelector("p")?.innerText.toLowerCase() || "";

                if (!query || title.includes(query) || author.includes(query)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }

    setLoginMode();
    renderAuthUI();
    updateFavoritesUI();
});