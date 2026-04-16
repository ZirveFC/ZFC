const translations = {
  az: {
    brandSubtitle: "Azərbaycan futbol klubu",
    navHome: "Home",
    navSquad: "Squad",
    navTable: "Table",

    heroEyebrow: "Rəsmi klub səhifəsi",
    heroTitle: "Zirvə FC — enerji, nizam-intizam və ambisiya",
    heroText: "Xəbərlər, turnir cədvəli, növbəti oyun və heyət bloku olan modern klub səhifəsi.",
    btnNews: "Xəbərlər",
    btnSquad: "Heyət",
    statFounded: "Təsis ili",
    statCode: "Klub kodu",
    statGoal: "Böyük məqsəd",

    newsKicker: "Son yeniliklər",
    newsTitle: "Xəbərlər",
    newsDesc: "Klubun ən son xəbərləri və yenilikləri ilə tanış olun.",

    tableKicker: "Turnir vəziyyəti",
    tableTitle: "Cədvəl",
    tableDesc: "Komandaların turnir cədvəlində cari mövqeyi və topladıqları xallar göstərilir.",
    tableClub: "Klub",
    tablePoints: "Xal",

    matchKicker: "Oyun mərkəzi",
    matchTitle: "Növbəti oyun",
    noMatch: "Planlaşdırılmış görüş yoxdur",
    matchStatus: "Hazırda təsdiqlənmiş növbəti oyun yoxdur.",

    squadKicker: "Komanda",
    squadTitle: "Heyət",
    squadDesc: "Komandanın əsas heyəti ilə tanış olun və oyunçular haqqında məlumat əldə edin.",

    footerSponsorTitle: "Sponsor",
    footerSponsorName: "VERIX",
    footerSponsorText: "VERIX Studio -- Sizin arzunuz. Sizin saytiniz",
    footerAboutTitle: "Klub haqqında",
    footerAboutText: "Zirvə FC inkişaf, kimlik və hər mövsüm güclənmək istəyən müasir futbol layihəsidir.",

    modalReadMore: "Ətraflı",
    playerNumber: "Nömrə",
    playerAge: "Yaş",
    playerPosition: "Mövqe",

    playerJoined: "Kluba qoşulub"
  },

  ru: {
    brandSubtitle: "Азербайджанский футбольный клуб",
    navHome: "Главная",
    navSquad: "Команда",
    navTable: "Таблица",

    heroEyebrow: "Официальная страница клуба",
    heroTitle: "Zirvə FC — энергия, дисциплина и амбиции",
    heroText: "Современная страница клуба с новостями, таблицей, анонсом матча и составом.",
    btnNews: "Новости",
    btnSquad: "Состав",
    statFounded: "Основан",
    statCode: "Код клуба",
    statGoal: "Большая цель",

    newsKicker: "Последние обновления",
    newsTitle: "Новости",
    newsDesc: "Следите за последними новостями и обновлениями клуба.",

    tableKicker: "Положение в лиге",
    tableTitle: "Таблица",
    tableDesc: "Здесь отображается текущее положение команд в турнирной таблице и набранные очки.",
    tableClub: "Клуб",
    tablePoints: "Очки",

    matchKicker: "Матч-центр",
    matchTitle: "Следующий матч",
    noMatch: "Нет запланированных встреч",
    matchStatus: "На данный момент следующий матч не подтвержден.",

    squadKicker: "Команда",
    squadTitle: "Состав",
    squadDesc: "Познакомьтесь с составом команды и узнайте больше об игроках.",

    footerSponsorTitle: "Спонсор",
    footerSponsorName: "VERIX",
    footerSponsorText: "VERIX Studio -- Ваша мечта. Ваш Сайт",
    footerAboutTitle: "О клубе",
    footerAboutText: "Zirvə FC — современный футбольный проект с амбициями, стилем и желанием расти каждый сезон.",

    modalReadMore: "Подробнее",
    playerNumber: "Номер",
    playerAge: "Возраст",
    playerPosition: "Позиция",

    playerJoined: "В клубе с"
  },

  en: {
    brandSubtitle: "Azerbaijani football club",
    navHome: "Home",
    navSquad: "Squad",
    navTable: "Table",

    heroEyebrow: "Official club page",
    heroTitle: "Zirvə FC — energy, discipline and ambition",
    heroText: "Modern club page with news, standings, match preview and squad showcase.",
    btnNews: "News",
    btnSquad: "Squad",
    statFounded: "Founded",
    statCode: "Club code",
    statGoal: "Big goal",

    newsKicker: "Latest updates",
    newsTitle: "News",
    newsDesc: "Stay updated with the latest club news and updates.",

    tableKicker: "League position",
    tableTitle: "Table",
    tableDesc: "This section shows the current standings and points of the teams.",
    tableClub: "Club",
    tablePoints: "Points",

    matchKicker: "Match center",
    matchTitle: "Next match",
    noMatch: "No scheduled matches",
    matchStatus: "There is currently no confirmed upcoming match.",

    squadKicker: "Team",
    squadTitle: "Squad",
    squadDesc: "Explore the team squad and learn more about each player.",

    footerSponsorTitle: "Sponsor",
    footerSponsorName: "VERIX",
    footerSponsorText: "VERIX Studio -- Your Dream. Your Site",
    footerAboutTitle: "About club",
    footerAboutText: "Zirvə FC is a modern football project built on ambition, identity and season-by-season growth.",

    modalReadMore: "Read more",
    playerNumber: "Number",
    playerAge: "Age",
    playerPosition: "Position",

    playerJoined: "Joined"
  }
};

