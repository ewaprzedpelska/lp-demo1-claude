// All on-screen copy lives here (BRIEF.md section 9). Components never hard-code Polish text.
// Items marked DRAFT are placeholders the team has not confirmed yet.

/** DRAFT: the product has no name yet. */
export const PRODUCT_NAME = 'Nitka';

/** DRAFT: counter under the Customer Journey ("może?" on the board). */
export const SHOW_COUNTER = false;

/** DRAFT: interview codes are not assigned yet; shown as a visible placeholder. */
export const INTERVIEW_CODE_PLACEHOLDER = 'kod wywiadu';

export type Quoted = { text: string; quote: string; code?: string };

export const global = {
  valueLine:
    'Pomagamy rodzicom, którzy wychowują dziecko w dwóch domach, przestać pamiętać za dwoje.',
  // DRAFT: UI labels not defined in BRIEF section 9 (navigation and helper text).
  skipToContent: 'Przejdź do treści',
  footnotesLabel: 'Przypisy',
};

export const hero = {
  // Headline candidates (all on the board). DRAFT: choice to be confirmed in PLAN.md.
  headlineOptions: [
    'Jedna głowa to za mało na dwa domy.',
    'Przestań pamiętać za dwoje.',
    'Lżejsza głowa, dwa spokojniejsze domy.',
  ],
  headline: 'Jedna głowa to za mało na dwa domy.',
  supporting: 'Cztery kanały, cztery miejsca, trzy przypomnienia, jedna głowa.',
  problemLabel: 'Problem',
  problem:
    'Rodzice po rozstaniu mają problem z planowaniem codziennej opieki nad dzieckiem, co w atmosferze konfliktu i chaosie organizacyjnym prowadzi do frustracji i utrudnia utrzymanie dobrostanu dziecka.',
  // Labels on the threads, taken from hero-lab.html "Nitki".
  threadLabels: [
    'SMS',
    'WhatsApp',
    'e-mail',
    'Librus',
    'Excel z wydatkami',
    'kalendarz Google',
    'telefon',
    '„zapytaj tatę”',
  ],
  threadsResolvedLabel: 'jedno wspólne miejsce',
  // Speaker notes: never rendered on the page.
  notes: [
    'W 77 procentach orzeczeń sąd mówi: wychowujcie razem. Nie mówi tylko, jak.',
    'Podnieście rękę, jeśli kiedyś wysłaliście tę samą wiadomość drugi lub trzeci raz, bo nie wiedzieliście, czy ktoś ją przeczytał. A teraz wyobraźcie sobie, że to Wasz były partner.',
    'Kto ma w domu lodówkę z karteczkami albo magnesami? A co jeśli lodówki nagle robią się dwie?',
    'Jak myślicie, ile z dziesięciu osób, z którymi rozmawialiśmy, korzysta z aplikacji do wspólnej opieki?',
    'Myśleliśmy, że projektujemy aplikację dla rodziców, którzy się kłócą. Wywiady pokazały, że często problemem nie jest kłótnia, tylko to, że jedna osoba pamięta za dwoje.',
    'Ile kart macie teraz otwartych w przeglądarce? U Idy w głowie jest ich czterdzieści.',
  ],
};

export const whoWeTalkedTo = {
  title: 'Z kim rozmawialiśmy',
  text: '10 osób: 6 mam i 4 ojców. Co najmniej pół roku po rozstaniu, dziecko do 18 lat. 8 osób z dużych miast, 2 z mniejszych.',
};

