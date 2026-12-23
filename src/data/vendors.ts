import type { Locale } from '../i18n/config';
import type { VendorCategory, VendorRegion } from '../i18n/vendorTranslations';

export type Localized = Record<Locale, string>;

export type Vendor = {
  slug: string;
  name: string;
  category: VendorCategory;
  region: VendorRegion;
  location: string;
  season: Localized;
  summary: Localized;
  description: Localized;
  highlights: Record<Locale, string[]>;
  image: string;
  gallery: string[];
  status: 'example' | 'partner' | 'featured';
  website?: string;
  whatsapp?: string;
};

const text = (en: string, sq: string, fr: string, it: string, de: string, ru: string, he: string): Localized =>
  ({ en, sq, fr, it, de, ru, he });

const bullets = (en: string[], sq: string[], fr: string[], it: string[], de: string[], ru: string[], he: string[]) =>
  ({ en, sq, fr, it, de, ru, he });

export const vendors: Vendor[] = [
  {
    slug: 'hotel-6milje-sarande',
    name: 'Hotel 6milje Sarandë',
    category: 'hotel',
    region: 'sarande',
    location: 'Sarandë',
    status: 'example',
    image: '/images/sarande.jpg',
    gallery: ['/images/sarande.jpg', '/images/sarande-mirror-beach.jpg', '/images/spille-beach.jpg'],
    season: text('May – October', 'Maj – Tetor', 'Mai – Octobre', 'Maggio – Ottobre', 'Mai – Oktober', 'Май – Октябрь', 'מאי – אוקטובר'),
    summary: text(
      'A coastal base in Sarandë for exploring the Ionian Riviera.',
      'Një bazë bregdetare në Sarandë për të eksploruar Rivierën Joniane.',
      'Une base côtière à Sarandë pour explorer la Riviera ionienne.',
      'Una base sul mare a Sarandë per esplorare la Riviera ionica.',
      'Ein Küstenstandort in Sarandë für die ionische Riviera.',
      'Приморская база в Саранде для исследования Ионической Ривьеры.',
      'בסיס חוף בסרנדה לגילוי הריביירה היונית.'
    ),
    description: text(
      'Set on the Sarandë waterfront, this partner profile is designed to showcase the hotel with original drone, FPV and Sony A7 V photography, direct booking links and visibility in seven languages. Final details and media will be confirmed together with the hotel before publication.',
      'I vendosur në bregdetin e Sarandës, ky profil partner është krijuar për të prezantuar hotelin me fotografi origjinale me dron, FPV dhe Sony A7 V, lidhje direkte rezervimi dhe dukshmëri në shtatë gjuhë. Detajet përfundimtare do të konfirmohen bashkë me hotelin para publikimit.',
      'Situé sur le front de mer de Sarandë, ce profil est conçu pour présenter l’hôtel avec des photos originales drone, FPV et Sony A7 V, des liens de réservation directs et une visibilité en sept langues.',
      'Affacciato sul lungomare di Sarandë, questo profilo è pensato per raccontare l’hotel con fotografie originali drone, FPV e Sony A7 V, link di prenotazione diretti e visibilità in sette lingue.',
      'Direkt an der Promenade von Sarandë: Dieses Partnerprofil zeigt das Hotel mit Original-Drohnen-, FPV- und Sony-A7-V-Aufnahmen, direkten Buchungslinks und Sichtbarkeit in sieben Sprachen.',
      'На набережной Саранды: этот профиль создан для презентации отеля с оригинальными съёмками с дрона, FPV и Sony A7 V, прямыми ссылками бронирования и видимостью на семи языках.',
      'על טיילת סרנדה: פרופיל זה נועד להציג את המלון בצילומי רחפן, FPV ו-Sony A7 V מקוריים, קישורי הזמנה ישירים וחשיפה בשבע שפות.'
    ),
    highlights: bullets(
      ['Waterfront location in Sarandë', 'Easy access to Mirror Beach and Corfu ferries', 'Original Point Albania photography included'],
      ['Vendndodhje në bregdetin e Sarandës', 'Qasje e lehtë te Pasqyra dhe traghetet për Korfuz', 'Fotografi origjinale nga Point Albania'],
      ['Emplacement sur le front de mer', 'Accès facile à Mirror Beach et aux ferries', 'Photographies originales Point Albania'],
      ['Posizione sul lungomare', 'Accesso facile a Mirror Beach e ai traghetti', 'Fotografie originali Point Albania'],
      ['Lage direkt an der Promenade', 'Nah an Mirror Beach und Fähren', 'Originalfotografie von Point Albania'],
      ['Расположение на набережной', 'Близко к Mirror Beach и паромам', 'Оригинальные фото Point Albania'],
      ['מיקום על הטיילת', 'גישה נוחה ל-Mirror Beach ולמעבורות', 'צילום מקורי של Point Albania']
    )
  },
  {
    slug: 'riviera-guesthouse-airbnb',
    name: 'Riviera Guesthouse & Airbnb',
    category: 'guesthouse',
    region: 'sarande',
    location: 'Sarandë & Riviera',
    status: 'example',
    image: '/images/spille-beach.jpg',
    gallery: ['/images/spille-beach.jpg', '/images/sarande-mirror-beach.jpg', '/images/sarande.jpg'],
    season: text('April – October', 'Prill – Tetor', 'Avril – Octobre', 'Aprile – Ottobre', 'April – Oktober', 'Апрель – Октябрь', 'אפריל – אוקטובר'),
    summary: text(
      'Family-run apartments and guesthouses along the southern coast.',
      'Apartamente dhe shtëpi mikpritjeje familjare përgjatë bregdetit jugor.',
      'Appartements et maisons d’hôtes familiaux sur la côte sud.',
      'Appartamenti e guesthouse a conduzione familiare sulla costa sud.',
      'Familiengeführte Apartments und Gästehäuser an der Südküste.',
      'Семейные апартаменты и гостевые дома на южном побережье.',
      'דירות ואכסניות משפחתיות לאורך החוף הדרומי.'
    ),
    description: text(
      'A showcase template for independent hosts and Airbnb properties on the Riviera. We photograph the property, its terrace and the surrounding beaches, then build a multilingual page with direct contact and booking links.',
      'Një model prezantimi për pronarë të pavarur dhe Airbnb në Rivierë. Ne fotografojmë pronën, terasën dhe plazhet përreth, pastaj ndërtojmë një faqe shumëgjuhëshe me lidhje direkte kontakti dhe rezervimi.',
      'Un modèle de fiche pour les hôtes indépendants et Airbnb de la Riviera : photographie du lieu, de la terrasse et des plages, puis page multilingue avec liens directs.',
      'Un modello di scheda per host indipendenti e Airbnb della Riviera: foto della struttura, della terrazza e delle spiagge, poi pagina multilingua con contatti diretti.',
      'Eine Vorlage für unabhängige Gastgeber und Airbnb-Unterkünfte an der Riviera: Fotos der Unterkunft, Terrasse und Strände, danach mehrsprachige Seite mit direkten Links.',
      'Шаблон страницы для частных хозяев и Airbnb на Ривьере: съёмка дома, террасы и пляжей, затем многоязычная страница с прямыми ссылками.',
      'תבנית הצגה למארחים פרטיים ו-Airbnb בריביירה: צילום הנכס, המרפסת והחופים, ואז עמוד רב-לשוני עם קישורי קשר ישירים.'
    ),
    highlights: bullets(
      ['Ideal for hosts and small family properties', 'Direct WhatsApp and booking links', 'Seven-language visibility'],
      ['Ideal për pronarë dhe prone të vogla familjare', 'Lidhje direkte WhatsApp dhe rezervimi', 'Dukshmëri në shtatë gjuhë'],
      ['Idéal pour hôtes et petites structures', 'Liens WhatsApp et réservation directs', 'Visibilité en 7 langues'],
      ['Ideale per host e piccole strutture', 'Link diretti WhatsApp e prenotazione', 'Visibilità in 7 lingue'],
      ['Ideal für Gastgeber und kleine Unterkünfte', 'Direkte WhatsApp- und Buchungslinks', 'Sichtbarkeit in 7 Sprachen'],
      ['Для частных хозяев и небольших объектов', 'Прямые ссылки WhatsApp и бронирования', 'Видимость на 7 языках'],
      ['אידיאלי למארחים ועסקים משפחתיים קטנים', 'קישורי וואטסאפ והזמנה ישירים', 'חשיפה ב־7 שפות']
    )
  },
  {
    slug: 'albania-car-rental-transfers',
    name: 'Albania Car Rental & Transfers',
    category: 'car-rental',
    region: 'tirana',
    location: 'Tirana & nationwide',
    status: 'example',
    image: '/images/peshkopi.jpg',
    gallery: ['/images/peshkopi.jpg', '/images/kukes-winter.jpg', '/images/diber-spring.jpg'],
    season: text('All year', 'Gjithë vitin', 'Toute l’année', 'Tutto l’anno', 'Ganzjährig', 'Круглый год', 'כל השנה'),
    summary: text(
      'Car rental, airport pickup and private drivers for the whole country.',
      'Makina me qira, marrje nga aeroporti dhe shoferë privatë për gjithë vendin.',
      'Location de voiture, accueil aéroport et chauffeurs privés dans tout le pays.',
      'Noleggio auto, transfer aeroporto e autisti privati in tutto il Paese.',
      'Mietwagen, Flughafentransfer und Privatfahrer für das ganze Land.',
      'Аренда авто, трансфер из аэропорта и частные водители по всей стране.',
      'השכרת רכב, איסוף משדה התעופה ונהגים פרטיים בכל הארץ.'
    ),
    description: text(
      'A partner slot for a rental company or private transfer service. Albania’s mountains and eastern regions are best explored with reliable transport; our partner pages make it simple for travelers to reach you directly.',
      'Një vend partner për një agjenci makinash me qira ose shërbim transferi. Malet dhe rajonet lindore të Shqipërisë eksplorohen më mirë me transport të besueshëm, ndërsa faqja jonë e bën të lehtë kontaktin e drejtpërdrejtë.',
      'Un espace partenaire pour une agence de location ou un service de transfert : nos pages facilitent le contact direct avec les voyageurs.',
      'Uno spazio partner per noleggi auto o transfer: le nostre pagine rendono semplice il contatto diretto con i viaggiatori.',
      'Ein Partnerplatz für Autovermietung oder Transfers: Unsere Seiten erleichtern den direkten Kontakt zu Reisenden.',
      'Место для партнёра — прокатной компании или трансферного сервиса: наши страницы упрощают прямой контакт с путешественниками.',
      'מקום לשותף — חברת השכרת רכב או שירות העברות: העמודים שלנו מקלים על קשר ישיר עם מטיילים.'
    ),
    highlights: bullets(
      ['Airport pickup and flexible routes', 'Coverage for Alps, Riviera and East', 'Direct inquiry and WhatsApp button'],
      ['Marrje nga aeroporti dhe rrugë fleksibël', 'Mbulim për Alpet, Rivierën dhe Lindjen', 'Buton kontakti dhe WhatsApp'],
      ['Accueil aéroport et itinéraires flexibles', 'Couverture Alpes, Riviera et Est', 'Bouton WhatsApp et demande directe'],
      ['Transfer aeroporto e percorsi flessibili', 'Copertura Alpi, Riviera ed Est', 'Pulsante WhatsApp e richiesta diretta'],
      ['Flughafenabholung und flexible Routen', 'Alpen, Riviera und Osten abgedeckt', 'Direkte Anfrage und WhatsApp-Button'],
      ['Трансфер из аэропорта и гибкие маршруты', 'Альпы, Ривьера и восток', 'Кнопка запроса и WhatsApp'],
      ['איסוף משדה התעופה ומסלולים גמישים', 'כיסוי האלפים, הריביירה והמזרח', 'כפתור פנייה ווואטסאפ']
    )
  },
  {
    slug: 'alps-private-guide',
    name: 'Albanian Alps Private Guide',
    category: 'private-guide',
    region: 'alps',
    location: 'Theth · Valbonë · Vermosh',
    status: 'example',
    image: '/images/theth-spring.jpg',
    gallery: ['/images/theth-spring.jpg', '/images/vermosh.jpg', '/images/selce-vermosh-spring.jpg'],
    season: text('May – October', 'Maj – Tetor', 'Mai – Octobre', 'Maggio – Ottobre', 'Mai – Oktober', 'Май – Октябрь', 'מאי – אוקטובר'),
    summary: text(
      'Local hiking guides for Theth, Valbonë, Vermosh and the Peaks of the Balkans.',
      'Guida lokale shëtitjesh për Thethin, Valbonën, Vermoshin dhe Majat e Ballkanit.',
      'Guides de randonnée locaux pour Theth, Valbonë, Vermosh et les Sommets des Balkans.',
      'Guide escursionistiche locali per Theth, Valbonë, Vermosh e i Picchi dei Balcani.',
      'Lokale Wanderführer für Theth, Valbonë, Vermosh und die Gipfel des Balkans.',
      'Местные гиды для Тети, Валбоны, Вермоша и «Вершин Балкан».',
      'מדריכי טיולים מקומיים לתת, ולבונה, ורמוש ו«פסגות הבלקן».'
    ),
    description: text(
      'A profile for certified local guides and small trekking operators. Show your routes, mountain knowledge and safety standards with real photography from the Alps, and let travelers contact you directly in seven languages.',
      'Një profil për guida të çertifikuara lokale dhe operatorë të vegjël trekking. Prezantoni rrugët, njohurinë malore dhe standardet e sigurisë me fotografi reale nga Alpet.',
      'Une fiche pour guides locaux certifiés et petits opérateurs de trekking : montrez vos itinéraires et votre connaissance des montagnes avec de vraies photos.',
      'Una scheda per guide locali certificate e piccoli operatori trekking: raccontate percorsi e sicurezza con foto reali delle Alpi.',
      'Ein Profil für zertifizierte lokale Guides und kleine Trekking-Anbieter: Routen, Bergkenntnis und Sicherheit mit echten Alpenfotos.',
      'Профиль для сертифицированных местных гидов и небольших trekking-операторов: маршруты, знание гор и безопасность с реальными фото.',
      'פרופיל למדריכים מקומיים מוסמכים ומפעילי טרקים קטנים: הציגו מסלולים, ידע הררי ובטיחות עם צילומים אמיתיים.'
    ),
    highlights: bullets(
      ['Routes across Theth, Valbonë and Vermosh', 'Small groups and tailor-made days', 'Local knowledge and winter awareness'],
      ['Rrugë në Theth, Valbonë dhe Vermosh', 'Grupe të vogla dhe ditë të personalizuara', 'Njohuri lokale dhe kujdes dimëror'],
      ['Itinéraires Theth, Valbonë et Vermosh', 'Petits groupes et journées sur mesure', 'Connaissance locale et sécurité hivernale'],
      ['Percorsi Theth, Valbonë e Vermosh', 'Gruppi piccoli e giornate su misura', 'Conoscenza locale e attenzione invernale'],
      ['Routen durch Theth, Valbonë und Vermosh', 'Kleine Gruppen und individuelle Tage', 'Lokalkenntnis und Wintersicherheit'],
      ['Маршруты Тетя, Валбона и Вермош', 'Малые группы и индивидуальные дни', 'Местное знание и зимняя безопасность'],
      ['מסלולים בתת, ולבונה וורמוש', 'קבוצות קטנות וימים מותאמים', 'ידע מקומי ומודעות לחורף']
    )
  },
  {
    slug: 'diber-mountain-kitchen',
    name: 'Dibër Mountain Kitchen',
    category: 'restaurant',
    region: 'north-east',
    location: 'Dibër & Peshkopi',
    status: 'example',
    image: '/images/diber-spring.jpg',
    gallery: ['/images/diber-spring.jpg', '/images/peshkopi.jpg', '/images/ulez-spring.jpg'],
    season: text('All year', 'Gjithë vitin', 'Toute l’année', 'Tutto l’anno', 'Ganzjährig', 'Круглый год', 'כל השנה'),
    summary: text(
      'A place for authentic eastern Albanian food, mountain produce and slow lunches.',
      'Një vend për ushqim autentik lindor shqiptar, produkte malore dhe dreka pa nxitim.',
      'Une table de cuisine authentique de l’Est, produits de montagne et déjeuners sans hâte.',
      'Un luogo di cucina autentica dell’Est, prodotti di montagna e pranzi senza fretta.',
      'Ein Ort für authentische Ostalbanische Küche, Bergprodukte und entspannte Mittagessen.',
      'Место для подлинной восточноалбанской кухни, горных продуктов и неспешных обедов.',
      'מקום לאוכל מזרחי-אלבני אותנטי, תוצרת הררית וארוחות צהריים ברוגע.'
    ),
    description: text(
      'A template for restaurants, cafés and family kitchens outside the main tourist corridors. Point Albania photographs the food, the room and the landscape around it, then connects your listing to travelers looking for real local flavor.',
      'Një model për restorante, kafene dhe kuzhina familjare jashtë rrugëve kryesore turistike. Point Albania fotografon ushqimin, ambientin dhe peisazhin përreth.',
      'Un modèle pour restaurants, cafés et cuisines familiales hors des circuits principaux.',
      'Un modello per ristoranti, caffè e cucine familiari fuori dai circuiti principali.',
      'Eine Vorlage für Restaurants, Cafés und Familienküchen abseits der Hauptrouten.',
      'Шаблон для ресторанов, кафе и семейных кухонь вдали от основных маршрутов.',
      'תבנית למסעדות, בתי קפה ומטבחים משפחתיים מחוץ למסלולים המרכזיים.'
    ),
    highlights: bullets(
      ['Regional dishes and local ingredients', 'Family-run atmosphere', 'Close to Dibër and Peshkopi'],
      ['Gjella rajonale dhe përbërës vendas', 'Atmosferë familjare', 'Pranë Dibrës dhe Peshkopisë'],
      ['Plats régionaux et produits locaux', 'Ambiance familiale', 'Près de Dibër et Peshkopi'],
      ['Piatti regionali e ingredienti locali', 'Atmosfera familiare', 'Vicino a Dibër e Peshkopi'],
      ['Regionale Gerichte und lokale Zutaten', 'Familienatmosphäre', 'Nahe Dibër und Peshkopi'],
      ['Региональные блюда и местные продукты', 'Семейная атмосфера', 'Рядом с Диброй и Пешкопи'],
      ['מנות אזוריות וחומרי גלם מקומיים', 'אווירה משפחתית', 'בקרבת דיבר ופשקופי']
    )
  },
  {
    slug: 'ulez-lake-beach-club',
    name: 'Ulëz Lake Beach Club',
    category: 'beach-club',
    region: 'central',
    location: 'Ulëz',
    status: 'example',
    image: '/images/ulez-spring.jpg',
    gallery: ['/images/ulez-spring.jpg', '/images/diber-spring.jpg', '/images/erseke-spring.jpg'],
    season: text('May – September', 'Maj – Shtator', 'Mai – Septembre', 'Maggio – Settembre', 'Mai – September', 'Май – Сентябрь', 'מאי – ספטמבר'),
    summary: text(
      'Lakeside lounging, swimming and slow summer afternoons in central Albania.',
      'Pushim pranë liqenit, not dhe pasdite verore të qeta në Shqipërinë e Mesme.',
      'Détente au bord du lac, baignade et après-midis d’été en Albanie centrale.',
      'Relax sul lago, nuoto e pomeriggi estivi lenti nell’Albania centrale.',
      'Entspannung am See, Schwimmen und ruhige Sommernachmittage in Zentralalbanien.',
      'Отдых у озера, купание и спокойные летние дни в Центральной Албании.',
      'רגוע על שפת האגם, שחייה ואחרי צהריים קיציים במרכז אלבניה.'
    ),
    description: text(
      'A profile slot for a lake club, beach bar or experience operator. Drone and FPV footage captures the water and surrounding hills, while the page gives visitors hours, season and direct contact details.',
      'Një profil për klub liqeni, bar plazhi apo operator përvojash. Pamjet me dron dhe FPV kapin ujin dhe kodrat përreth, ndërsa faqja jep oraret, sezonin dhe kontaktin direkt.',
      'Une fiche pour club de lac, bar de plage ou opérateur d’expériences, avec vues drone et coordonnées directes.',
      'Una scheda per club sul lago, beach bar o operatore di esperienze, con riprese drone e contatti diretti.',
      'Ein Profil für See-Club, Strandbar oder Erlebnisanbieter mit Drohnenaufnahmen und direkten Kontaktdaten.',
      'Профиль для клуба у озера, пляжного бара или оператора впечатлений с аэросъёмкой и контактами.',
      'פרופיל למועדון אגם, בר חוף או מפעיל חוויות עם צילומי רחפן ופרטי קשר ישירים.'
    ),
    highlights: bullets(
      ['Calm freshwater setting at Ulëz', 'Ideal stop between Tirana and the east', 'Drone and FPV showcase included'],
      ['Mjedis i qetë me ujë të ëmbël në Ulëz', 'Ndalesë ideale mes Tiranës dhe Lindjes', 'Pamje me dron dhe FPV'],
      ['Cadre paisible au bord du lac', 'Étape idéale entre Tirana et l’Est', 'Vues drone et FPV incluses'],
      ['Ambiente tranquillo sul lago', 'Tappa ideale tra Tirana e l’Est', 'Riprese drone e FPV incluse'],
      ['Ruhige Seelage bei Ulëz', 'Idealer Stopp zwischen Tirana und Osten', 'Drohnen- und FPV-Aufnahmen'],
      ['Спокойное место у озера Улёз', 'Удобная остановка между Тираной и востоком', 'Аэросъёмка и FPV'],
      ['סביבה שקטה על שפת אגם אולז', 'עצירת ביניים מושלמת בין טירנה למזרח', 'צילומי רחפן ו-FPV']
    )
  }
];

export function getVendorBySlug(slug: string): Vendor | undefined {
  return vendors.find((v) => v.slug === slug);
}