const newsData = [
  {
    id: 1,
    image: "img/playoff.jpg",
    date: "04.04.2026",
    title: {
      az: "Zirvə FC AFFA U-13 Play-Off mərhələsinə yüksəldi",
      ru: "Zirvə FC вышел в плей-офф AFFA U-13",
      en: "Zirvə FC qualified for AFFA U-13 Play-Off"
    },
    shortText: {
      az: "Komandamız AFFA U-13 A 2 dövrə liqasında 4-cü yeri tutaraq play-off mərhələsinə vəsiqə qazandı.",
      ru: "Наша команда заняла 4-е место в лиге AFFA U-13 A 2 круг и вышла в плей-офф.",
      en: "Our team finished 4th in the AFFA U-13 A Round 2 league and qualified for the play-offs."
    },
    fullText: {
      az: "Zirvə FC AFFA U-13 A 2 dövrə liqasında uğurlu çıxış edərək ilk 5-liyə daxil olub və turnirin play-off mərhələsinə yüksəlib. Komandamız liqanı 4-cü pillədə başa vurub.\n\nSon turda Ulduz komandası ilə heç-heçə edən Zirvə FC vacib xalı qazanaraq mövqeyini qoruyub və play-offa vəsiqəni rəsmiləşdirib.",
      
      ru: "Zirvə FC успешно выступил в лиге AFFA U-13 A (2 круг), заняв место в топ-5 и обеспечив себе выход в стадию плей-офф. Команда завершила турнир на 4-й позиции.\n\nВ последнем туре Zirvə FC сыграл вничью с командой Ulduz, набрав важное очко и сохранив свою позицию, что позволило оформить выход в плей-офф.",
      
      en: "Zirvə FC delivered a strong performance in the AFFA U-13 A Round 2 league, finishing in the top 5 and securing a place in the play-offs. The team ended the league in 4th position.\n\nIn the final round, Zirvə FC drew against Ulduz, earning a crucial point to maintain their position and officially qualify for the play-off stage."
    }
  },
  {
    id: 2,
    image: "img/ugurbd.jpg",
    date: "11.04.2026",
    title: {
      az: "Uğurun ad günü qeyd olunur",
      ru: "День рождения Угура",
      en: "Ugur's Birthday"
    },
    shortText: {
      az: "Komandamızın futbolçusu Uğurun bu gün 12 yaşı tamam olur.",
      ru: "Сегодня игроку нашей команды Угуру исполнилось 12 лет.",
      en: "Today our player Ugur turns 12 years old."
    },
    fullText: {
      az: "11 aprel tarixində Zirvə FC futbolçusu Uğurun ad günü qeyd olunur. Bu gün onun 12 yaşı tamam olur.\n\nKlubumuz adından Uğura möhkəm can sağlığı, uğurlar və futbol yolunda böyük nailiyyətlər arzulayırıq. Ad günün mübarək!",
      
      ru: "11 апреля отмечается день рождения игрока Zirvə FC Угура. Сегодня ему исполнилось 12 лет.\n\nОт имени нашего клуба желаем Угуру крепкого здоровья, больших успехов и ярких побед на футбольном пути. С днём рождения!",
      
      en: "On April 11, Zirvə FC player Ugur celebrates his birthday. Today he turns 12 years old.\n\nOn behalf of our club, we wish Ugur strong health, great success and many victories in his football journey. Happy Birthday!"
    }
  },
  {
    id: 3,
    image: "img/novruz.jpg",
    date: "29.03.2026",
    title: {
      az: "Zirvə FC Novruz Turnirinin qalibi oldu",
      ru: "Zirvə FC — победитель Novruz Turniri",
      en: "Zirvə FC won the Novruz Tournament"
    },
    shortText: {
      az: "Komandamız finalda Inter Baku üzərində 5-4 hesablı qələbə qazanaraq turnirin çempionu oldu.",
      ru: "Наша команда обыграла Интер Баку в финале со счётом 5-4 и стала победителем турнира.",
      en: "Our team defeated Inter Baku 5-4 in the final and became tournament champions."
    },
    fullText: {
      az: "Zirvə FC Novruz Turnirində möhtəşəm çıxış edərək çempionluq qazandı. Komandamız final görüşündə Inter Baku üzərində 5-4 hesablı qələbə qazanaraq kuboku başı üzərinə qaldırdı.\n\nTurnirdə yolumuz ilk turda FK Qartal üzərində 14-0 hesablı parlaq qələbə ilə başladı. Komanda bütün yarış boyu yüksək səviyyəli oyun nümayiş etdirərək turnirin qalibi oldu.\n\nZirvə FC-ni bu böyük uğur münasibətilə təbrik edirik!",
      
      ru: "Zirvə FC блестяще выступил на Novruz Turniri и завоевал чемпионский титул. В финальном матче наша команда одержала победу над Интер Баку со счётом 5-4 и подняла трофей над головой.\n\nПуть в турнире начался с первого тура, где Zirvə FC разгромил ФК Qartal со счётом 14-0. На протяжении всего турнира команда показывала яркий футбол и заслуженно стала победителем.\n\nПоздравляем Zirvə FC с этим большим успехом!",
      
      en: "Zirvə FC delivered an outstanding performance in the Novruz Tournament and claimed the championship title. In the final, our team defeated Inter Baku by a 5-4 scoreline and lifted the trophy.\n\nThe journey began in the opening round with a dominant 14-0 victory over FC Qartal. Throughout the tournament, the team played exciting football and deservedly became champions.\n\nCongratulations to Zirvə FC on this great achievement!"
    }
  }
];