export const persona = {
  heading: 'Poznajcie Idę.',
  name: 'Ida Cieślak',
  meta: '41 lat · Gdynia',
  context:
    'Po trudnym rozwodzie opiekuje się dwiema córkami, Zosią (10 lat) i Aliną (8 lat), w opiece naprzemiennej z byłym mężem, tydzień na tydzień. Obie chodzą do szkoły muzycznej. Bardzo angażuje się w wychowanie i stara się ograniczać wpływ sytuacji rodzinnej na dobrostan dzieci.',
  mainQuote:
    'Ja powoli zaczęłam wychodzić na tego rodzica prowadzącego, totalnie zorientowanego we wszystkim.',
  // DRAFT: the team decides.
  note: 'Persona opisuje rolę, nie płeć. Cytaty pochodzą od mam i od ojców.',
  // DRAFT: photos from Ewa's session are not in the repo yet (assets/ is missing).
  photo: {
    available: true, // set to true once public/images/ida.jpg exists
    src: '/images/ida.jpg',
    alt: 'Mama z dwiema córkami w domu',
    missing: 'Tu będzie zdjęcie z sesji Ewy',
  },
  columns: [
    {
      title: 'Cele i motywacje',
      items: [
        {
          text: 'Chce zdjąć z siebie mental overload.',
          quote:
            'Raczej mi się nie zdarza o czymś zapomnieć. Bardziej chodzi o takie obciążenie moje mentalne, że wszystko jest w mojej głowie.',
        },
        {
          text: 'Chce ograniczyć konflikty i kontakt z drugim rodzicem.',
          quote:
            'Ale uważam, że muszę dla dobra dziecka robić to w sposób deeskalacyjny, ale jednocześnie zachować swoje granice.',
        },
        {
          text: 'Nie chce, żeby dzieci odczuwały problemy rodziców i były posłańcami.',
          quote:
            'Do mnie wszystkie informacje wracały przez córkę (…). Wydaje mi się, że powinniśmy to jako rodzice ustalać.',
        },
      ],
    },
    {
      title: 'Punkty bólu',
      items: [
        {
          text: 'Nagłe zmiany i chaos organizacyjny rozbijają jej rytm dnia.',
          quote:
            'Koszmarne awantury z tego tytułu, że on np. nie doczytał czegoś albo coś chciał zmienić last minute i ja musiałam wywalić jakieś plany, nie?',
        },
        {
          text: 'Konflikt między rodzicami pogarsza dobrostan dzieci.',
          quote:
            'Jeżeli dziecko czuje, że coś jest nie tak, czuje, że aura jest taka nieciekawa. To dziecko (…) czuje się zagrożone, nie chce iść do tego drugiego.',
        },
        {
          text: 'Bycie rodzicem od obowiązków psuje jej relację z córkami.',
          quote:
            'Fajnie, że on idzie do ciebie na weekend i jest wesoły, a mama mu się potem kojarzy z dyscypliną, kinderstubą i całą resztą.',
        },
      ],
    },
    {
      title: 'Obawy wobec produktu',
      items: [
        {
          text: 'Zbyt skomplikowane narzędzie doda obowiązków.',
          quote: 'Miałam wrażenie, że to jest też too much, że nie chciałoby mi się.',
        },
        {
          text: 'Aplikacja może posłużyć jako dowód albo forma kontroli.',
          quote: 'To dla mnie na przykład byłaby forma kontroli, nie? (…) Inwazyjne, inwazyjne.',
        },
        {
          text: 'Drugi rodzic nie będzie z niej korzystał.',
          quote:
            'Myślę, że niechęć by była. (…) No bo to wtedy bardzo ogranicza pole do manipulacji, pole do nadużyć.',
        },
        // DRAFT: the board says three points per column; the team decides whether to keep four.
        {
          text: 'Prywatność danych.',
          quote:
            'Właśnie to, o bezpieczeństwo danych. To chyba budziłoby największą obawę.',
        },
      ],
    },
  ] as { title: string; items: Quoted[] }[],
  fullCard: {
    title: 'Pełna karta persony',
    groups: [
      {
        title: 'Cechy osobowości',
        items: [
          {
            text: 'ma potrzebę jasnych ram i przewidywalności',
            quote:
              'Ja lubię mieć, potrzebuję mieć rzeczy zaplanowane. (…) Ja lubię mieć rzeczy nazwane formalnie, lubię działać, mieć plan i tak dalej, on zupełnie nie.',
          },
          {
            text: 'stawia komfort dzieci ponad czas dla siebie i odpoczynek',
            quote:
              'Bo ja na początku wzięłam wszystko na siebie, myśląc o tym, wiesz, o tym dobru dziecka, a powinnam trochę zrobić tą zasadę z samolotu, nie? Najpierw maseczka dla siebie, potem dla dziecka.',
          },
          {
            text: 'przeciążona i zmęczona',
            quote:
              '(…) jeszcze w tej całej logistyce tak naprawdę gdzieś tam byłem totalnie wykończony (…)',
          },
          {
            text: 'w sytuacjach konfliktowych odpuszcza dla świętego spokoju',
            quote:
              'No ja odpuściłem, jak zwykle powiedziałem, dobra, tak, niech będzie u Ciebie, nie ma problemu.',
          },
        ],
      },
      {
        title: 'Nawyki',
        items: [
          {
            text: 'planuje z wyprzedzeniem',
            quote:
              'W niedzielę siadam z kalendarzem i muszę wiedzieć, czy mam outlook na tydzień, nie? (…) Jeśli chodzi o takie weekendy typu grubsze rzeczy, to zazwyczaj planujemy z widokiem miesięcznym.',
          },
          {
            text: 'z konieczności przejmuje rolę wiodącego rodzica',
            quote:
              'I ponieważ ten paradygmat się różni między nami bardzo mocno, on jest absolutnym minimalistą, to ja bardzo często siłą rzeczy biorę na siebie planowanie wszystkiego.',
          },
          {
            text: 'jest rodzinnym orkiestratorem i księgową',
            quote: 'Tak, mam Excela. (…) Rozliczenie maj, rozliczenie kwiecień, rozliczenie wrzesień.',
          },
          {
            text: 'pracuje nad sobą i szuka wsparcia specjalistów',
            quote:
              '(…) ja byłem na terapii. W trakcie rozstania i po rozstaniu byłem na terapii, gdzie uczyłem się też asertywności i stawiania granic i komunikowania ich nieagresywnie.',
          },
        ],
      },
      {
        title: 'Oczekiwania wobec produktu',
        items: [
          {
            text: 'podział obowiązków bez pilnowania drugiego rodzica',
            quote:
              'Kalendarz wspólny dotyczący dzieci z opcją przypisywania odpowiedzialności za poszczególne zadania. (…) A tak jakby było w aplikacji zaznaczone: zrobiłem, to byłoby łatwiej.',
          },
          {
            text: 'mniej narzędzi, wszystkie ważne informacje w jednym miejscu',
            quote: 'Bo masz w jednym miejscu i te bile, i to, gdzie w kalendarzu co się dzieje (…)',
          },
          {
            text: 'prosta i bezpieczna komunikacja',
            quote:
              '(…) takie narzędzie ściągające cały wkład emocjonalny, który jest, a tylko zostawiający clue. No to w tym momencie jest to bardzo wygodne.',
          },
        ],
      },
    ] as { title: string; items: Quoted[] }[],
  },
  empathy: {
    title: 'Mapa empatii: co Ida mówi, myśli, robi i czuje',
    groups: [
      {
        title: 'Mówi',
        items: [
          'Dobro dziecka jest tu i zawsze było dla mnie priorytetem.',
          '99,9% jest po mojej stronie.',
          'Chcę mieć trochę święty spokój, (ale) chcę (też), żeby było wszystko ogarnięte.',
          'Ja mam dosyć przypominania o wszystkim i kontrolowania tego.',
          'Czy lubię być księgową co miesiąc? No nie.',
        ],
      },
      {
        title: 'Myśli',
        items: [
          'Czy odpuścić i przestać myśleć za niego?',
          'Jak ja tego nie zrobię, to nikt tego nie zrobi.',
          'Muszę mieć to na piśmie, bo nigdy nic nie wiadomo.',
          'Chciałabym zapewnić moim dzieciom komfort i stabilność.',
        ],
      },
      {
        title: 'Robi',
        items: [
          'Bierze sprawy na siebie, bo tak jest szybciej i pewniej.',
          'Prowadzi kilka kalendarzy i Excela z wydatkami.',
          'Dzwoni, żeby ustalić zmiany, i wysyła przypomnienia.',
          'Zachowuje wiadomości i robi screeny.',
        ],
      },
      {
        title: 'Czuje',
        items: [
          'Stres, irytację, wyczerpanie i brak przestrzeni dla siebie.',
          'Spokój i satysfakcję, gdy harmonogram jest jasny i przestrzegany.',
          'Poczucie niesprawiedliwości, osamotnienie i brak doceniania.',
          'Lęk, że dzieci będą niezaopiekowane u drugiego rodzica.',
        ],
      },
      {
        title: 'Cele',
        items: [
          'Wszystkie ustalenia o dzieciach w jednym miejscu.',
          'Jasny plan, spokojna komunikacja i równy podział odpowiedzialności.',
          'Zdjęcie nadmiaru obowiązków i odzyskanie przestrzeni dla siebie i dzieci.',
        ],
      },
    ],
  },
};

