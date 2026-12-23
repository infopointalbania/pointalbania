import type { Locale } from './config';

type PhotoMap = {
  sarande: string;
  mirror: string;
  theth: string;
  benje: string;
  vermosh: string;
  selce: string;
  kukesSunset: string;
  kukesWinter: string;
  puke: string;
  peshkopi: string;
  spille: string;
  ulez: string;
  erSeke: string;
  diber: string;
};

const photo: PhotoMap = {
  sarande: '/images/sarande.jpg',
  mirror: '/images/sarande-mirror-beach.jpg',
  theth: '/images/theth-spring.jpg',
  benje: '/images/benje-permet.jpg',
  vermosh: '/images/vermosh.jpg',
  selce: '/images/selce-vermosh-spring.jpg',
  kukesSunset: '/images/kukes-sunset.png',
  kukesWinter: '/images/kukes-winter.jpg',
  puke: '/images/puke-winter.jpg',
  peshkopi: '/images/peshkopi.jpg',
  spille: '/images/spille-beach.jpg',
  ulez: '/images/ulez-spring.jpg',
  erSeke: '/images/erseke-spring.jpg',
  diber: '/images/diber-spring.jpg'
};

type Dict = {
  meta: { title: string; description: string };
  nav: { seeDo: string; plan: string; places: string; about: string; contact: string };
  hero: { kicker: string; title: string; lead: string; ctaPrimary: string; ctaSecondary: string };
  intro: { kicker: string; title: string; text: string };
  categories: { kicker: string; title: string; items: { title: string; text: string; href: string; image: string }[] };
  featured: { kicker: string; title: string; items: { title: string; text: string; image: string; tag: string }[] };
  plan: { kicker: string; title: string; items: { title: string; text: string }[] };
  quote: { text: string; author: string };
  newsletter: { kicker: string; title: string; text: string; placeholder: string; button: string; note: string };
  footer: { tagline: string; explore: string; practical: string; legal: string; rights: string; responsible: string; privacy: string; madeBy: string };
  pages: {
    seeDo: { title: string; lead: string; sections: { title: string; text: string }[] };
    plan: { title: string; lead: string; sections: { title: string; text: string }[] };
    places: { title: string; lead: string; items: { title: string; text: string; image: string; tag: string }[] };
    about: { title: string; lead: string; sections: { title: string; text: string }[] };
    contact: { title: string; lead: string; email: string; whatsapp: string; location: string; note: string };
  };
};