const teamsData = [
  { name: "Zirvə FC", logo: "img/zirvelogo.png", points: 20 },
  { name: "Qarabağ FK", logo: "img/Qarabag.png", points: 23 },
  { name: "Neftçi PFK", logo: "img/neftci.png", points: 23 },
  { name: "Sabah FK", logo: "img/sabah.png", points: 21 },
  { name: "Sumqayıt FK", logo: "img/sumqayit.png", points: 20 },
  { name: "European Football Academy", logo: "img/efa.png", points: 19 },
  { name: "Ulduz FA", logo: "img/ulduz.png", points: 18 },
  { name: "Azərbaycan Qartalları", logo: "img/qart.png", points: 13 },
  { name: "Dostluq FK", logo: "img/dost.png", points: 11 },
  { name: "Zirə PFK", logo: "img/zire.png", points: 8 },
  { name: "Vətən İOEUGFMPHŞ", logo: "img/vet.png", points: 3 },
  { name: "Sərhədçi PİK", logo: "img/Qarabag.png", points: 3 },
];

const nextMatchData = {
  hasMatch: true,
  opponentName: "Sumqayit City",
  opponentLogo: "img/sumqayit.png",
  date: "19.04.2026",
  tournament: "AFFA U-18 1/8 First Leg"
};

/*
  Если матч есть, можешь поставить так:
  hasMatch: true,
  opponentName: "Baku City",
  opponentLogo: "img/opponent.png",
  date: "20.04.2026 / 19:00",
  tournament: "League Round 5"
*/