export type Stage = {
  title: string;
  does: string;
  emotion: string;
  /** Emotion value for the string curve, from the board: -1 worst, +1 best. */
  value: number;
  tools: string[];
  quote: string;
  pain: string;
  want: string;
  chance: string;
};

export const journey = {
  heading: 'Jeden tydzień Idy.',
  scenarioLabel: 'Scenariusz',
  scenario:
    'Szkoła zmienia terminy koncertów, a przed koncertem pękają skrzypce. Ida musi uzgodnić z tatą logistykę, naprawę i podział kosztów.',
  goalLabel: 'Cel',
  goal: 'Ustalić z tatą wszystko, co dotyczy koncertów i naprawy, bez kłótni i bez ciągłego przypominania.',
  // DRAFT: row labels for the expanded stage and full map (not specified verbatim in BRIEF 9.4).
  labels: {
    does: 'Ida',
    emotion: 'Emocja',
    tools: 'Narzędzia',
    quote: 'Cytat',
    pain: 'Problem',
    want: 'Chcę…',
    chance: 'Szansa',
    stage: 'Etap',
    close: 'Zamknij',
  },
  stages: [
    {
      title: 'Zmiana terminu',
      does: 'Wieczorem przychodzi mail ze szkoły. Ida wpisuje oba koncerty do kalendarza i wysyła tacie zrzut ekranu na WhatsAppie.',
      emotion: 'Zaniepokojona',
      value: -0.2,
      tools: ['mail ze szkoły', 'kalendarz Google', 'zrzut ekranu', 'WhatsApp'],
      quote:
        'Bardziej chodzi o takie obciążenie moje mentalne, że wszystko jest w mojej głowie.',
      pain: 'Informacje ze szkoły trafiają do jednego rodzica, który musi przekazywać je dalej.',
      want: 'Chcę, żeby tata dowiedział się o zmianie tak samo szybko jak ja, bez dzwonienia do niego.',
      chance:
        'Tata wie o zmianie w tym samym momencie co Ida. Oboje widzą ją we wspólnym kalendarzu z podziałem opieki.',
    },
    {
      title: 'Cisza i przypominanie',
      does: 'Od 2. do 6. dnia tata nie odpowiada. Ida przypomina SMS-em, zrzutem ekranu i mailem, aż dostaje krótkie „ok”.',
      emotion: 'Niepewna i zirytowana',
      value: -0.5,
      tools: ['SMS', 'mail', 'WhatsApp', 'dziecko jako pośrednik'],
      quote:
        'Napisałam to w SMS-ie, żeby spojrzał na Librusa, nie spojrzał na tego Librusa, wysłałam screena z tego Librusa, MMS-em. Napisałam w mailu.',
      pain: 'Nie wiadomo, czy brak odpowiedzi oznacza zgodę.',
      want: 'Chcę mieć pewność, że przeczytał i się zgodził, i nie robić z dziecka posłańca.',
      chance:
        'Jasne potwierdzenie zamiast domysłów. Jeśli drugi rodzic nie odpowiada, aplikacja sama mu przypomina.',
    },
    {
      title: 'Pęknięte skrzypce',
      does: 'W drugim tygodniu pękają struna i mostek. Ida szuka lutnika, a tata zawozi skrzypce do pracowni.',
      emotion: 'Zmęczona i przytłoczona',
      value: -0.55,
      tools: ['wyszukiwarka', 'WhatsApp', 'telefon'],
      quote: 'Nikt nie lubi chyba dziesięciu komunikatorów i powiadomień z dziesięciu miejsc.',
      pain: 'Nie wiadomo, kto się tym zajmie, więc trzeba dopytywać.',
      want: 'Chcę od razu ustalić, kto zawozi skrzypce i kto płaci za naprawę.',
      chance:
        'Każde zadanie ma jedną osobę odpowiedzialną i termin. Drugi rodzic akceptuje je jednym kliknięciem.',
    },
    {
      title: 'Zgrzyt przed koncertem',
      does: 'Trzy dni przed koncertem tata pyta, gdzie są skrzypce. Wybucha kłótnia o podział zadań i Ida w końcu sama je odbiera.',
      emotion: 'Zła i bezradna. To najgorszy moment całej historii.',
      value: -1,
      tools: ['WhatsApp', 'telefon'],
      quote: 'Żeby mieć święty spokój, że jeszcze mam się z kimś dogadywać, sama to zrobię.',
      pain: 'Drugi rodzic nie doczytał ustaleń, a wiadomości są pełne emocji.',
      want: 'Chcę dogadać się bez kłótni i mieć ustalenia zapisane w jednym miejscu.',
      chance:
        'Zadanie przydziela się raz, a lista zadań jest widoczna dla obojga. Asystent pomaga pisać spokojniej.',
    },
    {
      title: 'Koncerty',
      does: 'Obie córki grają na koncertach. Rodzice wysyłają sobie zdjęcia.',
      emotion: 'Ulga i duma. To jedyny moment na plus w całej historii.',
      value: 0.9,
      tools: ['aparat w telefonie', 'WhatsApp'],
      quote: 'Dwójka moich dzieci chodzi do szkoły muzycznej.',
      pain: 'Brak, to etap pozytywny.',
      want: 'Chcę podzielić się tymi chwilami z drugim rodzicem.',
      chance:
        'Wspólne miejsce na zdjęcia i dobre momenty z życia dzieci, nie tylko na ustalenia i rozliczenia.',
    },
    {
      title: 'Rozliczenie',
      does: 'Ida wpisuje koszt naprawy do wspólnego dokumentu i dzieli go na pół. Zwrot przychodzi po około dwóch tygodniach, bez tytułu przelewu.',
      emotion: 'Zmęczenie i stres przy rozliczeniu',
      value: -0.25,
      tools: ['wspólny dokument z wydatkami', 'aplikacja bankowa'],
      quote: 'Czy lubię być księgową co miesiąc? No nie. Wkurza mnie to.',
      pain: 'Rozliczenia trzeba prowadzić ręcznie, a przelewy bez tytułu trzeba sprawdzać.',
      want: 'Chcę szybko zamknąć temat i mieć pewność, że wszystko jest rozliczone.',
      chance:
        'Wydatek jest zatwierdzony jeszcze przed naprawą, z ustalonym udziałem każdego rodzica. O zwrocie przypomina aplikacja.',
    },
  ] as Stage[],
  fullMapLink: 'Zobacz całą Customer Journey Map',
  // DRAFT, behind SHOW_COUNTER.
  counter: [
    '4 kanały kontaktu z tatą',
    '4 miejsca z ustaleniami',
    '3 przypomnienia o jednym koncercie',
    '1 głowa, która trzyma wszystko',
  ],
};

