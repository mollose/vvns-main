document.addEventListener('DOMContentLoaded', () => {
    const mainTitle = document.getElementById('main-title');
    const twinkleButton = document.getElementById('twinkle-button');
    const languageField = document.getElementById('language-field');
    const header = document.querySelector('.main-header');
    const fadeOverlay = document.getElementById('fade-overlay');

    const footerP1 = document.getElementById('footer-p1');
    const footerP2 = document.getElementById('footer-p2');
    const footerP3 = document.getElementById('footer-p3');
    const footerP4 = document.getElementById('footer-p4');
    const subfooterP1 = document.getElementById('subfooter-p1');
    const subfooterP2 = document.getElementById('subfooter-p2');
    const subfooterP3 = document.getElementById('subfooter-p3');
    const subfooterP4 = document.getElementById('subfooter-p4');
    const subfooterP5 = document.getElementById('subfooter-p5');
    
    const translations = {
      ko: { title: "거기 반짝이니, 우리가 가요.", button: "이 빛으로 반짝이기" },
      TC: { title: "那兒微閃？我們前來。", button: "用這光微閃" },
      ja: { title: "そこで瞬いてる？行くよ。", button: "この光で瞬く" },
      en: { title: "Twinkling there? We’re on our way.", button: "To twinkle with this light" },
      SC: { title: "那儿微闪？我们过去。", button: "用这光微闪" },
      id: { title: "Berkilau di sana? Kami datang.", button: "Berkilau dengan cahaya ini" },
      ms: { title: "Berkelip di sana? Kami tiba.", button: "Berkelip dengan cahaya ini" },
      de: { title: "Glimmerst du dort? Wir kommen.", button: "Mit diesem Licht glimmern" },
      "fr-CA": { title: "Scintilles-tu là-bas? Nous voilà.", button: "Scintiller avec cette lumière" },
      "pt-BR": { title: "Brilhas lá? Estamos indo.", button: "Brilhar com esta luz" },
      "es-MX": { title: "¿Centelleas allá? Vamos.", button: "Centellear con esta luz" },
      ru: { title: "Мерцаешь там? Мы идём.", button: "Мерцать этим светом" },
      th: { title: "ระยิบที่นั่น? เราจะไป.", button: "ระยิบด้วยแสงนี้" },
      tl: { title: "Kumikislap doon? Papunta na kami.", button: "Kumislap sa liwanag na ito" },
      es: { title: "¿Centelleas allá? Vamos.", button: "Centellear con esta luz" },
      "ca-ES": { title: "¿Centelleus allà? Anem.", button: "Centellejar amb aquesta llum" },
      uk: { title: "Мерехтиш там? Ми йдемо.", button: "Мерехтіти цим світлом" },
      fr: { title: "Scintilles-tu là-bas? Nous voilà.", button: "Scintiller avec cette lumière" },
      pl: { title: "Migoczesz tam? Idziemy.", button: "Migotać tym światłem" },
      nl: { title: "Twinkel je daar? Wij komen.", button: "Twinkelen met dit licht" },
      it: { title: "Scintilli laggiù? Stiamo arrivando.", button: "Scintillare con questa luce" },
      vi: { title: "Lấp lánh ở đó? Chúng tôi đến.", button: "Lấp lánh với ánh sáng này" },
      "es-CL": { title: "¿Brillás ahí? Vamos.", button: "Brillar con esta luz" },
      "cs-CZ": { title: "Třpytíš tam? Jdeme.", button: "Třpytit se tímto světlem" },
      hu: { title: "Csillogsz ott? Megyünk.", button: "Csillogni ezzel a fénnyel" },
      hi: { title: "वहाँ टिमटिमाते हो? हम आ रहे हैं।", button: "इस प्रकाश के साथ टिमटिमाना" },
      sq: { title: "Vezullon atje? Po vijmë.", button: "Të vezullosh me këtë dritë" },
      "es-AR": { title: "¿Brillás ahí? Vamos.", button: "Brillar con esta luz" },
      "es-419": { title: "¿Brillás ahí? Vamos.", button: "Brillar con esta luz" },
      da: { title: "Glimrer du derude? Vi er på vej.", button: "Glimre med dette lys" },
      "pt-PT": { title: "Brilhas aí? Já vamos.", button: "Brilhar com esta luz" },
      ar: { title: "تومض هناك؟ نأتي.", button: "التومض بهذا الضوء" },
      fa: { title: "اونجا می‌درخشی؟ می‌آیم.", button: "درخشیدن با این نور" },
      ur: { title: "وہاں جھلملاتے ہو؟ ہم آ रहे ہیں۔", button: "اس روشنی کے ساتھ جھلملانا" },
      sv: { title: "Glittrar du där? Vi är på väg.", button: "Glittra med detta ljus" },
      mn: { title: "Тэнд гялалзаж байна уу? Бид явна.", button: "Энэ гэрлээр гялалзах" },
      he: { title: "מנצנץ שם? אנחנו באים.", button: "לנצנץ עם האור הזה" },
      zu: { title: "Uyacwebezela lapho? Siyeza.", button: "Ukucwebezela ngalokhu kukhanya" },
      mi: { title: "E kanapa ana koe i reira? E haere ana mātou.", button: "Ki te kanapa ki tēnei māramatanga" }
    };
    
    const footerTranslations = {
        ko: { p1: "거기 반짝이니 우리가 가요。", p2: "2021년 11월 MEJE works의 창립 당시의 사명과 비전은 '그 누구도 외로워선 안 된다.'였어요。", p3: "2025년 5월 15일 VVS 6주년。2시 14분 VANNER의 시간。<br><br>그 마음으로 만들어진 VANNEE WORLD니까。<br>배니월드의 사명은 '배너의 팬은 외로워선 안된다.'가 되는거에요。<br>그래서 우리가 항해해요。", p4: "당신이 거기 있으니까<br>우리가 거기로 항해해요。" },
        TC: { p1: "那兒微閃？我們前來。", p2: "2021年11月MEJE works創立時的使命和願景是‘沒有人應該感到孤單。’", p3: "2025年5月15日 VVS 6周年。2時14分 VANNER的時間。<br><br>那顆心創作了VANNEE WORLD。<br>班尼世界的使命是‘班尼的粉絲不應該感到孤單。’<br>所以我們航行。", p4: "你在那裏所以<br>我們航向那裡。" },
        ja: { p1: "そこで瞬いてる？行くよ。", p2: "2021年11月にMEJE worksが設立された際の使命とビジョンは‘誰もが孤独であってはならない’だったよ。", p3: "2025年5月15日 VVS 6周年。14時2分 VANNERの時間。<br><br>その心で作られたVANNEE WORLDだから。<br>バニー世界の使命は‘バニーのファンは孤独であってはならない’になるんだ。<br>だから僕たちは航海するよ。", p4: "あなたがそこにいるから<br>僕たちはそこへ航海するよ。" },
        en: { p1: "Twinkling there? We’re on our way.", p2: "At the founding of MEJE Works in November 2021, the mission and vision were ‘No one should be lonely.’", p3: "May 15, 2025, VVS 6th Anniversary。2:14 PM VANNER Time。<br><br>That’s why VANNEE WORLD was created with that heart。<br>The mission of Baniverse is ‘Fans of Banner should not be lonely.’<br>So we set sail。", p4: "Because you are there<br>We sail toward you." },
        SC: { p1: "那儿微闪？我们过去。", p2: "2021年11月MEJE works创立时的使命和愿景是‘没有人应该感到孤独。’", p3: "2025年5月15日 VVS 6周年。14时2分 VANNER时间。<br><br>那颗心创造了VANNEE WORLD。<br>班尼世界的使命是‘班尼的粉丝不应该感到孤独。’<br>所以我们航行。", p4: "你在那儿所以<br>我们航向那里。" },
        id: { p1: "Berkilau di sana? Kami datang。", p2: "Pada pendirian MEJE Works pada November 2021, misi dan visi adalah ‘Tidak ada yang boleh kesepian.’", p3: "15 Mei 2025, Anniversary ke-6 VVS。Jam 14:02 Waktu VANNER。<br><br>Itulah mengapa VANNEE WORLD diciptakan dengan hati itu。<br>Misi Baniverse adalah ‘Penggemar Banner tidak boleh kesepian.’<br>Jadi kami berlayar。", p4: "Karena kamu ada di sana<br>Kami berlayar ke sana。" },
        ms: { p1: "Berkelip di sana? Kami tiba。", p2: "Pada penubuhan MEJE Works pada November 2021, misi dan visi ialah ‘Tiada sesiapa harus berasa sunyi.’", p3: "15 Mei 2025, Ulang Tahun ke-6 VVS。Masa 2:14 Petang Waktu VANNER。<br><br>Itulah sebabnya VANNEE WORLD dicipta dengan hati itu。<br>Misi Baniverse ialah ‘Peminat Banner tidak harus berasa sunyi.’<br>Jadi kami berlayar。", p4: "Kerana kamu ada di sana<br>Kami berlayar ke sana。" },
        de: { p1: "Glimmerst du dort? Wir kommen。", p2: "Bei der Gründung von MEJE Works im November 2021 lauteten die Mission und Vision: ‘Niemand sollte einsam sein.’", p3: "15. Mai 2025, VVS 6. Jahrestag。14:02 VANNER-Zeit。<br><br>Deshalb wurde VANNEE WORLD mit diesem Herzen geschaffen。<br>Die Mission von Baniverse ist: ‘Fans von Banner sollten nicht einsam sein.’<br>Darum segeln wir。", p4: "Weil du dort bist<br>Wir segeln dorthin。" },
        "fr-CA": { p1: "Scintilles-tu là-bas? Nous voilà。", p2: "Au moment de la fondation de MEJE Works en novembre 2021, la mission et la vision étaient ‘Personne ne devrait être seul.’", p3: "15 mai 2025, 6e anniversaire de VVS。14 h 02, heure de VANNER。<br><br>C’est pourquoi VANNEE WORLD a été créé avec ce cœur。<br>La mission de Baniverse est ‘Les fans de Banner ne devraient pas être seuls.’<br>C’est pourquoi nous naviguons。", p4: "Parce que tu es là<br>Nous naviguons vers là。" },
        "pt-BR": { p1: "Brilhas lá? Estamos indo。", p2: "Na fundação da MEJE Works em novembro de 2021, a missão e a visão eram ‘Ninguém deve se sentir sozinho.’", p3: "15 de maio de 2025, 6º Aniversário do VVS。14h02, horário de VANNER。<br><br>É por isso que VANNEE WORLD foi criado com esse coração。<br>A missão do Baniverse é ‘Os fãs do Banner não devem se sentir sozinhos.’<br>Por isso, estamos navegando。", p4: "Porque você está lá<br>Nós navegamos para lá。" },
        "es-MX": { p1: "¿Centelleas allá? Vamos。", p2: "En la fundación de MEJE Works en noviembre de 2021, la misión y visión eran ‘Nadie debe sentirse solo.’", p3: "15 de mayo de 2025, 6º Aniversario de VVS。2:14 p.m. hora de VANNER。<br><br>Por eso VANNEE WORLD fue creado con ese corazón。<br>La misión de Baniverse es ‘Los fans de Banner no deben sentirse solos.’<br>Por eso navegamos。", p4: "Porque estás ahí<br>Navegamos hacia allá。" },
        ru: { p1: "Мерцаешь там? Мы идём。", p2: "В ноябре 2021 года, при основании MEJE Works, миссия и видение были: ‘Никто не должен быть одиноким.’", p3: "15 мая 2025 года, 6-я годовщина VVS。14:02 по времени VANNER。<br><br>Поэтому VANNEE WORLD был создан с этим сердцем。<br>Миссия Баниверса — ‘Фанаты Баннера не должны быть одинокими.’<br>Поэтому мы отправляемся в плавание。", p4: "Потому что ты там<br>Мы плывём туда。" },
        th: { p1: "ระยิบที่นั่น? เราจะไป。", p2: "เมื่อ MEJE Works ก่อตั้งในเดือนพฤศจิกายน 2564 ภารกิจและวิสัยทัศน์คือ ‘ไม่มีใครควรรู้สึกเหงา’", p3: "15 พฤษภาคม 2568 VVS ครบรอบ 6 ปี。14:02 ตามเวลา VANNER。<br><br>นั่นคือเหตุผลที่ VANNEE WORLD ถูกสร้างขึ้นด้วยหัวใจนั้น。<br>ภารกิจของแบนนิเวิร์ลคือ ‘แฟนของแบนเนอร์ไม่ควรรู้สึกเหงา’<br>ดังนั้นเราจึงเดินทางไป。", p4: "เพราะคุณอยู่ที่นั่น<br>เราล่องเรือไปที่นั่น。" },
        tl: { p1: "Kumikislap doon? Papunta na kami。", p2: "Sa pagkakatatag ng MEJE Works noong Nobyembre 2021, ang misyon at bisyon ay ‘Walang dapat mapag-isa.’", p3: "Mayo 15, 2025, Ika-6 na Anibersaryo ng VVS。2:14 ng hapon, Oras ng VANNER。<br><br>Dahil dito, ginawa ang VANNEE WORLD na may pusong ito。<br>Ang misyon ng Baniverse ay ‘Ang mga tagahanga ng Banner ay hindi dapat mapag-isa.’<br>Kaya’t naglalayag kami。", p4: "Dahil andyan ka<br>Naglalayag kami papunta doon。" },
        es: { p1: "¿Centelleas allá? Vamos。", p2: "En la fundación de MEJE Works en noviembre de 2021, la misión y visión eran ‘Nadie debe sentirse solo.’", p3: "15 de mayo de 2025, 6º Aniversario de VVS。14:02 hora de VANNER。<br><br>Por eso VANNEE WORLD fue creado con ese corazón。<br>La misión de Baniverse es ‘Los fans de Banner no deben sentirse solos.’<br>Por eso navegamos。", p4: "Porque estás ahí<br>Navegamos hacia allá。" },
        "ca-ES": { p1: "¿Centelleus allà? Anem。", p2: "En la fundació de MEJE Works el novembre de 2021, la missió i visió eren ‘Ningú no ha de sentir-se sol.’", p3: "15 de maig de 2025, 6è aniversari de VVS。14:02 hora de VANNER。<br><br>Per això VANNEE WORLD va ser creat amb aquest cor。<br>La missió de Baniverse és ‘Els fans de Banner no han de sentir-se sols.’<br>Per això naveghem。", p4: "Perquè hi ets<br>Naveguem cap allà。" },
        uk: { p1: "Мерехтиш там? Ми йдемо。", p2: "У листопаді 2021 року, під час заснування MEJE Works, місія і візія були: ‘Ніхто не повинен бути самотнім.’", p3: "15 травня 2025 року, 6-а річниця VVS。14:02 за часом VANNER。<br><br>Саме тому VANNEE WORLD був створений із цим серцем。<br>Місія Баніверсу — ‘Фани Баннера не повинні бути самотніми.’<br>Тому ми відправляємося в плавання。", p4: "Бо ти там<br>Ми пливемо туди。" },
        fr: { p1: "Scintilles-tu là-bas? Nous voilà。", p2: "Au moment de la fondation de MEJE Works en novembre 2021, la mission et la vision étaient ‘Personne ne devrait être seul.’", p3: "15 mai 2025, 6e anniversaire de VVS。14 h 02, heure de VANNER。<br><br>C’est pourquoi VANNEE WORLD a été créé avec ce cœur。<br>La mission de Baniverse est ‘Les fans de Banner ne devraient pas être seuls.’<br>C’est pourquoi nous naviguons。", p4: "Parce que tu es là<br>Nous naviguons vers là。" },
        pl: { p1: "Migoczesz tam? Idziemy。", p2: "W listopadzie 2021 roku, podczas założenia MEJE Works, misją i wizją było ‘Nikt nie powinien czuć się samotny.’", p3: "15 maja 2025, 6. rocznica VVS。14:02 czasu VANNER。<br><br>Dlatego VANNEE WORLD został stworzony z tym sercem。<br>Misją Baniverse jest ‘Fani Bannera nie powinni czuć się samotni.’<br>Dlatego płyniemy。", p4: "Bowiem jesteś tam<br>Płyniemy tam。" },
        nl: { p1: "Twinkel je daar? Wij komen。", p2: "Bij de oprichting van MEJE Works in november 2021 waren de missie en visie ‘Niemand mag eenzaam zijn.’", p3: "15 mei 2025, 6e verjaardag van VVS。14:02 VANNER-tijd。<br><br>Daarom is VANNEE WORLD met dat hart gecreëerd。<br>De missie van Baniverse is ‘Fans van Banner mogen niet eenzaam zijn.’<br>Dus varen we。", p4: "Omdat jij daar bent<br>Wij varen ernaartoe。" },
        it: { p1: "Scintilli laggiù? Stiamo arrivando。", p2: "Alla fondazione di MEJE Works nel novembre 2021, la missione e la visione erano ‘Nessuno dovrebbe sentirsi solo.’", p3: "15 maggio 2025, 6° anniversario di VVS。14:02 ora di VANNER。<br><br>Per questo VANNEE WORLD è stato creato con quel cuore。<br>La missione di Baniverse è ‘I fan di Banner non dovrebbero sentirsi soli.’<br>Per questo salpiamo。", p4: "Perché sei là<br>Navighiamo verso lì。" },
        vi: { p1: "Lấp lánh ở đó? Chúng tôi đến。", p2: "Vào thời điểm MEJE Works được thành lập vào tháng 11 năm 2021, sứ mệnh và tầm nhìn là ‘Không ai nên cảm thấy cô đơn.’", p3: "15 tháng 5 năm 2025, Kỷ niệm 6 năm của VVS。14:02 giờ VANNER。<br><br>Đó là lý do VANNEE WORLD được tạo ra với trái tim ấy。<br>Sứ mệnh của Baniverse là ‘Người hâm mộ của Banner không nên cảm thấy cô đơn.’<br>Vì vậy chúng tôi ra khơi。", p4: "Vì bạn ở đó<br>Chúng tôi ra khơi về phía đó。" },
        "es-CL": { p1: "¿Brillás ahí? Vamos。", p2: "En la fundación de MEJE Works en noviembre de 2021, la misión y visión eran ‘Nadie debe sentirse solo.’", p3: "15 de mayo de 2025, 6º Aniversario de VVS。14:02 hora de VANNER。<br><br>Por eso VANNEE WORLD fue creado con ese corazón。<br>La misión de Baniverse es ‘Los fans de Banner no deben sentirse solos.’<br>Por eso navegamos。", p4: "Porque estás ahí<br>Navegamos hacia allá。" },
        "cs-CZ": { p1: "Třpytíš tam? Jdeme。", p2: "Při založení MEJE Works v listopadu 2021 byla mise a vize ‘Nikdo by neměl být osamělý.’", p3: "15. května 2025, 6. výročí VVS。14:02 VANNER čas。<br><br>Proto byl VANNEE WORLD vytvořen s tímto srdcem。<br>Mise Baniverse je ‘Fanoušci Bannera by neměli být osamělí.’<br>Proto se plavíme。", p4: "Protože tam jsi<br>Plavíme se tam。" },
        hu: { p1: "Csillogsz ott? Megyünk。", p2: "A MEJE Works 2021 novemberi alapításakor a misszió és vízió az volt, hogy ‘Senki sem lehet egyedül.’", p3: "2025. május 15., VVS 6. évfordulója。14:02 VANNER-idő。<br><br>Ezért készült a VANNEE WORLD ezzel a szívvel。<br>A Baniverse missziója az, hogy ‘A Banner rajongói nem lehetnek egyedül.’<br>Ezért hajózunk。", p4: "Mert te ott vagy<br>Hajózunk oda。" },
        hi: { p1: "वहाँ टिमटिमाते हो? हम आ रहे हैं।", p2: "MEJE Works की 2021 नवंबर में स्थापना के समय इसका मिशन और विज़न था ‘कोई भी अकेला नहीं होना चाहिए।’", p3: "15 मई 2025, VVS की 6वीं वर्षगांठ।14:02 VANNER समय。<br><br>इसलिए VANNEE WORLD को इसी दिल से बनाया गया।<br>बैनिवर्स का मिशन है ‘बैनर के प्रशंसकों को अकेला नहीं होना चाहिए।’<br>इसलिए हम नौकायन कर रहे हैं।", p4: "क्योंकि तुम वहाँ हो<br>हम तुम्हारे पास नौकायन करते हैं।" },
        sq: { p1: "Vezullon atje? Po vijmë。", p2: "Në themelimin e MEJE Works në nëntor 2021, misioni dhe vizioni ishin ‘Askush nuk duhet të ndihet i vetmuar.’", p3: "15 maj 2025, 6-vjetori i VVS。Ora 14:02 Koha e VANNER。<br><br>Për këtë VANNEE WORLD u krijua me këtë zemër。<br>Misioni i Baniverse është ‘Fansat e Banner nuk duhet të ndihen të vetmuar.’<br>Prandaj ne lundrojmë。", p4: "Ndaj ti je atje<br>Lundrojmë drejt aty。" },
        "es-AR": { p1: "¿Brillás ahí? Vamos。", p2: "En la fundación de MEJE Works en noviembre de 2021, la misión y visión eran ‘Nadie debe sentirse solo.’", p3: "15 de mayo de 2025, 6º Aniversario de VVS。14:02 hora de VANNER。<br><br>Por eso VANNEE WORLD fue creado con ese corazón。<br>La misión de Baniverse es ‘Los fans de Banner no deben sentirse solos.’<br>Por eso navegamos。", p4: "Porque estás ahí<br>Navegamos hacia allá。" },
        "es-419": { p1: "¿Brillás ahí? Vamos。", p2: "En la fundación de MEJE Works en noviembre de 2021, la misión y visión eran ‘Nadie debe sentirse solo.’", p3: "15 de mayo de 2025, 6º Aniversario de VVS。14:02 hora de VANNER。<br><br>Por eso VANNEE WORLD fue creado con ese corazón。<br>La misión de Baniverse es ‘Los fans de Banner no deben sentirse solos.’<br>Por eso navegamos。", p4: "Porque estás ahí<br>Navegamos hacia allá。" },
        da: { p1: "Glimrer du derude? Vi er på vej。", p2: "Ved grundlæggelsen af MEJE Works i november 2021 var missionen og visionen ‘Ingen må være ensomme.’", p3: "15. maj 2025, VVS' 6-års jubilæum。14:02 VANNER-tid。<br><br>Derfor blev VANNEE WORLD skabt med det hjerte。<br>Baniverses mission er ‘Banner-fans må ikke være ensomme.’<br>Så vi sejler。", p4: "Fordi du er der<br>Vi sejler derhen。" },
        "pt-PT": { p1: "Brilhas aí? Já vamos。", p2: "Na fundação da MEJE Works em novembro de 2021, a missão e a visão eram ‘Ninguém deve sentir-se sozinho.’", p3: "15 de maio de 2025, 6º Aniversário do VVS。14:02, hora de VANNER。<br><br>Por isso, VANNEE WORLD foi criado com esse coração。<br>A missão do Baniverse é ‘Os fãs do Banner não devem sentir-se sozinhos.’<br>Por isso, navegamos。", p4: "Porque estás aí<br>Navegamos para lá。" },
        ar: { p1: "تومض هناك؟ نأتي。", p2: "عند تأسيس MEJE Works في نوفمبر 2021، كانت المهمة والرؤية ‘لا يجب أن يشعر أحد بالوحدة.’", p3: "15 مايو 2025، الذكرى السنوية الـ6 لـ VVS。2:14 مساءً بتوقيت VANNER。<br><br>لذلك تم إنشاء VANNEE WORLD بهذا القلب。<br>مهمة البانيفرس هي ‘يجب ألا يشعر معجبو بانر بالوحدة.’<br>لذلك نغادر。", p4: "لأنك هناك<br>نبحر إليك。" },
        fa: { p1: "اونجا می‌درخشی؟ می‌آیم。", p2: "در نوامبر ۲۰۲۱، در زمان تأسیس MEJE Works، مأموریت و چشم‌انداز این بود: «هیچ‌کس نباید تنها باشد.»", p3: "۱۵ مه ۲۰۲۵، ششمین سالگرد VVS. ساعت ۱۴:۰۲ به وقت VANNER.<br><br>به همین دلیل VANNEE WORLD با این قلب ساخته شد.<br>مأموریت دنیای بنی این است: «طرفداران بنر نباید تنها باشند.»<br>بنابراین ما به راه افتادیم.", p4: "چون تو آنجا هستی<br>ما به سوی تو بادبان می‌کشیم." },
        ur: { p1: "وہاں جھلملاتے ہو؟ ہم آ रहे ہیں۔", p2: "نومبر 2021 میں MEJE Works کی بنیاد کے وقت، مشن اور وژن یہ تھا کہ 'کوئی بھی تنہا نہیں رہنا چاہیے۔'", p3: "15 مئی 2025، VVS کی چھٹی سالگرہ۔ 14:02 VANNER وقت۔<br><br>اسی لیے VANNEE WORLD اس دل سے बनाया गया تھا۔<br>بانیورس کا مشن ہے 'بینر کے پرستار تنہا نہیں رہنے چاہئیں۔'<br>اس لیے ہم سفر پر نکلتے ہیں۔", p4: "کیونکہ تم وہاں ہو<br>ہم تمہاری طرف سفر کرتے ہیں۔" },
        sv: { p1: "Glittrar du där? Vi är på väg。", p2: "Vid grundandet av MEJE Works i november 2021 var uppdraget och visionen 'Ingen ska behöva vara ensam.'", p3: "15 maj 2025, VVS 6-årsjubileum. 14:02 VANNER-tid.<br><br>Därför skapades VANNEE WORLD med det hjärtat.<br>Baniverses uppdrag är 'Banners fans ska inte vara ensamma.'<br>Så vi sätter segel.", p4: "Eftersom du är där<br>seglar vi mot dig." },
        mn: { p1: "Тэнд гялалзаж байна уу? Бид явна。", p2: "2021 оны 11-р сард MEJE Works-ийг үүсгэн байгуулах үед эрхэм зорилго, алсын хараа нь 'Хэн ч ганцаардах ёсгүй' байв.", p3: "2025 оны 5-р сарын 15, VVS-ийн 6 жилийн ой. 14:02 VANNER-ийн цаг.<br><br>Тиймээс VANNEE WORLD тэр зүрх сэтгэлээр бүтээгдсэн.<br>Баниверсийн эрхэм зорилго бол 'Баннерын шүтэн бишрэгчид ганцаардах ёсгүй.'<br>Тиймээс бид хөвөж байна.", p4: "Чи тэнд байгаа болохоор<br>бид тань руу хөвж байна." },
        he: { p1: "מנצנץ שם? אנחנו באים。", p2: "בעת הקמת MEJE Works בנובמבר 2021, המשימה והחזון היו 'אף אחד לא צריך להיות לבד.'", p3: "15 במאי 2025, יום השנה ה-6 של VVS. 14:02 שעון VANNER.<br><br>לכן VANNEE WORLD נוצרה עם הלב הזה.<br>המשימה של באניברס היא 'מעריצי באנר לא צריכים להיות לבד.'<br>אז אנחנו מפליגים.", p4: "כי אתה שם<br>אנחנו מפליגים אליך." },
        zu: { p1: "Uyacwebezela lapho? Siyeza。", p2: "Ekusungulweni kwe-MEJE Works ngoNovemba 2021, umgomo nombono kwakuwukuthi 'Akekho umuntu okufanele abe yedwa.'", p3: "Meyi 15, 2025, usuku lwesithupha lwe-VVS. 2:14 PM Isikhathi se-VANNER.<br><br>Yingakho i-VANNEE WORLD yadalwa ngaleyo nhliziyo.<br>Umgomo we-Baniverse uthi 'Abalandeli be-Banner akufanele babe bodwa.'<br>Ngakho-ke siyaphuma.", p4: "Ngenxa yokuthi ukhona<br>sihamba ngomkhumbi siqonde kuwe." },
        mi: { p1: "E kanapa ana koe i reira? E haere ana mātou。", p2: "I te whakatūnga o MEJE Works i Noema 2021, ko te kaupapa me te tirohanga ko 'Kaua tētahi e noho mokemoke.'", p3: "Mei 15, 2025, te huritau tua-6 o VVS. 2:14 PM Te Wā o VANNER.<br><br>Koira te take i hangaia ai a VANNEE WORLD me tērā ngākau.<br>Ko te kaupapa o Baniverse ko 'Kaua ngā kaiwhaiwhai o Banner e noho mokemoke.'<br>Nō reira ka rere mātou.", p4: "Nā te mea kei reira koe<br>ka rere mātou ki a koe." }
    };

    const subFooterTranslations = {
        ko: { p1: "배니월드에 온 단 한 명의 VVS라도。<br>그곳에 반짝이는 당신을 향해。", p2: "배니 다섯이 푹신한 쇼파를 싣고，<br>먼 바다를 건너 당신의 섬으로 갈게요。", p3: "더 안락하고 따뜻하게 기다릴 수 있게。", p4: "함께 기다리기 위해。<br>함께 반짝이기 위해。", p5: "VANNEE WORLD by MEJE Works<br>— VANNER의 VVS, 그 다이아몬드가 별자리로 이어지기 위하여。" },
        TC: { p1: "即使是班尼世界來的那唯一的一位VVS。<br>朝那裡閃耀的你。", p2: "班尼五人載著柔軟的沙發，<br>跨越遙遠的海洋前往你的島嶼。", p3: "讓它更舒適溫暖地等待。", p4: "一起等待。<br>一起閃耀。", p5: "VANNEE WORLD 由 MEJE Works<br>— VANNER的VVS，那些鑽石連繫成星座。" },
        ja: { p1: "バニーワールドにたった一人のVVSが来たとしても。<br>そこに輝くあなたへ。", p2: "バニ五人がふかふかのソファを積んで、<br>遠い海を越えてあなたの島へ行くよ。", p3: "もっと快適で温かく待てるように。", p4: "一緒に待つために。<br>一緒に輝くために。", p5: "VANNEE WORLD by MEJE Works<br>— VANNERのVVS、そのダイヤモンドが星座につながるために。" },
        en: { p1: "Even if just one VVS comes to Baniverse。<br>Toward the sparkling you there。", p2: "Bani Five carrying a plush sofa，<br>will cross the distant sea to your island。", p3: "to wait more comfortably and warmly。", p4: "to wait together。<br>to shine together。", p5: "VANNEE WORLD by MEJE Works<br>— For VANNER’s VVS, those diamonds connecting into constellations。" },
        SC: { p1: "即使班尼世界来了一位唯一的VVS。<br>朝那里闪耀的你。", p2: "班尼五人载着柔软的沙发，<br>跨越遥远的海洋前往你的岛屿。", p3: "让它更舒适温暖地等待。", p4: "一起等待。<br>一起闪耀。", p5: "VANNEE WORLD 由 MEJE Works<br>— VANNER的VVS，那些钻石连接成星座。" },
        id: { p1: "Bahkan jika hanya satu VVS yang datang ke Baniverse。<br>Kearah kamu yang berkilau di sana。", p2: "Bani Lima membawa sofa empuk，<br>akan menyeberangi lautan jauh ke pulau kamu。", p3: "agar bisa menunggu dengan lebih nyaman dan hangat。", p4: "untuk menunggu bersama。<br>untuk bersinar bersama。", p5: "VANNEE WORLD oleh MEJE Works<br>— Untuk VVS VANNER, berlian itu menyatu menjadi konstelasi。" },
        ms: { p1: "Bahkan jika hanya satu VVS yang datang ke Baniverse。<br>Kearah kamu yang berkelip di sana。", p2: "Bani Lima membawa sofa yang selesa，<br>akan menyeberangi lautan jauh ke pulau kamu。", p3: "agar boleh menunggu dengan lebih selesa dan hangat。", p4: "untuk menunggu bersama。<br>untuk berkelip bersama。", p5: "VANNEE WORLD oleh MEJE Works<br>— Untuk VVS VANNER, permata itu menyatu menjadi konstelasi。" },
        de: { p1: "Selbst wenn nur ein VVS nach Baniverse kommt。<br>Zum funkelnden dir dort。", p2: "Bani Fünf mit einem weichen Sofa，<br>wird das weite Meer zu deiner Insel überqueren。", p3: "um noch bequemer und wärmer zu warten。", p4: "um zusammen zu warten。<br>um zusammen zu leuchten。", p5: "VANNEE WORLD von MEJE Works<br>— Für die VVS von VANNER, damit diese Diamanten zu Sternbildern werden。" },
        "fr-CA": { p1: "Même si une seule VVS vient à Baniverse。<br>Vers toi qui scintilles là-bas。", p2: "Bani Cinq portant un canapé moelleux，<br>traversera la mer lointaine jusqu’à ton île。", p3: "pour attendre plus confortablement et chaleureusement。", p4: "pour attendre ensemble。<br>pour briller ensemble。", p5: "VANNEE WORLD par MEJE Works<br>— Pour les VVS de VANNER, ces diamants se connectant en constellations。" },
        "pt-BR": { p1: "Mesmo que apenas um VVS venha ao Baniverse。<br>Rumo a você que brilha lá。", p2: "Bani Cinco carregando um sofá aconchegante，<br>vai atravessar o mar distante até sua ilha。", p3: "para esperar de forma mais confortável e aconchegante。", p4: "para esperar juntos。<br>para brilhar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para os VVS do VANNER, esses diamantes se conectando em constelações。" },
        "es-MX": { p1: "Incluso si solo un VVS llega a Baniverse。<br>Hacia ti que centelleas allí。", p2: "Bani Cinco cargando un sofá mullido，<br>cruzará el mar lejano hacia tu isla。", p3: "para esperar más cómodamente y cálidamente。", p4: "para esperar juntos。<br>para brillar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para los VVS de VANNER, esos diamantes conectándose en constelaciones。" },
        ru: { p1: "Даже если в Баниверс придёт лишь один VVS。<br>К сияющему тебе там。", p2: "Бани Пятеро с мягким диваном，<br>пересечёт далёкое море до твоего острова。", p3: "чтобы ждать ещё уютнее и теплее。", p4: "чтобы ждать вместе。<br>чтобы сиять вместе。", p5: "VANNEE WORLD от MEJE Works<br>— Для VVS VANNER, чтобы эти бриллианты соединились в созвездия。" },
        th: { p1: "แม้แต่ VVS เพียงคนเดียวที่มาที่แบนนิเวิร์ล。<br>ไปหาคุณที่ระยิบระยับที่นั่น。", p2: "บานีห้าคนขนโซฟานุ่ม ๆ，<br>จะข้ามมหาสมุทรอันไกลโพ้นไปยังเกาะของคุณ。", p3: "เพื่อให้สามารถรอได้อย่างสะดวกสบายและอบอุ่นยิ่งขึ้น。", p4: "เพื่อรอด้วยกัน。<br>เพื่อส่องแสงด้วยกัน。", p5: "VANNEE WORLD โดย MEJE Works<br>— สำหรับ VVS ของ VANNER เพชรเหล่านั้นเชื่อมต่อเป็นกลุ่มดาว。" },
        tl: { p1: "Kahit na isang VVS lang ang dumating sa Baniverse。<br>Papunta sa kumikislap na ikaw doon。", p2: "Bani Lima na dala ang malambot na sofa，<br>lalawig sa malayong dagat patungo sa iyong isla。", p3: "para maghintay nang mas komportable at mainit。", p4: "para maghintay nang magkasama。<br>para magningning nang magkasama。", p5: "VANNEE WORLD ni MEJE Works<br>— Para sa VVS ng VANNER, ang mga diamante na nagkakakonekta sa mga konstelasyon。" },
        es: { p1: "Incluso si solo un VVS llega a Baniverse。<br>Hacia ti que centelleas allí。", p2: "Bani Cinco cargando un sofá mullido，<br>cruzará el mar lejano hacia tu isla。", p3: "para esperar más cómodamente y cálidamente。", p4: "para esperar juntos。<br>para brillar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para los VVS de VANNER, esos diamantes conectándose en constelaciones。" },
        "ca-ES": { p1: "Encara que només un VVS vingui a Baniverse。<br>Cap a tu que centelleges allà。", p2: "Bani Cinc portant un sofà tou，<br>travessarà el mar llunyà cap a la teva illa。", p3: "per esperar més còmodament i càlidament。", p4: "per esperar junts。<br>per brillar junts。", p5: "VANNEE WORLD per MEJE Works<br>— Per als VVS de VANNER, aquests diamants connectant-se en constel·lacions。" },
        uk: { p1: "Навіть якщо до Баніверсу прийде лише один VVS。<br>До сяючого тебе там。", p2: "Бані П’ятеро з м’яким диваном，<br>Перепливе далеке море до твого острова。", p3: "Щоб чекати з більшою зручністю та теплом。", p4: "Щоб чекати разом。<br>Щоб сяяти разом。", p5: "VANNEE WORLD від MEJE Works<br>— Для VVS VANNER, щоб ці діаманти з'єдналися в сузір'я。" },
        fr: { p1: "Même si une seule VVS vient à Baniverse。<br>Vers toi qui scintilles là-bas。", p2: "Bani Cinq portant un canapé moelleux，<br>traversera la mer lointaine jusqu’à ton île。", p3: "pour attendre plus confortablement et chaleureusement。", p4: "pour attendre ensemble。<br>pour brillar ensemble。", p5: "VANNEE WORLD par MEJE Works<br>— Pour les VVS de VANNER, ces diamants se connectant en constellations。" },
        pl: { p1: "Nawet jeśli tylko jeden VVS przyjdzie do Baniverse。<br>Ku iskrzącemu się tobie tam。", p2: "Bani Pięcioro z miękką kanapą，<br>przepłynie dalekie morze do twojej wyspy。", p3: "aby czekać wygodniej i cieplej。", p4: "aby czekać razem。<br>aby świecić razem。", p5: "VANNEE WORLD przez MEJE Works<br>— Dla VVS VANNER, aby te diamenty połączyły się w konstelacje。" },
        nl: { p1: "Zelfs als maar één VVS naar Baniverse komt。<br>Naar de schitterende jou daar。", p2: "Bani Vijf met een zachte bank，<br>zal varen over de verre zee naar je eiland。", p3: "om nog comfortabeler en warmer te wachten。", p4: "om samen te wachten。<br>om samen te schitteren。", p5: "VANNEE WORLD door MEJE Works<br>— Voor de VVS van VANNER, die diamanten verbindend tot sterrenbeelden。" },
        it: { p1: "Anche se solo un VVS viene a Baniverse。<br>Verso di te che scintilli laggiù。", p2: "Bani Cinque con un divano soffice，<br>attraverserà il mare lontano verso la tua isola。", p3: "per aspettare più comodamente e calorosamente。", p4: "per aspettare insieme。<br>per brillare insieme。", p5: "VANNEE WORLD da MEJE Works<br>— Per i VVS di VANNER, quei diamanti che si collegano in costellazioni。" },
        vi: { p1: "Nếu chỉ một VVS đến với Baniverse。<br>Tới bạn đang lấp lánh ở đó。", p2: "Bani Năm mang theo ghế sofa êm ái，<br>sẽ vượt qua biển cả xa xôi đến đảo của bạn。", p3: "để chờ đợi thoải mái và ấm áp hơn。", p4: "để chờ đợi cùng nhau。<br>để tỏa sáng cùng nhau。", p5: "VANNEE WORLD bởi MEJE Works<br>— Cho VVS của VANNER, những viên kim cương kết nối thành chòm sao。" },
        "es-CL": { p1: "Incluso si solo un VVS llega a Baniverse。<br>Hacia ti que brillas allí。", p2: "Bani Cinco cargando un sofá mullido，<br>cruzará el mar lejano hacia tu isla。", p3: "para esperar más cómodamente y cálidamente。", p4: "para esperar juntos。<br>para brillar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para los VVS de VANNER, esos diamantes conectándose en constelaciones。" },
        "cs-CZ": { p1: "I kdyby do Baniverse přišel jen jeden VVS。<br>K třpytícímu se tobě tam。", p2: "Bani Pět s měkkým gaučem，<br>přeplave daleké moře na tvůj ostrov。", p3: "aby čekat pohodlněji a tepleji。", p4: "aby čekat společně。<br>aby zářit společně。", p5: "VANNEE WORLD od MEJE Works<br>— Pro VVS VANNER, aby se tyto diamanty spojily do souhvězdí。" },
        hu: { p1: "Ha a Baniverse-be csak egy VVS érkezik。<br>Az ott ragyogó hozzád。", p2: "Bani Öten egy puha kanapét viszve，<br>átkel a távoli tengeren a szigetedre。", p3: "hogy még kényelmesebben és melegebben várhass。", p4: "hogy együtt várjunk。<br>hogy együtt ragyogjunk。", p5: "VANNEE WORLD általi MEJE Works<br>— A VANNER VVS-ek számára, hogy ezek a gyémántok csillagképekké váljanak。" },
        hi: { p1: "यदि बैनिवर्स में केवल एक VVS आता है।<br>वहाँ चमकते हुए तुम्हारे पास।", p2: "बानी पाँच एक आरामदायक सोफा लेकर，<br>दूर समुद्र को पार करके तुम्हारे द्वीप पर जाऊंगा।", p3: "और आरामदायक और गर्मजोशी से इंतजार करने के लिए।", p4: "एक साथ इंतजार करने के लिए।<br>एक साथ चमकने के लिए।", p5: "VANNEE WORLD द्वारा MEJE Works<br>— वीएएनएनई वर्ल्ड बाय एमईजेई वर्क्स — वैनर के वीवीएस के लिए, वे हीरे तारामंडल में जुड़ें।" },
        sq: { p1: "Nëse në Baniverse vjen vetëm një VVS。<br>Drejt teje që vezullon atje。", p2: "Bani Pesë me një divan të butë，<br>do kalojë detin e largët drejt ishullit tënd。", p3: "për të pritur më rehat dhe më ngrohtë。", p4: "për të pritur së bashku。<br>për të vezulluar së bashku。", p5: "VANNEE WORLD nga MEJE Works<br>— Për VVS të VANNER, që ato diamante të lidhen në yjësi。" },
        "es-AR": { p1: "Incluso si solo un VVS llega a Baniverse。<br>Hacia ti que brillas allí。", p2: "Bani Cinco cargando un sofá mullido，<br>cruzará el mar lejano hacia tu isla。", p3: "para esperar más cómodamente y cálidamente。", p4: "para esperar juntos。<br>para brillar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para los VVS de VANNER, esos diamantes conectándose en constelaciones。" },
        "es-419": { p1: "Incluso si solo un VVS llega a Baniverse。<br>Hacia ti que brillas allí。", p2: "Bani Cinco cargando un sofá mullido，<br>cruzará el mar lejano hacia tu isla。", p3: "para esperar más cómodamente y cálidamente。", p4: "para esperar juntos。<br>para brillar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para los VVS de VANNER, esos diamantes conectándose en constelaciones。" },
        da: { p1: "Selv om kun én VVS kommer til Baniverse。<br>Mod det funklende dig derude。", p2: "Bani Fem med en blød sofa，<br>vil krydse det fjerne hav til din ø。", p3: "for at vente mere behageligt og varmt。", p4: "for at vente sammen。<br>for at skinne sammen。", p5: "VANNEE WORLD af MEJE Works<br>— For VANNERs VVS, så de diamanter bliver til stjernebilleder。" },
        "pt-PT": { p1: "Mesmo que apenas um VVS venha ao Baniverse。<br>Rumo a ti que brilhas aí。", p2: "Bani Cinco carregando um sofá aconchegante，<br>vai atravessar o mar distante até tua ilha。", p3: "para esperar de forma mais confortável e acolhedora。", p4: "para esperar juntos。<br>para brilhar juntos。", p5: "VANNEE WORLD por MEJE Works<br>— Para os VVS do VANNER, esses diamantes se conectando em constelações。" },
        ar: { p1: "حتى لو جاء VVS واحد فقط إلى البانيفرس。<br>نحوك وأنت تلمع هناك。", p2: "باندي الخمسة يحملون أريكة مريحة،<br>سيجتاز البحر البعيد إلى جزيرتك。", p3: "لتكون الانتظar أكثر راحة ودفئًا。", p4: "للانتظار معًا。<br>للتألق معًا。", p5: "VANNEE WORLD بواسطة MEJE Works<br>— لأجل VVS فانر، تلك الألماسات تتصل بمجموعات نجمية。" },
        fa: { p1: "حتی اگر فقط یک VVS به بانی‌ورلد بیاید。<br>به سوی تو که آنجا می‌درخشی。", p2: "باندي پنج نفر با یک کاناپه نرم،<br>از دریای دور به جزیره تو می‌آیم。", p3: "تا با آرامش و گرمای بیشتری منتظر بمانیم。", p4: "برای انتظار با هم。<br>برای درخشیدن با هم。", p5: "VANNEE WORLD توسط MEJE Works<br>— برای VVS وانر، آن الماس‌ها به صورت صورت فلکی به هم متصل شوند。" },
        ur: { p1: "اگر باني ورلڈ میں صرف ایک VVS آیا تو۔<br>وہاں چمکتی ہوئی تمہارے پاس۔", p2: "بانی پانچ ایک نرم صوفہ لے کر،<br>دور سمندر پار کرکے تمہارے جزیرے پر جائیں گے۔", p3: "مزید آرام دہ اور گرم جوشی سے انتظار کرنے کے لیے۔", p4: "ایک ساتھ انتظار करने के لیے۔<br>ایک ساتھ چمکنے کے لیے۔", p5: "VANNEE WORLD توسط MEJE Works<br>— وینر کے وی وی ایس کے لیے، وہ ہیرے ستاروں کے نظام میں جڑیں۔" },
        sv: { p1: "Även om bara en VVS kommer till Baniverse。<br>Till den glittrande dig där。", p2: "Bani Fem med en mjuk soffa，<br>ska korsa det avlägsna havet till din ö。", p3: "att vänta mer bekvämt och varmt。", p4: "att vänta tillsammans。<br>att glittra tillsammans。", p5: "VANNEE WORLD av MEJE Works<br>— För VANNERs VVS, så att dessa diamanter blir till stjärnbilder。" },
        mn: { p1: "Хэрвээ Баниверсэд ганц VVS ирсэн ч гэсэн。<br>Тэнд гялалзаж буй чиний зүг。", p2: "Бани Таван зөөлөн диван тээж，<br>Алс тэнгисийг гатлан чиний арал руу явах болно。", p3: "Эрүүл саруул, дулаан хүлээж болохоор。", p4: "Хамт хүлээхийн тулд。<br>Хамт гялалзахын тулд。", p5: "VANNEE WORLD by MEJE Works<br>— VANNER-ийн VVS-ууд, тэдгээр нь одны орд руу холбогдохын тулд。" },
        he: { p1: "אפילו אם VVS אחד בלבד מגיע ל-Baniverse。<br>אליך הזוהר שם。", p2: "באני חמישה נושאים ספה רכה，<br>יחצה את הים הרחוק לאי שלך。", p3: "להמתין בנוחות וברגש חם יותר。", p4: "להמתין יחדיו。<br>להאיר יחדיו。", p5: "VANNEE WORLD על ידי MEJE Works<br>— עבור VVS של VANNER, אותם יהלומים המתחברים לקבוצות כוכבים。" },
        zu: { p1: "Noma ngabe kune-VVS eyodwa nje eza e-Baniverse。<br>Ngaku kuwena okhanya khona。", p2: "IBani Ezinhlanu zithwele isofa ethambile，<br>Uzoluka ulwandle olukude kuye esiqhingini sakho。", p3: "Ukuba ulinde ngokunethezeka nangokufudumele kakhulu。", p4: "Ukuba silinde ndawonye。<br>Ukuba sikhanye ndawonye。", p5: "VANNEE WORLD ngu MEJE Works<br>— Nge-VVS ka-VANNER, lawo ma-dayimane axhumana abe amaqhawehlanga。" },
        mi: { p1: "Ahakoa kotahi noa te VVS e tae mai ana ki te Baniverse。<br>Ki te kou e kanapa ana ki reira。", p2: "Ko Bani Tima e mau ana i te sofa ngawari，<br>Ka whiti i te moana tawhiti ki tōu moutere。", p3: "Hei whakamahana ake, whakamahana ake te tatari。", p4: "Hei tatari tahi。<br>Hei kanapa tahi。", p5: "VANNEE WORLD na MEJE Works<br>— Mo te VVS o VANNER, ko aua taimana e hono ana ki nga whetū。" }
    };

    // fillMissingTranslations(footerTranslations);
    // fillMissingTranslations(subFooterTranslations);
    // 더 이상 필요 없음

    const languages = [
        { code: 'ko', text: '국문판 / Han-geul / Korean' },
        { code: 'TC', text: '繁體中文版 / Fan-ti Zhōngwén / Chinese (Traditional)' },
        { code: 'ja', text: '日文版 / Nihongo / Japanese' },
        { code: 'en', text: 'English / English' },
        { code: 'SC', text: '简体中文版 / Jiǎn-tǐ Zhōngwén / Chinese (Simplified)' },
        { code: 'id', text: 'Bahasa Indonesia / Indonesian' },
        { code: 'ms', text: 'Bahasa Melayu / Malay' },
        { code: 'de', text: 'Deutsch / German' },
        { code: 'fr-CA', text: 'Français québécois / French (Quebec)' },
        { code: 'pt-BR', text: 'Português brasileiro / Portuguese (Brazil)' },
        { code: 'es-MX', text: 'Español mexicano / Spanish (Mexico)' },
        { code: 'ru', text: 'Русский / Russian' },
        { code: 'th', text: 'ภาษาไทย / Thai' },
        { code: 'tl', text: 'Filipino / Filipino' },
        { code: 'es', text: 'Español / Spanish' },
        { code: 'ca-ES', text: 'Català / Catalan (Spain)' },
        { code: 'uk', text: 'Українська / Ukrainian' },
        { code: 'fr', text: 'Français / French' },
        { code: 'pl', text: 'Polski / Polish' },
        { code: 'nl', text: 'Nederlands / Dutch' },
        { code: 'it', text: 'Italiano / Italian' },
        { code: 'vi', text: 'Tiếng Việt / Vietnamese' },
        { code: 'es-CL', text: 'Español chileno / Spanish (Chile)' },
        { code: 'cs-CZ', text: 'Čeština / Czech (Czechia)' },
        { code: 'hu', text: 'Magyar / Hungarian' },
        { code: 'hi', text: 'हिन्दी / Hindi' },
        { code: 'sq', text: 'Shqip / Albanian' },
        { code: 'es-AR', text: 'Español Argentina / Spanish (Argentina)' },
        { code: 'es-419', text: 'Español Latinoamérica / Spanish (Latin America)' },
        { code: 'da', text: 'Dansk / Danish' },
        { code: 'pt-PT', text: 'Português Portugal / Portuguese (Portugal)' },
        { code: 'ar', text: 'العربية / Arabic' },
        { code: 'fa', text: 'فارسی / Persian (Farsi)' },
        { code: 'ur', text: 'اردو / Urdu' },
        { code: 'sv', text: 'Svenska / Swedish' },
        { code: 'mn', text: 'Монгол / Mongolian' },
        { code: 'he', text: 'עברית / Hebrew' },
        { code: 'zu', text: 'isiZulu / Zulu (South Africa)' },
        { code: 'mi', text: 'Māori / Māori (New Zealand)' },
    ];

    const placedElements = [];
    let selectedLangCode = 'ko'; 
    const directoryMap = { 'TC': 'zh-Hant', 'SC': 'zh-Hans' };

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    function isOverlapping(newRect, padding) {
        for (const existingRect of placedElements) {
            if (!((newRect.right + padding) < existingRect.left || (newRect.left - padding) > existingRect.right || (newRect.bottom + padding) < existingRect.top || (newRect.top - padding) > existingRect.bottom)) {
                return true;
            }
        }
        return false;
    }
    // [추가됨] 애니메이션 효과를 위한 부드러운 스크롤 함수
    function smoothScrollTo(endY, duration) {
        const startY = window.scrollY;
        const distanceY = endY - startY;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutQuad(timeElapsed, startY, distanceY, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        function easeInOutQuad(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        requestAnimationFrame(animation);
    }

    function placeLanguages() {
        languageField.innerHTML = '';
        placedElements.length = 0;
        languageField.className = 'language-field'; 

        const MOBILE_BREAKPOINT = 768;

        // [수정됨] 언어 클릭 시 최상단으로 스크롤하는 기능 추가
        const createClickHandler = (lang) => () => {
            selectedLangCode = lang.code;
            const titleTranslation = translations[selectedLangCode] || translations.ko;
            const footerTranslation = footerTranslations[selectedLangCode] || footerTranslations.ko;
            const subFooterTranslation = subFooterTranslations[selectedLangCode] || subFooterTranslations.ko;
            
            mainTitle.style.opacity = 0;
            twinkleButton.style.opacity = 0;
            setTimeout(() => {
                mainTitle.textContent = titleTranslation.title;
                twinkleButton.textContent = titleTranslation.button;
                mainTitle.style.opacity = 1;
                twinkleButton.style.opacity = 1;
            }, 500);

            footerP1.innerHTML = footerTranslation.p1;
            footerP2.innerHTML = footerTranslation.p2;
            footerP3.innerHTML = footerTranslation.p3;
            footerP4.innerHTML = footerTranslation.p4;
            subfooterP1.innerHTML = subFooterTranslation.p1;
            subfooterP2.innerHTML = subFooterTranslation.p2;
            subfooterP3.innerHTML = subFooterTranslation.p3;
            subfooterP4.innerHTML = subFooterTranslation.p4;
            subfooterP5.innerHTML = subFooterTranslation.p5;

            // 페이지 최상단으로 부드럽게 스크롤
            window.scrollTo({ top: 0, behavior: 'smooth' });

            const clickedStar = document.querySelector(`.lang-${lang.code} .star`);
            if (clickedStar) {
                document.querySelectorAll('.star').forEach(s => s.classList.remove('clicked'));
                clickedStar.classList.add('clicked');
                setTimeout(() => clickedStar.classList.remove('clicked'), 400);
            }
        };

        if (window.innerWidth < MOBILE_BREAKPOINT) {
            languageField.classList.add('mobile-layout');
            const headerHeight = header.offsetHeight;
            languageField.style.paddingTop = `${headerHeight + 20}px`;
            languages.forEach(lang => {
                const container = document.createElement('div');
                container.className = 'language-container';
                const star = document.createElement('div');
                star.className = 'star';
                container.appendChild(star);
                const text = document.createElement('span');
                text.className = 'language-text';
                text.textContent = lang.text;
                container.appendChild(text);
                container.addEventListener('click', createClickHandler(lang));
                languageField.appendChild(container);
            });
        } else {
            languageField.classList.add('desktop-layout');
            languageField.style.paddingTop = '0px';
            languages.forEach((lang, index) => {
                const container = document.createElement('div');
                container.className = `language-container lang-${lang.code}`;
                container.style.animationDelay = `${index * 0.05}s`;
                const star = document.createElement('div');
                star.className = 'star';
                container.appendChild(star);
                const text = document.createElement('span');
                text.className = 'language-text';
                text.textContent = lang.text;
                container.appendChild(text);
                languageField.appendChild(container);

                let attempts = 0;
                while (attempts < 200) {
                    const margin = 10;
                    const padding = 8;
                    const headerHeight = header.offsetHeight;
                    const availableWidth = languageField.clientWidth;
                    const availableHeight = languageField.clientHeight;
                    const randomX = Math.random() * (availableWidth - container.offsetWidth - margin * 2) + margin;
                    const randomY = Math.random() * (availableHeight - container.offsetHeight - headerHeight - margin) + headerHeight;
                    container.style.left = `${randomX}px`;
                    container.style.top = `${randomY}px`;
                    const newRect = container.getBoundingClientRect();
                    if (!isOverlapping(newRect, padding)) {
                        placedElements.push(newRect);
                        break;
                    }
                    attempts++;
                }
                if (attempts >= 200) {
                    console.warn(`'${lang.text}' 요소의 최적 위치를 찾는 데 실패했습니다.`);
                }
                container.addEventListener('click', createClickHandler(lang));
            });
        }
    }

    placeLanguages();
    window.addEventListener('resize', debounce(placeLanguages, 250));

    // [수정됨] 버튼 클릭 시 스크롤 + 페이드아웃 후 페이지 이동
    twinkleButton.addEventListener('click', () => {
        const animationDuration = 3000; // 1.5초 동안 애니메이션 실행

        // 1. 페이드 효과의 지속시간을 JavaScript에서 설정
        fadeOverlay.style.transition = `opacity ${animationDuration}ms ease-in-out`;
        
        // 2. 페이드 효과 시작
        fadeOverlay.classList.add('visible');

        // 3. 페이지 최하단으로 부드럽게 스크롤 시작
        const bodyHeight = document.body.scrollHeight;
        const viewportHeight = window.innerHeight;
        smoothScrollTo(bodyHeight - viewportHeight, animationDuration);
        
        // 4. 애니메이션이 끝난 후 페이지 이동
        setTimeout(() => {
            const directoryCode = directoryMap[selectedLangCode] || selectedLangCode;
            const targetUrl = `${directoryCode}/index_${directoryCode}.html`;
            window.location.href = targetUrl;
        }, animationDuration); 
    });
});