export const translations: Record<Locale, Dict> = {
  en: {
    meta: {
      title: 'Point Albania — A local’s guide to Albania',
      description: 'Discover Albania through original photography, honest local guides and a curated network of hotels, car rentals, private guides and experiences.'
    },
    nav: { seeDo: 'See & Do', plan: 'Plan Your Stay', places: 'Places', about: 'About Albania', contact: 'Contact' },
    hero: {
      kicker: 'Discover Albania',
      title: 'Beyond the postcard.',
      lead: 'Mountains that meet the sea, villages that still keep their rhythm, and a coast you have to see to believe. Point Albania is your local guide — with real photography, practical advice and trusted partners.',
      ctaPrimary: 'Explore places',
      ctaSecondary: 'Plan your stay'
    },
    intro: {
      kicker: 'Why Point Albania',
      title: 'A country best understood slowly.',
      text: 'Every photograph on this site was taken in Albania by our own team, across seasons and regions — from the Albanian Alps to the Riviera, from Berat to Peshkopi. We pair those images with clear, practical information and a hand-picked network of local vendors so your trip feels effortless and genuinely local.'
    },
    categories: {
      kicker: 'Start here',
      title: 'Four ways into Albania',
      items: [
        { title: 'See & Do', text: 'Hiking, beaches, culture, food and the experiences worth making time for.', href: 'see-do', image: photo.theth },
        { title: 'Places', text: 'From Sarandë and Ksamil to Theth, Vermosh, Bënjë and the eastern mountains.', href: 'places', image: photo.mirror },
        { title: 'Plan Your Stay', text: 'When to come, how to move around, and what to know before you go.', href: 'plan-your-stay', image: photo.benje },
        { title: 'Vendors', text: 'Hotels, guesthouses, car rentals and private guides we work with.', href: 'vendors', image: photo.sarande }
      ]
    },
    featured: {
      kicker: 'From our lens',
      title: 'Shot in Albania',
      items: [
        { title: 'Mirror Beach, Sarandë', text: 'Still water and limestone cliffs on the Ionian coast — one of the most photographed corners of the Riviera.', image: photo.mirror, tag: 'Coast · Summer' },
        { title: 'Spring in Theth', text: 'The valley wakes up in April and May, with snow still on the peaks above.', image: photo.theth, tag: 'Alps · Spring' },
        { title: 'Bënjë, Përmet', text: 'Thermal waters, stone bridges and olive groves tucked into a quiet mountain valley.', image: photo.benje, tag: 'Mountains · All season' },
        { title: 'Kukës at sunset', text: 'A lake city framed by mountains, especially beautiful in the quiet winter light.', image: photo.kukesSunset, tag: 'North-East · Winter' }
      ]
    },
    plan: {
      kicker: 'Practical essentials',
      title: 'Everything you need before you go',
      items: [
        { title: 'Best time to visit', text: 'May–June and September–October for hiking and city breaks; July–August for the Riviera; December–February for mountain snow.' },
        { title: 'Getting around', text: 'A rental car gives you the most freedom, especially for the Alps and eastern regions. Private drivers and transfers are easy to arrange through our partners.' },
        { title: 'Where to stay', text: 'Mix coastal stays in Sarandë or Ksamil with mountain guesthouses in Theth, Vermosh or Përmet, and a night in Tirana.' },
        { title: 'Money & connectivity', text: 'Albanian lek (ALL); cards are widely accepted in towns, cash is useful in villages. Local SIM and eSIM are affordable at the airport.' }
      ]
    },
    quote: { text: 'The best way to know Albania is to stay a little longer than you planned.', author: 'Point Albania' },
    newsletter: {
      kicker: 'Stay inspired',
      title: 'Seasonal notes from Albania',
      text: 'Occasional guides, new photography and partner openings — no noise, only useful things.',
      placeholder: 'Your email address',
      button: 'Subscribe',
      note: 'We only use your email for Point Albania updates. Unsubscribe any time.'
    },
    footer: {
      tagline: 'Original photography, local knowledge and trusted partners across Albania.',
      explore: 'Explore',
      practical: 'Practical',
      legal: 'Point Albania',
      rights: '© 2026 Point Albania. All rights reserved.',
      responsible: 'Travel responsibly',
      privacy: 'Privacy & terms',
      madeBy: 'Crafted in Albania · Point Albania'
    },
    pages: {
      seeDo: {
        title: 'See & Do',
        lead: 'A considered collection of things worth your time — coast, mountains, culture and slow afternoons.',
        sections: [
          { title: 'Walk the Albanian Alps', text: 'Theth, Valbonë and Vermosh offer some of the most dramatic hiking in Europe, with guesthouses and marked trails that reward preparation rather than rush.' },
          { title: 'Follow the Riviera', text: 'From Sarandë and Ksamil to the quieter coves around Himarë and Borsh, the Ionian coast changes character every few kilometres.' },
          { title: 'Stone towns & history', text: 'Berat and Gjirokastër, both UNESCO-listed, are living towns of Ottoman houses, castles and family-run restaurants.' },
          { title: 'Spring in the valleys', text: 'Përmet, Bënjë, Ulëz and Dibër are at their best in spring, when waterfalls swell and the hills turn green.' }
        ]
      },
      plan: {
        title: 'Plan Your Stay',
        lead: 'Clear, practical answers to the questions travelers ask us most.',
        sections: [
          { title: 'When to come', text: 'Spring (April–June) and autumn (September–October) are ideal for most of the country. Summer belongs to the coast, winter to the mountains and Tirana’s café culture.' },
          { title: 'Getting here & around', text: 'Tirana International Airport is the main gateway. Renting a car is the easiest way to reach remote areas; our partner network also covers private drivers and transfers.' },
          { title: 'A sample 7-day route', text: 'Tirana (1) → Berat (1) → Sarandë & Riviera (3) → Përmet / Bënjë (1) → Tirana or Theth (1). Adjust to your pace — Albania rewards unhurried travel.' },
          { title: 'Stay connected & safe', text: 'English is widely spoken in tourist areas, and Albania is a welcoming, safe country for independent travelers. Basic travel insurance is always recommended.' }
        ]
      },
      places: {
        title: 'Places',
        lead: 'Real places, photographed across seasons — north to south, coast to mountain.',
        items: [
          { title: 'Sarandë & Mirror Beach', text: 'Ionian blue, waterfront cafés and easy ferry links to Corfu.', image: photo.mirror, tag: 'Riviera' },
          { title: 'Theth', text: 'A glacier-carved valley, the Lock-in Tower and trailheads into the Alps.', image: photo.theth, tag: 'Alps' },
          { title: 'Bënjë & Përmet', text: 'Hot springs, old stone bridges and quiet mountain hospitality.', image: photo.benje, tag: 'South-East' },
          { title: 'Vermosh & Selçë', text: 'Albania’s northernmost village and the springs just below it.', image: photo.selce, tag: 'Alps' },
          { title: 'Kukës', text: 'A lake, three rivers and some of the finest winter light in the country.', image: photo.kukesWinter, tag: 'North-East' },
          { title: 'Spille Beach', text: 'Long, open Adriatic sand between Himarë and the south.', image: photo.spille, tag: 'Coast' },
          { title: 'Ulëz', text: 'A calm lake surrounded by hills, perfect for a slow day off the route.', image: photo.ulez, tag: 'Central' },
          { title: 'Dibër & Peshkopi', text: 'Eastern mountain landscapes, mineral waters and authentic local food.', image: photo.diber, tag: 'East' }
        ]
      },
      about: {
        title: 'About Albania',
        lead: 'A small country with an outsized landscape and a hospitality that stays with you.',
        sections: [
          { title: 'Where Europe meets the Mediterranean', text: 'Albania sits between the Adriatic and Ionian seas, with limestone Alps in the north and sun-warmed valleys in the south. Within a few hours you can move from alpine snow to subtropical coast.' },
          { title: 'A living culture', text: 'Ottoman towns, Illyrian heritage, family-run bakeries and a music and café culture that spills into the streets. The country is best experienced through its people rather than a checklist.' },
          { title: 'Why we built Point Albania', text: 'We know Albania first-hand — its hidden valleys, its seasonal light and the local businesses that deserve to be discovered. Point Albania brings together our own photography, honest travel guidance and a curated network of partners.' },
          { title: 'Our promise', text: 'Original photography, no stock images, no invented listings. Every partner is reviewed before joining, and every place we feature is one we know.' }
        ]
      },
      contact: {
        title: 'Contact',
        lead: 'Questions about a trip, or interested in becoming a partner? Write to us.',
        email: 'info@pointalbania.com',
        whatsapp: '+355 69 000 0000',
        location: 'Albania',
        note: 'For vendor partnerships and free photo & video shoots, visit our For Vendors page.'
      }
    }
  },

  sq: {
    meta: {
      title: 'Point Albania — Guida e një vendasi për Shqipërinë',
      description: 'Zbuloni Shqipërinë përmes fotografive origjinale, guidave lokale dhe një rrjeti të kuruar partnerësh.'
    },
    nav: { seeDo: 'Shiko & Bëj', plan: 'Planifiko qëndrimin', places: 'Vendet', about: 'Rreth Shqipërisë', contact: 'Kontakt' },
    hero: {
      kicker: 'Zbuloni Shqipërinë',
      title: 'Përtej kartolinës.',
      lead: 'Male që takojnë detin, fshatra që ruajnë ritmin e tyre dhe një bregdet që duhet parë për t’u besuar. Point Albania është guida juaj lokale — me fotografi reale, këshilla praktike dhe partnerë të besuar.',
      ctaPrimary: 'Eksploro vendet',
      ctaSecondary: 'Planifiko qëndrimin'
    },
    intro: {
      kicker: 'Pse Point Albania',
      title: 'Një vend që kuptohet më ngadalë.',
      text: 'Çdo fotografi në këtë faqe është xhiruar në Shqipëri nga ekipi ynë, në stinë dhe rajone të ndryshme — nga Alpet deri te Riviera, nga Berati te Peshkopi. I shoqërojmë me informacion të qartë dhe një rrjet partnerësh lokalë të përzgjedhur.'
    },
    categories: {
      kicker: 'Nisni këtu',
      title: 'Katër mënyra për të njohur Shqipërinë',
      items: [
        { title: 'Shiko & Bëj', text: 'Shëtitje, plazhe, kulturë, ushqim dhe përvoja që ia vlen t’u kushtosh kohë.', href: 'see-do', image: photo.theth },
        { title: 'Vendet', text: 'Nga Saranda dhe Ksamil te Thethi, Vermoshi, Bënja dhe malet lindore.', href: 'places', image: photo.mirror },
        { title: 'Planifiko qëndrimin', text: 'Kur të vini, si të lëvizni dhe çfarë të dini para nisjes.', href: 'plan-your-stay', image: photo.benje },
        { title: 'Partnerët', text: 'Hotele, shtëpi mikpritjeje, makina me qira dhe guida private.', href: 'vendors', image: photo.sarande }
      ]
    },
    featured: {
      kicker: 'Nga objektivi ynë',
      title: 'Xhiruar në Shqipëri',
      items: [
        { title: 'Pasqyra, Sarandë', text: 'Ujë i qetë dhe shkëmbinj gëlqerorë në bregdetin Jon — një nga këndet më të bukura të Rivirës.', image: photo.mirror, tag: 'Bregdet · Verë' },
        { title: 'Pranvera në Theth', text: 'Lugina zgjohet në prill dhe maj, me borë ende në majat përreth.', image: photo.theth, tag: 'Alpe · Pranverë' },
        { title: 'Bënjë, Përmet', text: 'Ujëra termale, ura prej guri dhe ullishte në një luginë të qetë malore.', image: photo.benje, tag: 'Male · Gjithë vitin' },
        { title: 'Kukës në perëndim të diellit', text: 'Qytet liqeni i rrethuar nga male, veçanërisht i bukur në dritën e dimrit.', image: photo.kukesSunset, tag: 'Veri-Lindje · Dimër' }
      ]
    },
    plan: {
      kicker: 'Çfarë duhet të dini',
      title: 'Gjithçka para nisjes',
      items: [
        { title: 'Koha më e mirë', text: 'Maj–qershor dhe shtator–tetor për shëtitje dhe qytete; korrik–gusht për Rivierën; dhjetor–shkurt për borën në male.' },
        { title: 'Si të lëvizni', text: 'Makina me qira jep më shumë liri, veçanërisht për Alpet dhe lindjen. Transferet me shofer mund të organizohen përmes partnerëve tanë.' },
        { title: 'Ku të qëndroni', text: 'Kombinojnë qëndrime bregdetare në Sarandë apo Ksamil me shtëpi malore në Theth, Vermosh apo Përmet.' },
        { title: 'Para & lidhje', text: 'Leku shqiptar (ALL); kartat pranohen gjerësisht në qytete, ndërsa para në dorë janë të dobishme në fshatra.' }
      ]
    },
    quote: { text: 'Mënyra më e mirë për të njohur Shqipërinë është të qëndrosh pak më gjatë se sa ke planifikuar.', author: 'Point Albania' },
    newsletter: {
      kicker: 'Qëndroni të frymëzuar',
      title: 'Shënime sezonale nga Shqipëria',
      text: 'Guida të rralla, fotografi të reja dhe hapje partnerësh — vetëm gjëra të dobishme.',
      placeholder: 'Adresa juaj e emailit',
      button: 'Abonohu',
      note: 'Emaili juaj përdoret vetëm për përditësime të Point Albania.'
    },
    footer: {
      tagline: 'Fotografi origjinale, njohuri lokale dhe partnerë të besuar në gjithë Shqipërinë.',
      explore: 'Eksploro', practical: 'Praktike', legal: 'Point Albania',
      rights: '© 2026 Point Albania. Të gjitha të drejtat e rezervuara.',
      responsible: 'Udhëtoni me përgjegjësi', privacy: 'Privatësia & kushtet',
      madeBy: 'Krijuar në Shqipëri · Point Albania'
    },
    pages: {
      seeDo: {
        title: 'Shiko & Bëj', lead: 'Një përzgjedhje e kujdesshme për kohën tuaj — bregdet, male, kulturë dhe pasdite të qeta.',
        sections: [
          { title: 'Ecni në Alpet Shqiptare', text: 'Thethi, Valbona dhe Vermoshi ofrojnë disa nga shtigjet më mbresëlënëse në Evropë, me shtëpi mikpritjeje dhe rrugë të shënuara.' },
          { title: 'Ndiqni Rivirën', text: 'Nga Saranda e Ksamili te gjiret më të qeta të Himarës dhe Borshit, bregdeti ndryshon karakter çdo disa kilometra.' },
          { title: 'Qytete guri & histori', text: 'Berati dhe Gjirokastra, të dyja në listën e UNESCO-s, janë qytete të gjalla me shtëpi osmane, kalaja dhe restorante familjare.' },
          { title: 'Pranvera në lugina', text: 'Përmeti, Bënja, Ulëza dhe Dibra janë në kulmin e tyre në pranverë, kur ujëvarat rriten dhe kodrat gjelbërohen.' }
        ]
      },
      plan: {
        title: 'Planifiko qëndrimin', lead: 'Përgjigje të qarta për pyetjet që na bëhen më shpesh.',
        sections: [
          { title: 'Kur të vini', text: 'Pranvera dhe vjeshta janë ideale për pothuajse gjithë vendin. Vera i përket bregdetit, dimri maleve dhe kulturës së kafeneve të Tiranës.' },
          { title: 'Si të arrini & lëvizni', text: 'Aeroporti Ndërkombëtar i Tiranës është hyrja kryesore. Makina me qira është më e lehta për zonat e largëta; partnerët tanë ofrojnë edhe shoferë privatë.' },
          { title: 'Një rrugë 7-ditore', text: 'Tiranë (1) → Berat (1) → Sarandë & Riviera (3) → Përmet / Bënjë (1) → Tiranë ose Theth (1). Përshtateni me ritmin tuaj.' },
          { title: 'Lidhje & siguri', text: 'Anglishtja flitet gjerësisht në zonat turistike dhe Shqipëria është një vend mikpritës e i sigurt.' }
        ]
      },
      places: {
        title: 'Vendet', lead: 'Vende reale, fotografuar në stinë të ndryshme — nga veriu në jug, nga bregdeti në mal.',
        items: [
          { title: 'Sarandë & Pasqyra', text: 'Kaltërsi joniane, kafene në bregdet dhe lidhje të lehta me Korfuzin.', image: photo.mirror, tag: 'Riviera' },
          { title: 'Thethi', text: 'Luginë akullnajore, Kulla e Ngujimit dhe shtigje drejt Alpeve.', image: photo.theth, tag: 'Alpe' },
          { title: 'Bënjë & Përmet', text: 'Ujëra termale, ura të vjetra guri dhe mikpritje malore.', image: photo.benje, tag: 'Jug-Lindje' },
          { title: 'Vermosh & Selçë', text: 'Fshati më verior i Shqipërisë dhe burimet pak më poshtë tij.', image: photo.selce, tag: 'Alpe' },
          { title: 'Kukës', text: 'Liqen, tre lumenj dhe ndoshta drita më e bukur e dimrit në vend.', image: photo.kukesWinter, tag: 'Veri-Lindje' },
          { title: 'Plazhi i Spilles', text: 'Rërë e gjerë adriatike mes Himarës dhe jugut.', image: photo.spille, tag: 'Bregdet' },
          { title: 'Ulëza', text: 'Liqen i qetë i rrethuar nga kodra, ideal për një ditë pa nxitim.', image: photo.ulez, tag: 'Qendër' },
          { title: 'Dibra & Peshkopia', text: 'Peisazhe malore lindore, ujëra minerale dhe ushqim autentik.', image: photo.diber, tag: 'Lindje' }
        ]
      },
      about: {
        title: 'Rreth Shqipërisë', lead: 'Një vend i vogël me një peisazh të madh dhe një mikpritje që mbetet gjatë.',
        sections: [
          { title: 'Ku takohen Evropa dhe Mesdheu', text: 'Shqipëria shtrihet mes detit Adriatik e Jonian, me Alpe gëlqerore në veri dhe lugina të ngrohta në jug.' },
          { title: 'Një kulturë e gjallë', text: 'Qytete osmane, trashëgimi ilire, furra familjare dhe një kulturë kafeneje që derdhet në rrugë.' },
          { title: 'Pse ndërtuam Point Albania', text: 'E njohim Shqipërinë nga afër — luginat e fshehura, dritën e stinëve dhe bizneset lokale që meritojnë të zbulohen.' },
          { title: 'Premtimi ynë', text: 'Fotografi origjinale, pa imazhe stock dhe pa listime të shpikura. Çdo partner shqyrtohet përpara se të përfshihet.' }
        ]
      },
      contact: {
        title: 'Kontakt', lead: 'Keni pyetje për një udhëtim apo dëshironi të bëheni partner? Na shkruani.',
        email: 'info@pointalbania.com', whatsapp: '+355 69 000 0000', location: 'Shqipëri',
        note: 'Për partneritete dhe shërbim falas foto & video, shikoni faqen Për Partnerët.'
      }
    }
  },

  fr: {
    meta: { title: 'Point Albania — Le guide d’un local pour l’Albanie', description: 'Découvrez l’Albanie par la photographie originale, des guides locaux et un réseau choisi de partenaires.' },
    nav: { seeDo: 'Voir & Faire', plan: 'Préparer son séjour', places: 'Lieux', about: 'À propos de l’Albanie', contact: 'Contact' },
    hero: {
      kicker: 'Découvrir l’Albanie',
      title: 'Au-delà de la carte postale.',
      lead: 'Des montagnes qui touchent la mer, des villages qui gardent leur rythme et une côte à voir pour y croire. Point Albania est votre guide local : photos réelles, conseils pratiques et partenaires de confiance.',
      ctaPrimary: 'Explorer les lieux', ctaSecondary: 'Préparer son séjour'
    },
    intro: { kicker: 'Pourquoi Point Albania', title: 'Un pays à découvrir lentement.', text: 'Chaque photo de ce site a été prise en Albanie par notre équipe, à travers les saisons et les régions — des Alpes à la Riviera, de Berat à Peshkopi.' },
    categories: {
      kicker: 'Par où commencer', title: 'Quatre façons d’entrer en Albanie',
      items: [
        { title: 'Voir & Faire', text: 'Randonnées, plages, culture, gastronomie et expériences à ne pas manquer.', href: 'see-do', image: photo.theth },
        { title: 'Lieux', text: 'De Sarandë et Ksamil à Theth, Vermosh, Bënjë et les montagnes de l’Est.', href: 'places', image: photo.mirror },
        { title: 'Préparer son séjour', text: 'Quand venir, comment se déplacer et quoi savoir avant de partir.', href: 'plan-your-stay', image: photo.benje },
        { title: 'Partenaires', text: 'Hôtels, maisons d’hôtes, locations de voiture et guides privés.', href: 'vendors', image: photo.sarande }
      ]
    },
    featured: {
      kicker: 'Notre objectif', title: 'Photographié en Albanie',
      items: [
        { title: 'Mirror Beach, Sarandë', text: 'Eau calme et falaises calcaires sur la côte ionienne.', image: photo.mirror, tag: 'Côte · Été' },
        { title: 'Printemps à Theth', text: 'La vallée s’éveille en avril et mai, avec encore de la neige sur les sommets.', image: photo.theth, tag: 'Alpes · Printemps' },
        { title: 'Bënjë, Përmet', text: 'Eaux thermales, ponts de pierre et oliveraies dans une vallée paisible.', image: photo.benje, tag: 'Montagnes · Toute l’année' },
        { title: 'Kukës au coucher du soleil', text: 'Une ville-lac encadrée de montagnes, sublime dans la lumière d’hiver.', image: photo.kukesSunset, tag: 'Nord-Est · Hiver' }
      ]
    },
    plan: {
      kicker: 'Essentiels pratiques', title: 'Avant de partir',
      items: [
        { title: 'Meilleure période', text: 'Mai–juin et septembre–octobre pour la randonnée; juillet–août pour la Riviera; décembre–février pour la neige.' },
        { title: 'Se déplacer', text: 'La voiture de location offre la plus grande liberté, surtout pour les Alpes et l’Est. Transferts disponibles via nos partenaires.' },
        { title: 'Où dormir', text: 'Alternez côte à Sarandë ou Ksamil, guesthouses à Theth, Vermosh ou Përmet, et une nuit à Tirana.' },
        { title: 'Argent & réseau', text: 'Lek albanais (ALL); carte largement acceptée en ville, espèces utiles au village.' }
      ]
    },
    quote: { text: 'La meilleure façon de connaître l’Albanie est d’y rester un peu plus longtemps que prévu.', author: 'Point Albania' },
    newsletter: { kicker: 'Restez inspiré', title: 'Notes saisonnières d’Albanie', text: 'Guides occasionnels, nouvelles photos et ouvertures partenaires — sans bruit.', placeholder: 'Votre adresse e-mail', button: 'S’inscrire', note: 'Votre e-mail sert uniquement aux actualités Point Albania.' },
    footer: { tagline: 'Photos originales, connaissance locale et partenaires de confiance en Albanie.', explore: 'Explorer', practical: 'Pratique', legal: 'Point Albania', rights: '© 2026 Point Albania. Tous droits réservés.', responsible: 'Voyager responsablement', privacy: 'Confidentialité & conditions', madeBy: 'Créé en Albanie · Point Albania' },
    pages: {
      seeDo: { title: 'Voir & Faire', lead: 'Une sélection réfléchie : côte, montagnes, culture et après-midis lents.', sections: [
        { title: 'Randonner dans les Alpes albanaises', text: 'Theth, Valbonë et Vermosh offrent certains des plus beaux sentiers d’Europe.' },
        { title: 'Suivre la Riviera', text: 'De Sarandë et Ksamil aux criques plus calmes d’Himarë et Borsh.' },
        { title: 'Villes de pierre & histoire', text: 'Berat et Gjirokastër, classées UNESCO, sont des villes vivantes.' },
        { title: 'Le printemps dans les vallées', text: 'Përmet, Bënjë, Ulëz et Dibër sont à leur apogée au printemps.' }
      ] },
      plan: { title: 'Préparer son séjour', lead: 'Des réponses claires aux questions les plus fréquentes.', sections: [
        { title: 'Quand venir', text: 'Printemps et automne pour le pays entier, été pour la côte, hiver pour les montagnes et Tirana.' },
        { title: 'Venir & se déplacer', text: 'Aéroport international de Tirana; voiture de location ou chauffeur privé via nos partenaires.' },
        { title: 'Itinéraire de 7 jours', text: 'Tirana (1) → Berat (1) → Sarandë & Riviera (3) → Përmet / Bënjë (1) → Tirana ou Theth (1).' },
        { title: 'Sécurité & réseau', text: 'L’anglais est courant dans les zones touristiques; l’Albanie est un pays accueillant et sûr.' }
      ] },
      places: { title: 'Lieux', lead: 'Des lieux réels, photographiés à différentes saisons.', items: [
        { title: 'Sarandë & Mirror Beach', text: 'Eau ionienne, cafés sur le front de mer et ferry pour Corfou.', image: photo.mirror, tag: 'Riviera' },
        { title: 'Theth', text: 'Vallée glaciaire, tour du Verrou et départ de randonnées.', image: photo.theth, tag: 'Alpes' },
        { title: 'Bënjë & Përmet', text: 'Sources chaudes, ponts de pierre et hospitalité montagnarde.', image: photo.benje, tag: 'Sud-Est' },
        { title: 'Vermosh & Selçë', text: 'Le village le plus septentrional et ses sources.', image: photo.selce, tag: 'Alpes' },
        { title: 'Kukës', text: 'Un lac, trois rivières et une lumière d’hiver remarquable.', image: photo.kukesWinter, tag: 'Nord-Est' },
        { title: 'Plage de Spille', text: 'Grand sable adriatique entre Himarë et le sud.', image: photo.spille, tag: 'Côte' },
        { title: 'Ulëz', text: 'Lac paisible entouré de collines.', image: photo.ulez, tag: 'Centre' },
        { title: 'Dibër & Peshkopi', text: 'Paysages de l’Est, eaux minérales et cuisine locale.', image: photo.diber, tag: 'Est' }
      ] },
      about: { title: 'À propos de l’Albanie', lead: 'Un petit pays au paysage immense et à l’hospitalité inoubliable.', sections: [
        { title: 'Entre Europe et Méditerranée', text: 'Des Alpes calcaires au nord aux vallées ensoleillées du sud, en quelques heures.' },
        { title: 'Une culture vivante', text: 'Villes ottomanes, héritage illyrien, boulangeries familiales et culture des cafés.' },
        { title: 'Pourquoi Point Albania', text: 'Nous connaissons le pays, ses vallées cachées et les entreprises locales qui méritent d’être découvertes.' },
        { title: 'Notre promesse', text: 'Photos originales, aucun listing inventé, chaque partenaire vérifié.' }
      ] },
      contact: { title: 'Contact', lead: 'Une question sur un voyage, ou envie de devenir partenaire ?', email: 'info@pointalbania.com', whatsapp: '+355 69 000 0000', location: 'Albanie', note: 'Pour les partenariats et le shooting offert, consultez la page Partenaires.' }
    }
  },

  it: {
    meta: { title: 'Point Albania — La guida di un locale per l’Albania', description: 'Scopri l’Albania con fotografie originali, guide locali e una rete selezionata di partner.' },
    nav: { seeDo: 'Vedi & Fai', plan: 'Pianifica il soggiorno', places: 'Luoghi', about: 'Sull’Albania', contact: 'Contatti' },
    hero: { kicker: 'Scopri l’Albania', title: 'Oltre la cartolina.', lead: 'Montagne che incontrano il mare, villaggi che conservano il loro ritmo e una costa da vedere per crederci. Point Albania è la tua guida locale: foto vere, consigli pratici e partner affidabili.', ctaPrimary: 'Esplora i luoghi', ctaSecondary: 'Pianifica il soggiorno' },
    intro: { kicker: 'Perché Point Albania', title: 'Un Paese da capire con calma.', text: 'Ogni fotografia è stata scattata in Albania dal nostro team, tra stagioni e regioni — dalle Alpi alla Riviera, da Berat a Peshkopi.' },
    categories: { kicker: 'Da dove iniziare', title: 'Quattro modi per entrare in Albania', items: [
      { title: 'Vedi & Fai', text: 'Escursioni, spiagge, cultura, cibo ed esperienze che valgono il tuo tempo.', href: 'see-do', image: photo.theth },
      { title: 'Luoghi', text: 'Da Sarandë e Ksamil a Theth, Vermosh, Bënjë e le montagne dell’Est.', href: 'places', image: photo.mirror },
      { title: 'Pianifica il soggiorno', text: 'Quando venire, come muoversi e cosa sapere prima di partire.', href: 'plan-your-stay', image: photo.benje },
      { title: 'Partner', text: 'Hotel, guesthouse, noleggi auto e guide private.', href: 'vendors', image: photo.sarande }
    ] },
    featured: { kicker: 'Dal nostro obiettivo', title: 'Scattato in Albania', items: [
      { title: 'Mirror Beach, Sarandë', text: 'Acqua calma e falesie calcaree sulla costa ionica.', image: photo.mirror, tag: 'Costa · Estate' },
      { title: 'Primavera a Theth', text: 'La valle si risveglia ad aprile e maggio, con neve ancora sulle cime.', image: photo.theth, tag: 'Alpi · Primavera' },
      { title: 'Bënjë, Përmet', text: 'Acque termali, ponti di pietra e uliveti in una valle tranquilla.', image: photo.benje, tag: 'Montagne · Tutto l’anno' },
      { title: 'Kukës al tramonto', text: 'Città-lago incorniciata dalle montagne, bellissima nella luce invernale.', image: photo.kukesSunset, tag: 'Nord-Est · Inverno' }
    ] },
    plan: { kicker: 'Informazioni utili', title: 'Prima di partire', items: [
      { title: 'Periodo migliore', text: 'Maggio–giugno e settembre–ottobre per trekking e città; luglio–agosto per la Riviera; dicembre–febbraio per la neve.' },
      { title: 'Come muoversi', text: 'L’auto a noleggio dà la massima libertà, soprattutto per le Alpi e l’Est; transfer con autista tramite i partner.' },
      { title: 'Dove soggiornare', text: 'Alterna Sarandë o Ksamil con guesthouse a Theth, Vermosh o Përmet e una notte a Tirana.' },
      { title: 'Valuta & rete', text: 'Lek albanese (ALL); carte diffuse in città, contanti utili nei villaggi.' }
    ] },
    quote: { text: 'Il modo migliore per conoscere l’Albania è restarci un po’ più a lungo di quanto previsto.', author: 'Point Albania' },
    newsletter: { kicker: 'Resta ispirato', title: 'Note stagionali dall’Albania', text: 'Guide occasionali, nuove foto e aperture partner — solo cose utili.', placeholder: 'Il tuo indirizzo email', button: 'Iscriviti', note: 'La tua email è usata solo per gli aggiornamenti Point Albania.' },
    footer: { tagline: 'Fotografie originali, conoscenza locale e partner affidabili in Albania.', explore: 'Esplora', practical: 'Pratico', legal: 'Point Albania', rights: '© 2026 Point Albania. Tutti i diritti riservati.', responsible: 'Viaggia responsabilmente', privacy: 'Privacy & termini', madeBy: 'Creato in Albania · Point Albania' },
    pages: {
      seeDo: { title: 'Vedi & Fai', lead: 'Una selezione curata: costa, montagne, cultura e pomeriggi lenti.', sections: [
        { title: 'Trekking nelle Alpi albanesi', text: 'Theth, Valbonë e Vermosh offrono alcuni dei sentieri più spettacolari d’Europa.' },
        { title: 'Lungo la Riviera', text: 'Da Sarandë e Ksamil alle calette più quiete di Himarë e Borsh.' },
        { title: 'Città di pietra & storia', text: 'Berat e Gjirokastër, entrambe UNESCO, sono città vive di case ottomane e castelli.' },
        { title: 'Primavera nelle valli', text: 'Përmet, Bënjë, Ulëz e Dibër sono al meglio in primavera.' }
      ] },
      plan: { title: 'Pianifica il soggiorno', lead: 'Risposte chiare alle domande più frequenti.', sections: [
        { title: 'Quando andare', text: 'Primavera e autunno per quasi tutto il Paese, estate per la costa, inverno per le montagne e Tirana.' },
        { title: 'Arrivo & spostamenti', text: 'Aeroporto di Tirana; auto a noleggio o autista privato tramite i nostri partner.' },
        { title: 'Itinerario di 7 giorni', text: 'Tirana (1) → Berat (1) → Sarandë & Riviera (3) → Përmet / Bënjë (1) → Tirana o Theth (1).' },
        { title: 'Sicurezza & rete', text: 'Inglese diffuso nelle zone turistiche; Albania Paese accogliente e sicuro.' }
      ] },
      places: { title: 'Luoghi', lead: 'Luoghi reali, fotografati in stagioni diverse.', items: [
        { title: 'Sarandë & Mirror Beach', text: 'Mare ionico, caffè sul lungomare e traghetto per Corfù.', image: photo.mirror, tag: 'Riviera' },
        { title: 'Theth', text: 'Valle glaciale, Torre del Serraglio e sentieri delle Alpi.', image: photo.theth, tag: 'Alpi' },
        { title: 'Bënjë & Përmet', text: 'Terme, ponti di pietra e ospitalità montana.', image: photo.benje, tag: 'Sud-Est' },
        { title: 'Vermosh & Selçë', text: 'Il villaggio più a nord e le sorgenti poco sotto.', image: photo.selce, tag: 'Alpi' },
        { title: 'Kukës', text: 'Un lago, tre fiumi e una luce invernale straordinaria.', image: photo.kukesWinter, tag: 'Nord-Est' },
        { title: 'Spiaggia di Spille', text: 'Ampia sabbia adriatica tra Himarë e il sud.', image: photo.spille, tag: 'Costa' },
        { title: 'Ulëz', text: 'Lago tranquillo circondato da colline.', image: photo.ulez, tag: 'Centro' },
        { title: 'Dibër & Peshkopi', text: 'Paesaggi dell’Est, acque minerali e cucina autentica.', image: photo.diber, tag: 'Est' }
      ] },
      about: { title: 'Sull’Albania', lead: 'Un Paese piccolo dal paesaggio immenso e dall’ospitalità che resta.', sections: [
        { title: 'Tra Europa e Mediterraneo', text: 'Dalle Alpi calcaree del nord alle valli assolate del sud, in poche ore.' },
        { title: 'Una cultura viva', text: 'Città ottomane, eredità illirica, forni di famiglia e cultura del caffè.' },
        { title: 'Perché Point Albania', text: 'Conosciamo il Paese, le valli nascoste e le attività locali che meritano di essere scoperte.' },
        { title: 'La nostra promessa', text: 'Foto originali, nessun listing inventato, ogni partner verificato.' }
      ] },
      contact: { title: 'Contatti', lead: 'Domande su un viaggio o interesse a diventare partner?', email: 'info@pointalbania.com', whatsapp: '+355 69 000 0000', location: 'Albania', note: 'Per partnership e shooting gratuito visita la pagina Partner.' }
    }
  },

  de: {
    meta: { title: 'Point Albania — Der Guide eines Einheimischen für Albanien', description: 'Entdecken Sie Albanien mit Originalfotografien, lokalen Guides und einem kuratierten Partnernetzwerk.' },
    nav: { seeDo: 'Sehen & Erleben', plan: 'Reise planen', places: 'Orte', about: 'Über Albanien', contact: 'Kontakt' },
    hero: { kicker: 'Albanien entdecken', title: 'Jenseits der Postkarte.', lead: 'Berge, die ans Meer stoßen, Dörfer mit eigenem Rhythmus und eine Küste, die man gesehen haben muss. Point Albania ist Ihr lokaler Guide — mit echten Fotos, klaren Tipps und vertrauenswürdigen Partnern.', ctaPrimary: 'Orte entdecken', ctaSecondary: 'Reise planen' },
    intro: { kicker: 'Warum Point Albania', title: 'Ein Land, das man langsam versteht.', text: 'Jedes Foto auf dieser Seite wurde von unserem Team in Albanien aufgenommen, über Jahreszeiten und Regionen hinweg — von den Alpen bis zur Riviera, von Berat bis Peshkopi.' },
    categories: { kicker: 'Hier beginnen', title: 'Vier Wege nach Albanien', items: [
      { title: 'Sehen & Erleben', text: 'Wanderungen, Strände, Kultur, Essen und Erlebnisse, die sich lohnen.', href: 'see-do', image: photo.theth },
      { title: 'Orte', text: 'Von Sarandë und Ksamil bis Theth, Vermosh, Bënjë und den Ostalpen.', href: 'places', image: photo.mirror },
      { title: 'Reise planen', text: 'Wann kommen, wie unterwegs sein und was Sie wissen sollten.', href: 'plan-your-stay', image: photo.benje },
      { title: 'Partner', text: 'Hotels, Gästehäuser, Mietwagen und private Guides.', href: 'vendors', image: photo.sarande }
    ] },
    featured: { kicker: 'Aus unserer Kamera', title: 'In Albanien aufgenommen', items: [
      { title: 'Mirror Beach, Sarandë', text: 'Ruhiges Wasser und Kalkfelsen an der ionischen Küste.', image: photo.mirror, tag: 'Küste · Sommer' },
      { title: 'Frühling in Theth', text: 'Im April und Mai erwacht das Tal, während die Gipfel noch Schnee tragen.', image: photo.theth, tag: 'Alpen · Frühling' },
      { title: 'Bënjë, Përmet', text: 'Thermalquellen, Steinbrücken und Olivenhaine in einem stillen Tal.', image: photo.benje, tag: 'Berge · Ganzjährig' },
      { title: 'Kukës bei Sonnenuntergang', text: 'Eine Stadt am See zwischen Bergen, besonders schön im Winterlicht.', image: photo.kukesSunset, tag: 'Nordosten · Winter' }
    ] },
    plan: { kicker: 'Das Wichtigste', title: 'Vor der Reise', items: [
      { title: 'Beste Reisezeit', text: 'Mai–Juni und September–Oktober zum Wandern; Juli–August für die Riviera; Dezember–Februar für Bergschnee.' },
      { title: 'Unterwegs', text: 'Ein Mietwagen bietet die meiste Freiheit, besonders für die Alpen und den Osten. Transfers über unsere Partner.' },
      { title: 'Übernachten', text: 'Kombinieren Sie Sarandë oder Ksamil mit Gästehäusern in Theth, Vermosh oder Përmet und einer Nacht in Tirana.' },
      { title: 'Geld & Netz', text: 'Albanischer Lek (ALL); Karten in Städten weit verbreitet, Bargeld in Dörfern nützlich.' }
    ] },
    quote: { text: 'Am besten lernt man Albanien kennen, indem man etwas länger bleibt als geplant.', author: 'Point Albania' },
    newsletter: { kicker: 'Inspiration', title: 'Saisonale Notizen aus Albanien', text: 'Gelegentliche Guides, neue Fotos und Partnerneuigkeiten — ohne Rauschen.', placeholder: 'Ihre E-Mail-Adresse', button: 'Abonnieren', note: 'Ihre E-Mail wird nur für Point Albania Updates genutzt.' },
    footer: { tagline: 'Originalfotografie, lokales Wissen und verifizierte Partner in ganz Albanien.', explore: 'Entdecken', practical: 'Praktisches', legal: 'Point Albania', rights: '© 2026 Point Albania. Alle Rechte vorbehalten.', responsible: 'Verantwortungsvoll reisen', privacy: 'Datenschutz & Bedingungen', madeBy: 'Gemacht in Albanien · Point Albania' },
    pages: {
      seeDo: { title: 'Sehen & Erleben', lead: 'Eine durchdachte Auswahl: Küste, Berge, Kultur und entspannte Nachmittage.', sections: [
        { title: 'Wandern in den Albanischen Alpen', text: 'Theth, Valbonë und Vermosh bieten einige der schönsten Wanderwege Europas.' },
        { title: 'Der Riviera folgen', text: 'Von Sarandë und Ksamil zu den ruhigeren Buchten bei Himarë und Borsh.' },
        { title: 'Steinstädte & Geschichte', text: 'Berat und Gjirokastër, beide UNESCO-Weltkulturerbe, sind lebendige Städte.' },
        { title: 'Frühling in den Tälern', text: 'Përmet, Bënjë, Ulëz und Dibër im Frühling auf dem Höhepunkt.' }
      ] },
      plan: { title: 'Reise planen', lead: 'Klare Antworten auf die häufigsten Fragen.', sections: [
        { title: 'Wann reisen', text: 'Frühling und Herbst für das ganze Land, Sommer für die Küste, Winter für Berge und Tirana.' },
        { title: 'Anreise & Mobilität', text: 'Flughafen Tirana; Mietwagen oder Privatfahrer über unsere Partner.' },
        { title: '7-Tage-Route', text: 'Tirana (1) → Berat (1) → Sarandë & Riviera (3) → Përmet / Bënjë (1) → Tirana oder Theth (1).' },
        { title: 'Sicherheit & Netz', text: 'Englisch in Touristengebieten weit verbreitet; Albanien ist gastfreundlich und sicher.' }
      ] },
      places: { title: 'Orte', lead: 'Echte Orte, in verschiedenen Jahreszeiten fotografiert.', items: [
        { title: 'Sarandë & Mirror Beach', text: 'Ionisches Blau, Promenade und Fähre nach Korfu.', image: photo.mirror, tag: 'Riviera' },
        { title: 'Theth', text: 'Gletschertal, Sperrturm und Ausgangspunkt für Alpentouren.', image: photo.theth, tag: 'Alpen' },
        { title: 'Bënjë & Përmet', text: 'Thermalquellen, Steinbrücken und Berghospitalität.', image: photo.benje, tag: 'Südosten' },
        { title: 'Vermosh & Selçë', text: 'Das nördlichste Dorf und die Quellen darunter.', image: photo.selce, tag: 'Alpen' },
        { title: 'Kukës', text: 'Ein See, drei Flüsse und außergewöhnliches Winterlicht.', image: photo.kukesWinter, tag: 'Nordosten' },
        { title: 'Spille-Strand', text: 'Weiter Adriatischer Sand zwischen Himarë und dem Süden.', image: photo.spille, tag: 'Küste' },
        { title: 'Ulëz', text: 'Ruhiger See zwischen Hügeln.', image: photo.ulez, tag: 'Mitte' },
        { title: 'Dibër & Peshkopi', text: 'Östliche Berglandschaft, Mineralwasser und echte Küche.', image: photo.diber, tag: 'Osten' }
      ] },
      about: { title: 'Über Albanien', lead: 'Ein kleines Land mit überwältigender Landschaft und bleibender Gastfreundschaft.', sections: [
        { title: 'Zwischen Europa und Mittelmeer', text: 'Von den Kalkalpen im Norden zu sonnigen Tälern im Süden, in wenigen Stunden.' },
        { title: 'Lebendige Kultur', text: 'Osmanische Städte, illyrisches Erbe, Familienbäckereien und Kaffeekultur.' },
        { title: 'Warum Point Albania', text: 'Wir kennen das Land, seine versteckten Täler und die lokalen Betriebe, die Aufmerksamkeit verdienen.' },
        { title: 'Unser Versprechen', text: 'Originalfotos, keine erfundenen Einträge, jeder Partner geprüft.' }
      ] },
      contact: { title: 'Kontakt', lead: 'Fragen zu einer Reise oder Interesse an einer Partnerschaft?', email: 'info@pointalbania.com', whatsapp: '+355 69 000 0000', location: 'Albanien', note: 'Für Partnerschaften und kostenloses Shooting besuchen Sie die Partner-Seite.' }
    }
  },

  ru: {
    meta: { title: 'Point Albania — Гид местного об Албании', description: 'Откройте Албанию через оригинальные фотографии, местные маршруты и отобранную сеть партнёров.' },
    nav: { seeDo: 'Что посмотреть', plan: 'Планирование', places: 'Места', about: 'Об Албании', contact: 'Контакты' },
    hero: { kicker: 'Откройте Албанию', title: 'За пределами открытки.', lead: 'Горы, встречающиеся с морем, деревни со своим ритмом и побережье, которое нужно увидеть. Point Albania — ваш местный гид: настоящие фото, практические советы и проверенные партнёры.', ctaPrimary: 'Смотреть места', ctaSecondary: 'Спланировать поездку' },
    intro: { kicker: 'Почему Point Albania', title: 'Страна, которую стоит понять не спеша.', text: 'Каждое фото на сайте снято в Албании нашей командой в разные сезоны и регионы — от Альп до Ривьеры, от Берата до Пешкопи.' },
    categories: { kicker: 'Начните здесь', title: 'Четыре пути в Албанию', items: [
      { title: 'Что посмотреть', text: 'Походы, пляжи, культура, еда и впечатления, ради которых стоит потратить время.', href: 'see-do', image: photo.theth },
      { title: 'Места', text: 'От Саранды и Ксамиля до Тети, Вермоша, Bënjë и восточных гор.', href: 'places', image: photo.mirror },
      { title: 'Планирование', text: 'Когда приехать, как передвигаться и что знать заранее.', href: 'plan-your-stay', image: photo.benje },
      { title: 'Партнёры', text: 'Отели, гостевые дома, прокат авто и частные гиды.', href: 'vendors', image: photo.sarande }
    ] },
    featured: { kicker: 'Из нашего объектива', title: 'Снято в Албании', items: [
      { title: 'Mirror Beach, Саранда', text: 'Спокойная вода и известняковые скалы на Ионическом побережье.', image: photo.mirror, tag: 'Побережье · Лето' },
      { title: 'Весна в Тети', text: 'Долина просыпается в апреле–мае, пока вершины ещё в снегу.', image: photo.theth, tag: 'Альпы · Весна' },
      { title: 'Bënjë, Пермет', text: 'Термальные воды, каменные мосты и оливковые рощи в тихой долине.', image: photo.benje, tag: 'Горы · Круглый год' },
      { title: 'Кукас на закате', text: 'Город у озера в горном обрамлении, особенно красивый зимой.', image: photo.kukesSunset, tag: 'Северо-Восток · Зима' }
    ] },
    plan: { kicker: 'Практическое', title: 'Перед поездкой', items: [
      { title: 'Лучшее время', text: 'Май–июнь и сентябрь–октябрь для походов; июль–август для Ривьеры; декабрь–февраль для снега в горах.' },
      { title: 'Транспорт', text: 'Аренда авто даёт больше всего свободы, особенно в Альпах и на востоке. Трансферы через партнёров.' },
      { title: 'Где остановиться', text: 'Сочетайте Саранду или Ксамиль с гостевыми домами в Тети, Вермоше или Пермете и ночью в Тиране.' },
      { title: 'Деньги и связь', text: 'Албанский лек (ALL); карты распространены в городах, наличные пригодятся в деревнях.' }
    ] },
    quote: { text: 'Лучший способ узнать Албанию — остаться чуть дольше, чем планировал.', author: 'Point Albania' },
    newsletter: { kicker: 'Вдохновение', title: 'Сезонные заметки из Албании', text: 'Изредка гиды, новые фотографии и новые партнёры — только полезное.', placeholder: 'Ваш_email', button: 'Подписаться', note: 'Email используется только для новостей Point Albania.' },
    footer: { tagline: 'Оригинальные фото, местные знания и проверенные партнёры по всей Албании.', explore: 'Исследовать', practical: 'Практика', legal: 'Point Albania', rights: '© 2026 Point Albania. Все права защищены.', responsible: 'Путешествуйте ответственно', privacy: 'Конфиденциальность', madeBy: 'Создано в Албании · Point Albania' },
    pages: {
      seeDo: { title: 'Что посмотреть', lead: 'Вдумчивая подборка: побережье, горы, культура и неспешные дни.', sections: [
        { title: 'Походы в Албанских Альпах', text: 'Тетя, Валбона и Вермош — одни из самых впечатляющих маршрутов Европы.' },
        { title: 'Вдоль Ривьеры', text: 'От Саранды и Ксамиля до тихих бухт Химары и Борша.' },
        { title: 'Каменные города и история', text: 'Берат и Гирокастра — живые города с османскими домами и крепостями.' },
        { title: 'Весна в долинах', text: 'Пермет, Bënjë, Улёз и Дибра хороши весной, когда полноводны водопады.' }
      ] },
      plan: { title: 'Планирование', lead: 'Ясные ответы на частые вопросы путешественников.', sections: [
        { title: 'Когда ехать', text: 'Весна и осень почти для всей страны, лето для побережья, зима для гор и Тираны.' },
        { title: 'Как добраться', text: 'Аэропорт Тираны; аренда авто или частный водитель через партнёров.' },
        { title: 'Маршрут на 7 дней', text: 'Тирана (1) → Берат (1) → Саранда и Ривьера (3) → Пермет / Bënjë (1) → Тирана или Тетя (1).' },
        { title: 'Безопасность и связь', text: 'Английский распространён в туристических зонах; Албания гостеприимна и безопасна.' }
      ] },
      places: { title: 'Места', lead: 'Реальные места, снятые в разные сезоны.', items: [
        { title: 'Саранда & Mirror Beach', text: 'Ионическое море, набережная и паром на Корфу.', image: photo.mirror, tag: 'Ривьера' },
        { title: 'Тетя', text: 'Ледниковая долина, башня и тропы в Альпы.', image: photo.theth, tag: 'Альпы' },
        { title: 'Bënjë & Пермет', text: 'Термы, каменные мосты и горное гостеприимство.', image: photo.benje, tag: 'Юго-Восток' },
        { title: 'Вермош & Сельце', text: 'Самая северная деревня и источники ниже неё.', image: photo.selce, tag: 'Альпы' },
        { title: 'Кукас', text: 'Озеро, три реки и необычайно красивый зимний свет.', image: photo.kukesWinter, tag: 'Северо-Восток' },
        { title: 'Пляж Спилле', text: 'Широкий адриатический песок между Химарой и югом.', image: photo.spille, tag: 'Побережье' },
        { title: 'Улёз', text: 'Тихое озеро среди холмов.', image: photo.ulez, tag: 'Центр' },
        { title: 'Дибра & Пешкопи', text: 'Восточные горы, минеральные воды и местная кухня.', image: photo.diber, tag: 'Восток' }
      ] },
      about: { title: 'Об Албании', lead: 'Небольшая страна с огромным ландшафтом и гостеприимством, которое остаётся с вами.', sections: [
        { title: 'Между Европой и Средиземноморьем', text: 'От известняковых Альп на севере до солнечных долин на юге — за несколько часов.' },
        { title: 'Живая культура', text: 'Османские города, илирийское наследие, семейные пекарни и культура кофе.' },
        { title: 'Зачем мы создали Point Albania', text: 'Мы знаем страну, её скрытые долины и местный бизнес, который заслуживает внимания.' },
        { title: 'Наше обещание', text: 'Оригинальные фото, никаких выдуманных списков, каждый партнёр проверен.' }
      ] },
      contact: { title: 'Контакты', lead: 'Вопрос о поездке или желание стать партнёром?', email: 'info@pointalbania.com', whatsapp: '+355 69 000 0000', location: 'Албания', note: 'О партнёрстве и бесплатной съёмке — на странице «Партнёрам».' }
    }
  },

  he: {
    meta: { title: 'Point Albania — המדריך של מקומי לאלבניה', description: 'גלו את אלבניה דרך צילומים מקוריים, מדריכים מקומיים ורשת משותפים נבחרת.' },
    nav: { seeDo: 'לראות ולעשות', plan: 'תכנון השהות', places: 'מקומות', about: 'על אלבניה', contact: 'יצירת קשר' },
    hero: { kicker: 'גלו את אלבניה', title: 'מעבר לגלויה.', lead: 'הרים שפוגשים את הים, כפרים השומרים על הקצב שלהם וחוף שחייבים לראות. Point Albania הוא המדריך המקומי שלכם — צילומים אמיתיים, עצות מעשיות ושותפים אמינים.', ctaPrimary: 'גלו מקומות', ctaSecondary: 'תכננו שהות' },
    intro: { kicker: 'למה Point Albania', title: 'ארץ שמוכרים לאט.', text: 'כל תמונה באתר צולמה באלבניה על ידי הצוות שלנו, בעונות ובאזורים שונים — מהאלפים ועד הריביירה, מבראט ועד פשקופי.' },
    categories: { kicker: 'התחילו כאן', title: 'ארבע דרכים להיכנס לאלבניה', items: [
      { title: 'לראות ולעשות', text: 'טיולים, חופים, תרבות, אוכל וחוויות ששווה את הזמן.', href: 'see-do', image: photo.theth },
      { title: 'מקומות', text: 'מסרנדה וקסמיל ועד תת, ורמוש, Bënjë וההרים המזרחיים.', href: 'places', image: photo.mirror },
      { title: 'תכנון השהות', text: 'מתי לבוא, איך לנוע ומה כדאי לדעת מראש.', href: 'plan-your-stay', image: photo.benje },
      { title: 'שותפים', text: 'מלונות, אכסניות, השכרת רכב ומדריכים פרטיים.', href: 'vendors', image: photo.sarande }
    ] },
    featured: { kicker: 'מהעדשה שלנו', title: 'צולם באלבניה', items: [
      { title: 'Mirror Beach, סרנדה', text: 'מים שקטים וצוקי אבן גיר בחוף היוני.', image: photo.mirror, tag: 'חוף · קיץ' },
      { title: 'אביב בתת', text: 'העמק מתעורר באפריל–מאי, כשהפסגות עדיין מושלגות.', image: photo.theth, tag: 'אלפים · אביב' },
      { title: 'Bënjë, פרמט', text: 'מעיינות חמים, גשרי אבן ומטעי זיתים בעמק שקט.', image: photo.benje, tag: 'הרים · כל השנה' },
      { title: 'קוקס בשקיעה', text: 'עיר אגם מוקפת הרים, יפה במיוחד באור החורף.', image: photo.kukesSunset, tag: 'צפון-מזרח · חורף' }
    ] },
    plan: { kicker: 'פרטים חשובים', title: 'לפני היציאה', items: [
      { title: 'הזמן הטוב ביותר', text: 'מאי–יוני וספטמבר–אוקטובר לטיולים; יולי–אוגוסט לריביירה; דצמבר–פברואר לשלג בהרים.' },
      { title: 'תחבורה', text: 'רכב שכור נותן את החופש הגדול ביותר, במיוחד לאלפים ולמזרח; העברות דרך השותפים שלנו.' },
      { title: 'איפה לישון', text: 'שלבו סרנדה או קסמיל עם אכסניות בתת, ורמוש או פרמט ולילה בטירנה.' },
      { title: 'כסף וקישור', text: 'המטבע הוא לק (ALL); כרטיסים נפוצים בערים, מזומן שימושי בכפרים.' }
    ] },
    quote: { text: 'הדרך הטובה ביותר להכיר את אלבניה היא להישאר קצת יותר מהמתוכנן.', author: 'Point Albania' },
    newsletter: { kicker: 'הישארו מעודכנים', title: 'הערות עונתיות מאלבניה', text: 'מדריכים מדי פעם, תמונות חדשות ופתיחות שותפים — רק דברים שימושיים.', placeholder: 'כתובת האימייל שלכם', button: 'הרשמה', note: 'האימייל משמש רק לעדכוני Point Albania.' },
    footer: { tagline: 'צילום מקורי, ידע מקומי ושותפים אמינים בכל אלבניה.', explore: 'לגלות', practical: 'מעשי', legal: 'Point Albania', rights: '© 2026 Point Albania. כל הזכויות שמורות.', responsible: 'לטייל באחריות', privacy: 'פרטיות ותנאים', madeBy: 'נוצר באלבניה · Point Albania' },
    pages: {
      seeDo: { title: 'לראות ולעשות', lead: 'מבחר מחושב: חוף, הרים, תרבות ואחרי צהריים רגועים.', sections: [
        { title: 'טיולים באלפים האלבניים', text: 'תת, ולבונה וורמוש מציעים כמה מהמסלולים המרשימים באירופה.' },
        { title: 'לאורך הריביירה', text: 'מסרנדה וקסמיל ועד המפרצים השקטים של הימארה ובורש.' },
        { title: 'ערי אבן והיסטוריה', text: 'בראט וג’ירוקסטר, שתיהן באתר המורשת של אונסק"ו, הן ערים חיות.' },
        { title: 'אביב בעמקים', text: 'פרמט, Bënjë, אולז ודיבר בשיאן באביב.' }
      ] },
      plan: { title: 'תכנון השהות', lead: 'תשובות ברורות לשאלות הנפוצות ביותר.', sections: [
        { title: 'מתי לבוא', text: 'אביב וסתיו לרוב המדינה, קיץ לחוף, חורף להרים ולתרבות הקפה בטירנה.' },
        { title: 'הגעה ותחבורה', text: 'נמל התעופה בטירנה; רכב שכור או נהג פרטי דרך השותפים.' },
        { title: 'מסלול של 7 ימים', text: 'טירנה (1) → בראט (1) → סרנדה וריביירה (3) → פרמט / Bënjë (1) → טירנה או תת (1).' },
        { title: 'בטיחות וקישור', text: 'אנגלית נפוצה באזורי התיירות; אלבניה מדינה מסבירת פנים ובטוחה.' }
      ] },
      places: { title: 'מקומות', lead: 'מקומות אמיתיים שצולמו בעונות שונות.', items: [
        { title: 'סרנדה & Mirror Beach', text: 'ים יוני, בתי קפה על הטיילת ומעבורת לקורפו.', image: photo.mirror, tag: 'ריביירה' },
        { title: 'תת', text: 'עמק קרחוני, מגדל הנעילה ומסלולים לאלפים.', image: photo.theth, tag: 'אלפים' },
        { title: 'Bënjë & פרמט', text: 'מעיינות חמים, גשרי אבן ואירוח הררי.', image: photo.benje, tag: 'דרום-מזרח' },
        { title: 'ורמוש & סלצה', text: 'הכפר הצפוני ביותר והמעיינות שמתחתיו.', image: photo.selce, tag: 'אלפים' },
        { title: 'קוקס', text: 'אגם, שלושה נהרות ואור חורף מיוחד.', image: photo.kukesWinter, tag: 'צפון-מזרח' },
        { title: 'חוף ספילה', text: 'חול אדריאטי רחב בין הימארה לדרום.', image: photo.spille, tag: 'חוף' },
        { title: 'אולז', text: 'אגם שקט מוקף גבעות.', image: photo.ulez, tag: 'מרכז' },
        { title: 'דיבר & פשקופי', text: 'נופי מזרח, מים מינרליים ומטבח מקומי.', image: photo.diber, tag: 'מזרח' }
      ] },
      about: { title: 'על אלבניה', lead: 'ארץ קטנה עם נוף עצום ואירוח שנשאר איתך.', sections: [
        { title: 'בין אירופה לים התיכון', text: 'מהאלפים הגיריים בצפון ועד עמקים שטופי שמש בדרום, בתוך שעות ספורות.' },
        { title: 'תרבות חיה', text: 'ערים עות’מאניות, מורשת אילירית, מאפיות משפחתיות ותרבות קפה.' },
        { title: 'למה בנינו את Point Albania', text: 'אנחנו מכירים את הארץ, את העמקים הנסתרים ואת העסקים המקומיים שראויים להתגלות.' },
        { title: 'ההבטחה שלנו', text: 'צילומים מקוריים, ללא רישומים מומצאים, כל שותף נבדק מראש.' }
      ] },
      contact: { title: 'יצירת קשר', lead: 'שאלה על טיול או רעיון לשותפות? כתבו לנו.', email: 'info@pointalbania.com', whatsapp: '+355 69 000 0000', location: 'אלבניה', note: 'לשותפויות וצילום חינם בקרו בעמוד 「לעסקים」.' }
    }
  }
};

export function getDict(locale: Locale): Dict {
  return translations[locale];
}