export const notAlone = {
  // DRAFT
  heading: 'Ida nie jest wyjątkiem.',
  tiles: [
    {
      label: 'Skala problemu',
      number: '70 tys. rodziców rocznie i 54 tys. dzieci',
      text: '60,7 tys. rozwodów w 2025 r.¹ i ok. 32 tys. w I połowie 2026 r.² Średni wiek rozwodzących się to 44 lata u mężczyzn i niespełna 42 lata u kobiet, czyli pokolenie dobrze zaznajomione z technologią.¹ 35 tys. małżeństw i 54 tys. małoletnich dzieci objęły w 2025 r. sądowe rozstrzygnięcia o opiece.¹ W 2025 r. poza małżeństwem urodziło się 32,6% dzieci w polskich miastach (na wsi 22,4%). Rozstania tych par nie trafiają do statystyk rozwodowych, co realnie powiększa grupę docelową.¹',
    },
    {
      label: 'Potrzeba planowania opieki',
      number: '77% orzeczeń o wspólnym wychowywaniu',
      text: 'Blisko 77% decyzji sądowych w 2025 r. dotyczyło wspólnego wychowywania dzieci przez oboje rozwiedzionych rodziców.¹ Piecza naprzemienna staje się coraz częściej praktykowaną formą opieki po rozstaniu.³',
    },
    {
      label: 'Konflikt rodziców',
      number: '60% rozwodów przez niezgodność charakterów',
      text: 'Blisko 60% rozwodów w 2025 r. ma jako przyczynę niezgodność charakterów, co wskazuje na trudności komunikacyjne między rodzicami.¹ W badaniu australijskim 82% rodziców po rozstaniu doświadczyło nadużyć w komunikacji w ciągu ostatnich 6 miesięcy.⁴',
    },
    {
      label: 'Dobro dziecka',
      number: 'O dobrostanie dzieci decyduje poziom konfliktu między rodzicami, a nie sam rozwód.',
      statement: true,
      text: 'Od 75 do 80% dzieci po około dwuletnim okresie adaptacji nie ma długofalowych problemów, bo o ich dobrostanie decyduje poziom konfliktu i jakość komunikacji między rodzicami.⁵',
    },
  ] as { label: string; number: string; text: string; statement?: boolean }[],
  targetTitle: 'Grupa docelowa',
  target: [
    'Rodzice lub opiekunowie, którzy nie są w ekstremalnym konflikcie po rozstaniu, ale mają problemy komunikacyjne.',
    // DRAFT: 16 or 18, the team decides.
    'Sprawują opiekę nad co najmniej jednym dzieckiem do 16 lat.',
    'Projektujemy dla ról, nie dla płci: dla rodzica, który organizuje, i dla tego, który ma dołączyć.',
    'Najbardziej potrzebują nas w pierwszych latach po rozstaniu i przy dużych zmianach w rodzinie, takich jak nowy partner czy przeprowadzka.',
  ],
  benchmarkTitle: 'Ida nie zna dobrych aplikacji',
  benchmark: [
    'Zagraniczne, np. OurFamilyWizard i TalkingParents: po angielsku, w większości płatne, mocno nastawione na dokumentowanie pod sąd.',
    // DRAFT: add the source to the bibliography.
    'Mediatorzy w australijskim badaniu oceniali takie aplikacje od „słabo” do „przeciętnie”.',
    // DRAFT: add the source.
    'Polska Coparentes: w becie od października 2026.',
  ],
  gap: 'Luka: po polsku, od codzienności, a nie od sądu, i dla obojga rodziców.',
};