const squadData = [
  {
    name: "Amal Abbas",
    number: 1,
    age: 13,
    joined: 2024,
    position: {
      az: "Qapıçı",
      ru: "Вратарь",
      en: "Goalkeeper"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Ugur Qurbanli",
    number: 99,
    age: 12,
    joined: 2024,
    position: {
      az: "Qapıçı",
      ru: "Вратарь",
      en: "Goalkeeper"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Ramiz Qarayev",
    number: 3,
    age: 13,
    joined: 2024,
    position: {
      az: "Müdafiəçi",
      ru: "Защитник",
      en: "Defender"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Murad Mustafayev",
    number: 17,
    age: 13,
    joined: 2024,
    position: {
      az: "Müdafiəçi",
      ru: "Защитник",
      en: "Defender"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Ismayil Agayev",
    number: 81,
    age: 13,
    joined: 2024,
    position: {
      az: "Müdafiəçi",
      ru: "Защитник",
      en: "Defender"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Mehemmedali Sultanov",
    number: 4,
    age: 12,
    joined: 2024,
    position: {
      az: "Müdafiəçi",
      ru: "Защитник",
      en: "Defender"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Adil Adilov",
    number: 22,
    age: 13,
    joined: 2024,
    position: {
      az: "Müdafiəçi",
      ru: "Защитник",
      en: "Defender"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Murad Akhmedov",
    number: 23,
    age: 13,
    joined: 2024,
    position: {
      az: "Yarımmüdafiəçi",
      ru: "Полузащитник",
      en: "Midfielder"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Alihaydar Valizade",
    number: 10,
    age: 12,
    joined: 2024,
    position: {
      az: "Yarımmüdafiəçi",
      ru: "Полузащитник",
      en: "Midfielder"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Omar Alizade",
    number: 7,
    age: 13,
    joined: 2024,
    position: {
      az: "Yarımmüdafiəçi",
      ru: "Полузащитник",
      en: "Midfielder"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Musa Ismayilov",
    number: 8,
    age: 13,
    joined: 2024,
    position: {
      az: "Yarımmüdafiəçi",
      ru: "Полузащитник",
      en: "Midfielder"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Murad Kukurelya",
    number: 6,
    age: 13,
    joined: 2024,
    position: {
      az: "Yarımmüdafiəçi",
      ru: "Полузащитник",
      en: "Midfielder"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Huseyn Rakhimov",
    number: 19,
    age: 13,
    joined: 2024,
    position: {
      az: "Hücumçu",
      ru: "Нападающий",
      en: "Forward"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Muhammad Ismayilzade",
    number: 9,
    age: 13,
    joined: 2024,
    position: {
      az: "Hücumçu",
      ru: "Нападающий",
      en: "Forward"
    },
    photo: "img/anon.jpg"
  },
  {
    name: "Kanan Alizade",
    number: 11,
    age: 13,
    joined: 2024,
    position: {
      az: "Hücumçu",
      ru: "Нападающий",
      en: "Forward"
    },
    photo: "img/anon.jpg"
  },
];

let currentLang = "ru";

const newsList = document.getElementById("newsList");
const standingsTable = document.getElementById("standingsTable");
const nextMatch = document.getElementById("nextMatch");
const squadList = document.getElementById("squadList");

const modal = document.getElementById("newsModal");
const modalBackdrop = document.getElementById("newsModalBackdrop");
const modalClose = document.getElementById("newsModalClose");
const modalImage = document.getElementById("modalImage");
const modalDate = document.getElementById("modalDate");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

function applyTranslations() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLang][key]) {
      element.textContent = translations[currentLang][key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  renderNews();
  renderTable();
  renderNextMatch();
  renderSquad();
}

function renderNews() {
  newsList.innerHTML = "";

  newsData.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "news-card";
    card.style.animationDelay = `${index * 0.08}s`;

    card.innerHTML = `
      <img class="news-card-image" src="${item.image}" alt="${item.title[currentLang]}" />
      <div class="news-card-body">
        <span class="news-card-date">${item.date}</span>
        <h3 class="news-card-title">${item.title[currentLang]}</h3>
        <p class="news-card-text">${item.shortText[currentLang]}</p>
      </div>
    `;

    card.addEventListener("click", () => openNewsModal(item));
    newsList.appendChild(card);
  });
}

function openNewsModal(item) {
  modalImage.src = item.image;
  modalImage.alt = item.title[currentLang];
  modalDate.textContent = item.date;
  modalTitle.textContent = item.title[currentLang];
  modalText.textContent = item.fullText[currentLang];

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeNewsModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function renderTable() {
  standingsTable.innerHTML = "";

  const sortedTeams = [...teamsData].sort((a, b) => b.points - a.points);

  sortedTeams.forEach((team, index) => {
    const row = document.createElement("div");
    row.className = "table-row";

    row.innerHTML = `
      <div>${index + 1}</div>
      <div class="table-club">
        <img src="${team.logo}" alt="${team.name}" class="club-logo" />
        <span class="club-name">${team.name}</span>
      </div>
      <div class="points-badge">${team.points}</div>
    `;

    standingsTable.appendChild(row);
  });
}

function renderNextMatch() {
  if (!nextMatchData.hasMatch) {
    nextMatch.innerHTML = `
      <div class="match-side">
        <img src="img/zirvelogo.png" alt="Zirvə FC" class="match-team-logo" />
        <div class="match-team-info">
          <strong>Zirvə FC</strong>
          <span>${translations[currentLang].matchTitle}</span>
        </div>
      </div>

      <div class="match-center">
        <div class="match-vs">VS</div>
        <div class="match-meta">${translations[currentLang].noMatch}</div>
      </div>

      <div class="match-side">
        <img src="img/zirvelogo.png" alt="No Match" class="match-team-logo" />
        <div class="match-team-info">
          <strong>${translations[currentLang].noMatch}</strong>
          <span>${translations[currentLang].matchStatus}</span>
        </div>
      </div>
    `;
    return;
  }

  nextMatch.innerHTML = `
    <div class="match-side">
      <img src="img/zirvelogo.png" alt="Zirvə FC" class="match-team-logo" />
      <div class="match-team-info">
        <strong>Zirvə FC</strong>
        <span>${translations[currentLang].matchTitle}</span>
      </div>
    </div>

    <div class="match-center">
      <div class="match-vs">VS</div>
      <div class="match-meta">${nextMatchData.date}</div>
      <div class="match-meta">${nextMatchData.tournament}</div>
    </div>

    <div class="match-side">
      <img src="${nextMatchData.opponentLogo}" alt="${nextMatchData.opponentName}" class="match-team-logo" />
      <div class="match-team-info">
        <strong>${nextMatchData.opponentName}</strong>
        <span>${nextMatchData.tournament}</span>
      </div>
    </div>
  `;
}

function renderSquad() {
  squadList.innerHTML = "";

  squadData.forEach((player) => {
    const card = document.createElement("article");
    card.className = "player-card";

    card.innerHTML = `
      <img src="${player.photo}" alt="${player.name}" class="player-image" />
      <div class="player-overlay">
        <div class="player-number">${player.number}</div>
        <h3 class="player-name">${player.name}</h3>
        <span class="player-position">${player.position[currentLang]}</span>

        <div class="player-stats">
          <div class="player-stat">
            <small>${translations[currentLang].playerNumber}</small>
            <strong>#${player.number}</strong>
          </div>
          <div class="player-stat">
            <small>${translations[currentLang].playerAge}</small>
            <strong>${player.age}</strong>
          </div>
          <div class="player-stat">
            <small>${translations[currentLang].playerPosition}</small>
            <strong>${player.position[currentLang]}</strong>
          </div>
          <div class="player-stat">
            <small>${translations[currentLang].playerJoined}</small>
            <strong>${player.joined}</strong>
          </div>
        </div>
      </div>
    `;

    squadList.appendChild(card);
  });
}

function initLangButtons() {
  const buttons = document.querySelectorAll(".lang-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      applyTranslations();
    });
  });
}

function initBurgerMenu() {
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  burgerBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
    });
  });
}

function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  elements.forEach((element) => observer.observe(element));
}

function initModalEvents() {
  modalClose.addEventListener("click", closeNewsModal);
  modalBackdrop.addEventListener("click", closeNewsModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNewsModal();
    }
  });
}

function initYear() {
  document.getElementById("currentYear").textContent = new Date().getFullYear();
}

function init() {
  initLangButtons();
  initBurgerMenu();
  initRevealAnimations();
  initModalEvents();
  initYear();
  applyTranslations();
}

init();

/*
  ============================
  КАК ДОБАВЛЯТЬ НОВОСТИ
  ============================
  В массив newsData добавляешь новый объект:
  {
    id: 4,
    image: "img/news/news4.jpg",
    date: "20.04.2026",
    title: { az: "...", ru: "...", en: "..." },
    shortText: { az: "...", ru: "...", en: "..." },
    fullText: { az: "...", ru: "...", en: "..." }
  }

  ============================
  КАК МЕНЯТЬ ТАБЛИЦУ
  ============================
  В массиве teamsData меняешь points.
  Таблица сама отсортируется по очкам.

  ============================
  КАК ДОБАВЛЯТЬ ИГРОКОВ
  ============================
  В массив squadData добавляешь:
  {
    name: "Имя",
    number: 7,
    age: 23,
    position: {
      az: "Hücumçu",
      ru: "Нападающий",
      en: "Forward"
    },
    photo: "img/players/player1.png"
  }
*/