export type Feature = { stage: string; name: string; micro: string; tool: { letter: string; label: string } };

export const help = {
  // DRAFT
  hmw: 'Jak moglibyśmy sprawić, żeby rodzic, który organizuje opiekę w dwóch domach, przestał pamiętać za dwoje?',
  concept:
    'Aplikacja to jedno wspólne miejsce, w którym Ida i tata widzą to samo w tym samym momencie. Zmiana terminu ze szkoły trafia raz do wspólnego kalendarza i od razu powiadamia drugiego rodzica. Zamiast ciszy jest jasny status wiadomości: przeczytane, potwierdzone albo wymaga odpowiedzi. Przypomina aplikacja, a nie Ida. Każde zadanie, na przykład zawiezienie skrzypiec do lutnika, ma jedną osobę odpowiedzialną i termin. Wydatek rodzice zatwierdzają przed naprawą, od razu z podziałem kosztów, a o zwrocie przypomina aplikacja. Trudne sprawy można załatwić bez kolejnej kłótni, bo wiadomości przechodzą przez filtr tonu.',
  conceptClosing:
    'Nie dokładamy Idzie kolejnego miejsca do pilnowania. Zastępujemy cztery, w których dziś leżą ustalenia.',
  features: [
    { stage: 'Etap 1', name: 'Kalendarz', micro: 'Szkoła przesunęła koncert. Dodajesz raz, tata widzi od razu.', tool: { letter: 'G', label: 'Gmail / kalendarz' } },
    { stage: 'Etap 2', name: 'Wiadomość ze statusem', micro: 'Tata potwierdził: odbiera młodszą przed koncertem.', tool: { letter: 'S', label: 'SMS' } },
    { stage: 'Etap 3', name: 'Zadanie', micro: 'Zawieźć skrzypce do lutnika. Odpowiada: tata. Termin: czwartek.', tool: { letter: 'T', label: 'telefon / wyszukiwarka' } },
    { stage: 'Etap 4', name: 'Filtr tonu', micro: 'Ta wiadomość może zabrzmieć ostro. Chcesz ją napisać spokojniej?', tool: { letter: 'W', label: 'WhatsApp' } },
    { stage: 'Etap 5', name: 'Nasze dziecko', micro: 'Dzielimy się zdjęciami z koncertu.', tool: { letter: 'A', label: 'aparat' } },
    { stage: 'Etap 6', name: 'Wydatki i rozliczenia', micro: 'Naprawa skrzypiec, po połowie. Akceptujesz?', tool: { letter: 'X', label: 'Excel / bank' } },
  ] as Feature[],
  vision: 'Nasz cel: mieścimy wszystko w jednym pudełku.',
  beforeAfter: [
    { before: '4 kanały kontaktu z tatą', after: '1' },
    { before: '4 miejsca z ustaleniami', after: '1' },
    { before: '3 przypomnienia o jednym koncercie', after: 'przypomina aplikacja' },
    { before: '1 osoba, która trzyma wszystko w głowie', after: '2' },
  ],
  fearsTitle: 'Jak odpowiadamy na obawy',
  fears: [
    'Bez nadzoru: statusy i przypomnienia działają tylko za zgodą obojga rodziców.',
    'Bezpieczne dane dziecka: to pierwsza obawa, o której mówili rodzice.',
    'Mniej pracy, a nie nowe obowiązki: jedna aplikacja zamiast wielu narzędzi.',
  ],
  laterTitle: 'W kolejnych wersjach*',
  later:
    'odczytywanie kosztów ze zdjęcia paragonu, podgląd planu lekcji, teczka dziecka, godziny komunikacji, prostszy panel dla osób, które chcą mniej funkcji, ograniczony dostęp dla babci lub niani.',
  laterFootnote: '*Docelowo także rodziny patchworkowe i opieka nad seniorami.',
};

export const hypotheses = {
  heading: 'Z czym ruszamy jutro?',
  subheading: 'Co musi być prawdą, żeby to zadziałało.',
  howLabel: 'Jak to sprawdzimy',
  items: [
    {
      text: 'Rodzice w konflikcie są gotowi na to, żeby korzystać ze wspólnego narzędzia.',
      // DRAFT
      how: 'Pokażemy prototyp rodzicom po obu stronach i sprawdzimy, ilu z nich zaprosiłoby drugiego rodzica.',
    },
    {
      text: 'Aplikacja zmniejszy pracę Idy, zamiast dołożyć jej nowe miejsce do wypełniania.',
      how: 'Porównamy liczbę kroków i czas przy zmianie terminu dziś i w prototypie.',
    },
    {
      text: 'Rodzic nie wgra wrażliwych danych do nowej aplikacji bez zapewnienia o bezpieczeństwie danych.',
      how: 'Przetestujemy dwie wersje pierwszego ekranu: z informacją o ochronie danych i bez niej.',
    },
    {
      text: 'Drugi rodzic będzie korzystał z aplikacji tylko wtedy, gdy da mu wartość ponad to, co oferują darmowe narzędzia, i będzie miała prosty interfejs.',
      how: 'Damy prototyp rodzicom w roli dołączającego i sprawdzimy, co zrobią w pierwszych pięciu minutach.',
    },
  ],
};

export const sources = {
  heading: 'Skąd to wiemy?',
  // DRAFT
  wink: 'Nie wierzycie, że w 77% orzeczeń sąd każe wychowywać razem? Tu są nasze źródła.',
  // DRAFT URLs
  links: [
    { label: 'Screener', href: '#' },
    { label: 'Matryca źródeł', href: '#' },
    { label: 'Zanonimizowane podsumowanie wywiadów', href: '#' },
    { label: 'Bibliografia', href: '#bibliografia' },
  ],
  teamTitle: 'Zespół',
  // DRAFT: confirm names and roles.
  team: [
    'Ewa Przedpełska: rynek, konkurencja i alternatywy',
    'Sylwester: twarde dane, GUS i sądy',
    'Zuza: głos użytkowników, rekrutacja i scenariusz wywiadu',
  ],
  bibliographyTitle: 'Źródła',
  bibliography: [
    'GUS. (2026). Sytuacja demograficzna Polski do 2025 r. https://publikacje.new.stat.gov.pl/portal-publikacje/sytuacja-demograficzna-polski-do-2025-r (dostęp 13.11.2026).',
    'GUS. (2026). Ludność. Stan i struktura ludności oraz ruch naturalny w przekroju terytorialnym w 2026 r. Stan w dniu 30 czerwca. https://publikacje.new.stat.gov.pl/portal-publikacje/ludnosc-stan-i-struktura-ludnosci-oraz-ruch-naturalny-w-przekroju-terytorialnym-w-2026-r-stan-w-dniu-30-czerwca (dostęp 13.11.2026).',
    'Sikorska, M., Gawrońska, M. (2025). Piecza naprzemienna w Polsce. Diagnoza i rekomendacje dla polityk publicznych [Raport]. Uniwersytet Warszawski.',
    'Relationships Australia Victoria. (2024). The use and misuse of communication technologies among separated clients [Podsumowanie badań]. Pełna publikacja: Heard, G. i in. (2024). Journal of Social Welfare & Family Law, 46(3).',
    'Jezierski, K., Rostek, I. (2019). Wspólne wychowanie po rozwodzie jako wyzwanie współczesności. Horyzonty Wychowania, 18(48), 23-32.',
  ],
};

export const closing = {
  // DRAFT: candidates from the board; pick one in PLAN.md.
  headlineOptions: ['Przestań pamiętać za dwoje.', 'Jedno miejsce. Dwie spokojne głowy.'],
  headline: 'Jedno miejsce. Dwie spokojne głowy.',
  teamNames: 'Ewa · Zuza · Sylwester',
};
