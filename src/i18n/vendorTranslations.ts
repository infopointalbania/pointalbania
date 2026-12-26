import type { Locale } from './config';

export type VendorCategory = 'hotel' | 'guesthouse' | 'car-rental' | 'private-guide' | 'restaurant' | 'beach-club';
export type VendorRegion = 'sarande' | 'tirana' | 'alps' | 'berat-gjirokaster' | 'north-east' | 'central';

export type VendorDict = {
  navVendors: string;
  home: { kicker: string; title: string; text: string; button: string; become: string };
  directory: {
    kicker: string; title: string; lead: string; search: string;
    allCategories: string; allRegions: string; view: string; empty: string; results: string;
    ctaKicker: string; ctaTitle: string; ctaText: string; ctaButton: string;
  };
  badges: { partner: string; featured: string; example: string };
  detail: {
    back: string; about: string; highlights: string; gallery: string; facts: string;
    category: string; region: string; season: string; contactTitle: string;
    website: string; whatsapp: string; contactUs: string; pending: string;
    mediaNote: string; exampleNotice: string; related: string; photoCredit: string;
  };
  forVendors: {
    kicker: string; title: string; lead: string; offerKicker: string; offerTitle: string;
    offerText: string; gearTitle: string; gearNote: string; tiersTitle: string;
    tiers: { name: string; text: string }[];
    stepsTitle: string; steps: { title: string; text: string }[];
    formTitle: string; formText: string; name: string; business: string; category: string;
    region: string; website: string; phone: string; email: string; shoot: string;
    details: string; submit: string; submitting: string; submitSuccess: string; submitError: string; note: string;
  };
  categories: Record<VendorCategory, string>;
  regions: Record<VendorRegion, string>;
};

export const vendorTranslations: Record<Locale, VendorDict> = {
  en: {
    navVendors: 'Vendors',
    home: { kicker: 'Our partners', title: 'The people who make your stay', text: 'Hotels, guesthouses, car rentals and local guides we work with across Albania — photographed by us, recommended with care.', button: 'Explore vendors', become: 'Become a vendor' },
    directory: {
      kicker: 'Point Albania partners', title: 'Stay, move & explore with local vendors',
      lead: 'A curated network of hotels, car rentals, private guides and local experiences across Albania. Every partner is reviewed by our team before joining.',
      search: 'Search by name or place…', allCategories: 'All categories', allRegions: 'All regions',
      view: 'View profile', empty: 'No vendors match your filters.', results: 'partners',
      ctaKicker: 'For businesses', ctaTitle: 'Own a business in Albania?',
      ctaText: 'Join our founding partners and receive a free professional photo & video shoot of your property.',
      ctaButton: 'Become a vendor'
    },
    badges: { partner: 'Verified partner', featured: 'Featured partner', example: 'Preview profile' },
    detail: {
      back: 'All vendors', about: 'About this partner', highlights: 'Why we recommend it', gallery: 'Photo gallery',
      facts: 'At a glance', category: 'Category', region: 'Region', season: 'Best season', contactTitle: 'Get in touch',
      website: 'Visit website', whatsapp: 'WhatsApp', contactUs: 'Contact via Point Albania',
      pending: 'This profile is being prepared with the partner. Contact us for reservations and details.',
      mediaNote: 'Photography provided by Point Albania.',
      exampleNotice: 'Preview listing — final details, contact links and media will be confirmed with the partner before publication.',
      related: 'More partners', photoCredit: 'Photo: Point Albania'
    },
    forVendors: {
      kicker: 'For businesses', title: 'Grow your business with Point Albania',
      lead: 'We help Albanian hotels, guesthouses, car rentals, private guides and local experiences reach travelers in 7 languages — starting with professional media, free for our founding partners.',
      offerKicker: 'Founding partner offer', offerTitle: 'Free professional photo & video production',
      offerText: 'We come to your business and create the content you need: aerial drone footage, cinematic FPV flights and high-resolution photography. You keep all the media for free, and we publish a dedicated showcase page in 7 languages with direct contact and booking links.',
      gearTitle: 'Shot with professional equipment', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'How we work together',
      tiers: [
        { name: 'Founding Partner · Free shoot', text: 'For the first 20 businesses: complete photo & video shoot, all media delivered to you free, a dedicated 7-language page, direct contact buttons and map placement.' },
        { name: 'Partner · Free listing', text: 'A dedicated showcase page, direct contact links, map placement and inclusion in our destination guides.' },
        { name: 'Featured · Spotlight', text: 'Priority placement in category pages and seasonal guides, homepage features and booking referral collaborations.' }
      ],
      stepsTitle: 'Three simple steps',
      steps: [
        { title: 'Tell us about your business', text: 'Send the application below with your location, category and contact details.' },
        { title: 'We shoot your place', text: 'We schedule a visit with our drone and camera kit and deliver the photos and video to you.' },
        { title: 'Your page goes live', text: 'We build your showcase page in 7 languages and connect it to direct booking and WhatsApp links.' }
      ],
      formTitle: 'Apply as a vendor', formText: 'Tell us about your business and we will get back to you to schedule your shoot and prepare your page.',
      name: 'Your name', business: 'Business name', category: 'Category', region: 'Region / city',
      website: 'Website or social link', phone: 'Phone / WhatsApp', email: 'Email',
      shoot: 'Yes, I want the free photo & video shoot', details: 'Tell us about your business',
      submit: 'Send application',
      submitting: 'Sending…',
      submitSuccess: 'Thank you! Your application has been received. We will review it and get back to you.',
      submitError: 'Could not send your application. Please check the fields and try again.',
      note: 'We review every application to keep the network curated and trustworthy. Your details are used only to contact you about this partnership.'
    },
    categories: { hotel: 'Hotels', guesthouse: 'Guesthouses & Airbnbs', 'car-rental': 'Car rental & transfers', 'private-guide': 'Private guides & tours', restaurant: 'Restaurants & cafés', 'beach-club': 'Beach clubs & experiences' },
    regions: { sarande: 'Sarandë & Riviera', tirana: 'Tirana & central', alps: 'Albanian Alps', 'berat-gjirokaster': 'Berat & Gjirokastër', 'north-east': 'North & East', central: 'Central Albania' }
  },

  sq: {
    navVendors: 'Partnerët',
    home: { kicker: 'Partnerët tanë', title: 'Njerëzit që e bëjnë qëndrimin tuaj të veçantë', text: 'Hotele, shtëpi mikpritjeje, makina me qira dhe guida private me të cilët punojmë në gjithë Shqipërinë — fotografuar nga ne, rekomanduar me kujdes.', button: 'Shiko partnerët', become: 'Bëhuni partner' },
    directory: {
      kicker: 'Partnerët e Point Albania', title: 'Qëndro, lëviz dhe eksploro me partnerë lokalë',
      lead: 'Një rrjet i kuruar hotelesh, makinash me qira, guidash private dhe përvojash lokale në Shqipëri. Çdo partner shqyrtohet nga ekipi ynë përpara se të përfshihet.',
      search: 'Kërko sipas emrit ose vendit…', allCategories: 'Të gjitha kategoritë', allRegions: 'Të gjitha rajonet',
      view: 'Shiko profilin', empty: 'Nuk ka partnerë që përputhen me filtrat.', results: 'partnerë',
      ctaKicker: 'Për biznese', ctaTitle: 'Keni një biznes në Shqipëri?',
      ctaText: 'Bëhuni partner themelues dhe merrni falas një shërbim profesional foto & video të biznesit tuaj.',
      ctaButton: 'Bëhuni partner'
    },
    badges: { partner: 'Partner i verifikuar', featured: 'Partner i veçuar', example: 'Profil paraprak' },
    detail: {
      back: 'Të gjithë partnerët', about: 'Rreth këtij partneri', highlights: 'Pse e rekomandojmë', gallery: 'Galeria e fotove',
      facts: 'Në shkurt', category: 'Kategoria', region: 'Rajoni', season: 'Sezoni më i mirë', contactTitle: 'Na kontaktoni',
      website: 'Shiko websitin', whatsapp: 'WhatsApp', contactUs: 'Kontakto përmes Point Albania',
      pending: 'Ky profil po përgatitet bashkë me partnerin. Na kontaktoni për rezervime dhe detaje.',
      mediaNote: 'Fotografia ofrohet nga Point Albania.',
      exampleNotice: 'Listim paraprak — detajet, lidhjet e kontaktit dhe materialet do të konfirmohen me partnerin përpara publikimit.',
      related: 'Partnerë të tjerë', photoCredit: 'Foto: Point Albania'
    },
    forVendors: {
      kicker: 'Për biznese', title: 'Rritni biznesin tuaj me Point Albania',
      lead: 'Ndihmojmë hotelet, shtëpitë e mikpritjes, agjencitë e makinave me qira, guidat private dhe përvojat shqiptare të arrijnë udhëtarë në 7 gjuhë — duke nisur me materiale profesionale falas për partnerët themelues.',
      offerKicker: 'Oferta për partnerë themelues', offerTitle: 'Prodhim profesional foto & video falas',
      offerText: 'Vijmë pranë biznesit tuaj dhe krijojmë përmbajtjen që ju nevojitet: pamje ajrore me dron, fluturime cinematike FPV dhe fotografi me rezolucion të lartë. Ju i mbani të gjitha materialet falas, ndërsa ne publikojmë një faqe dedicate në 7 gjuhë me lidhje direkte kontakti dhe rezervimi.',
      gearTitle: 'Xhiruar me pajisje profesionale', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'Si bashkëpunojmë',
      tiers: [
        { name: 'Partner Themelues · Xhirim falas', text: 'Për 20 bizneset e para: shërbim i plotë foto & video, të gjitha materialet falas, faqe dedicate në 7 gjuhë, butona kontakti dhe vendosje në hartë.' },
        { name: 'Partner · Listim falas', text: 'Faqe prezantuese, lidhje direkte kontakti, vendosje në hartë dhe përfshirje në guidat e destinacioneve.' },
        { name: 'I Veçuar · Përparësi', text: 'Vendosje prioritare në kategori, guida sezonale, faqja kryesore dhe bashkëpunime për rezervime.' }
      ],
      stepsTitle: 'Tre hapa të thjeshtë',
      steps: [
        { title: 'Na tregoni për biznesin tuaj', text: 'Dërgoni aplikimin me vendndodhjen, kategorinë dhe të dhënat e kontaktit.' },
        { title: 'Ne xhirojmë vendin tuaj', text: 'Planifikojmë një vizitë me dron dhe kamera dhe ju dorëzojmë fotot dhe videon.' },
        { title: 'Faqja juaj bëhet live', text: 'Përgatisim faqen tuaj në 7 gjuhë dhe e lidhim me rezervime dhe WhatsApp.' }
      ],
      formTitle: 'Apliko si partner', formText: 'Tregoni na për biznesin tuaj dhe do t’ju kontaktojmë për të planifikuar xhirimet dhe faqen tuaj.',
      name: 'Emri juaj', business: 'Emri i biznesit', category: 'Kategoria', region: 'Rajoni / qyteti',
      website: 'Websiti ose rrjeti social', phone: 'Tel / WhatsApp', email: 'Email',
      shoot: 'Po, dua shërbimin falas foto & video', details: 'Tregoni na për biznesin tuaj',
      submit: 'Dërgo aplikimin',
      submitting: 'Duke dërguar…',
      submitSuccess: 'Faleminderit! Aplikimi juaj u pranua. Do ta shqyrtojmë dhe do t’ju kontaktojmë.',
      submitError: 'Aplikimi nuk u dërgua. Kontrolloni fushat dhe provoni përsëri.',
      note: 'Shqyrtojmë çdo aplikim për të mbajtur rrjetin cilësor dhe të besueshëm. Të dhënat përdoren vetëm për t’ju kontaktuar.'
    },
    categories: { hotel: 'Hotele', guesthouse: 'Shtëpi mikpritjeje & Airbnb', 'car-rental': 'Makina me qira & transfer', 'private-guide': 'Guide private & ture', restaurant: 'Restorante & kafene', 'beach-club': 'Klube plazhi & përvoja' },
    regions: { sarande: 'Sarandë & Riviera', tirana: 'Tiranë & qendër', alps: 'Alpet Shqiptare', 'berat-gjirokaster': 'Berat & Gjirokastër', 'north-east': 'Veri & Lindje', central: 'Shqipëria e Mesme' }
  },

  fr: {
    navVendors: 'Partenaires',
    home: { kicker: 'Nos partenaires', title: 'Ceux qui font votre séjour', text: 'Hôtels, maisons d’hôtes, locations de voiture et guides locaux avec lesquels nous travaillons partout en Albanie — photographiés par nos soins.', button: 'Découvrir les partenaires', become: 'Devenir partenaire' },
    directory: {
      kicker: 'Partenaires Point Albania', title: 'Séjourner, se déplacer et explorer avec nos partenaires',
      lead: 'Un réseau choisi d’hôtels, de locations de voiture, de guides privés et d’expériences locales en Albanie. Chaque partenaire est vérifié par notre équipe.',
      search: 'Rechercher un nom ou un lieu…', allCategories: 'Toutes catégories', allRegions: 'Toutes régions',
      view: 'Voir la fiche', empty: 'Aucun partenaire ne correspond à vos filtres.', results: 'partenaires',
      ctaKicker: 'Pour les entreprises', ctaTitle: 'Vous avez une entreprise en Albanie ?',
      ctaText: 'Rejoignez nos partenaires fondateurs et bénéficiez d’un shooting photo & vidéo professionnel gratuit.',
      ctaButton: 'Devenir partenaire'
    },
    badges: { partner: 'Partenaire vérifié', featured: 'Partenaire en vedette', example: 'Aperçu' },
    detail: {
      back: 'Tous les partenaires', about: 'À propos de ce partenaire', highlights: 'Pourquoi nous le recommandons', gallery: 'Galerie photos',
      facts: 'En bref', category: 'Catégorie', region: 'Région', season: 'Meilleure saison', contactTitle: 'Nous contacter',
      website: 'Visiter le site', whatsapp: 'WhatsApp', contactUs: 'Contacter via Point Albania',
      pending: 'Cette fiche est en préparation avec le partenaire. Contactez-nous pour les réservations.',
      mediaNote: 'Photographies réalisées par Point Albania.',
      exampleNotice: 'Fiche d’aperçu — les coordonnées et contenus définitifs seront confirmés avec le partenaire avant publication.',
      related: 'Autres partenaires', photoCredit: 'Photo : Point Albania'
    },
    forVendors: {
      kicker: 'Pour les entreprises', title: 'Développez votre activité avec Point Albania',
      lead: 'Nous aidons les hôtels, maisons d’hôtes, loueurs de voiture, guides privés et expériences albanaises à toucher des voyageurs en 7 langues — en commençant par des médias professionnels offerts aux premiers partenaires.',
      offerKicker: 'Offre partenaires fondateurs', offerTitle: 'Production photo & vidéo professionnelle gratuite',
      offerText: 'Notre équipe se rend sur place pour créer le contenu dont vous avez besoin : vues aériennes par drone, séquences FPV et photos haute résolution. Vous conservez tous les médias gratuitement, et nous publions une page dédiée en 7 langues avec liens de contact et de réservation.',
      gearTitle: 'Tourné avec un équipement professionnel', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'Comment nous collaborons',
      tiers: [
        { name: 'Partenaire Fondateur · Shooting offert', text: 'Pour les 20 premières entreprises : shooting complet, tous les médias offerts, page dédiée en 7 langues, boutons de contact et présence sur la carte.' },
        { name: 'Partenaire · Listing gratuit', text: 'Page dédiée, liens de contact directs, carte et inclusion dans nos guides de destination.' },
        { name: 'En vedette · Mise en avant', text: 'Placement prioritaire, guides saisonniers, page d’accueil et collaborations réservation.' }
      ],
      stepsTitle: 'Trois étapes simples',
      steps: [
        { title: 'Parlez-nous de votre activité', text: 'Envoyez le formulaire avec votre lieu, catégorie et coordonnées.' },
        { title: 'Nous venons filmer', text: 'Nous organisons une visite avec drone et appareil photo, puis vous livrons les fichiers.' },
        { title: 'Votre page est en ligne', text: 'Nous créons votre page en 7 langues avec réservation et WhatsApp.' }
      ],
      formTitle: 'Postuler comme partenaire', formText: 'Parlez-nous de votre activité : nous vous recontacterons pour organiser le shooting et préparer votre page.',
      name: 'Votre nom', business: 'Nom de l’entreprise', category: 'Catégorie', region: 'Région / ville',
      website: 'Site web ou réseau social', phone: 'Téléphone / WhatsApp', email: 'E-mail',
      shoot: 'Oui, je souhaite le shooting photo & vidéo gratuit', details: 'Parlez-nous de votre activité',
      submit: 'Envoyer la candidature',
      submitting: 'Envoi…',
      submitSuccess: 'Merci ! Votre candidature a été reçue. Nous l’examinerons et vous recontacterons.',
      submitError: 'Impossible d’envoyer votre candidature. Vérifiez les champs et réessayez.',
      note: 'Chaque candidature est vérifiée pour garantir la qualité du réseau. Vos données servent uniquement à vous recontacter.'
    },
    categories: { hotel: 'Hôtels', guesthouse: 'Maisons d’hôtes & Airbnb', 'car-rental': 'Location de voiture & transferts', 'private-guide': 'Guides privés & excursions', restaurant: 'Restaurants & cafés', 'beach-club': 'Clubs de plage & expériences' },
    regions: { sarande: 'Sarandë & Riviera', tirana: 'Tirana & centre', alps: 'Alpes albanaises', 'berat-gjirokaster': 'Berat & Gjirokastër', 'north-east': 'Nord & Est', central: 'Albanie centrale' }
  },

  it: {
    navVendors: 'Partner',
    home: { kicker: 'I nostri partner', title: 'Chi rende speciale il tuo soggiorno', text: 'Hotel, guesthouse, noleggi auto e guide locali con cui lavoriamo in tutta l’Albania — fotografati da noi, consigliati con cura.', button: 'Esplora i partner', become: 'Diventa partner' },
    directory: {
      kicker: 'Partner Point Albania', title: 'Soggiornare, muoversi ed esplorare con i partner locali',
      lead: 'Una rete selezionata di hotel, noleggi auto, guide private ed esperienze locali in Albania. Ogni partner viene verificato dal nostro team.',
      search: 'Cerca per nome o luogo…', allCategories: 'Tutte le categorie', allRegions: 'Tutte le regioni',
      view: 'Vedi scheda', empty: 'Nessun partner corrisponde ai filtri.', results: 'partner',
      ctaKicker: 'Per le aziende', ctaTitle: 'Hai un’attività in Albania?',
      ctaText: 'Diventa partner fondatore e ricevi gratuitamente uno shooting fotografico e video professionale.',
      ctaButton: 'Diventa partner'
    },
    badges: { partner: 'Partner verificato', featured: 'Partner in evidenza', example: 'Anteprima' },
    detail: {
      back: 'Tutti i partner', about: 'Chi è questo partner', highlights: 'Perché lo consigliamo', gallery: 'Galleria foto',
      facts: 'In breve', category: 'Categoria', region: 'Regione', season: 'Stagione migliore', contactTitle: 'Contatti',
      website: 'Visita il sito', whatsapp: 'WhatsApp', contactUs: 'Contatta tramite Point Albania',
      pending: 'Questa scheda è in preparazione con il partner. Contattaci per prenotazioni e dettagli.',
      mediaNote: 'Fotografie realizzate da Point Albania.',
      exampleNotice: 'Scheda di anteprima — dettagli, contatti e contenuti finali saranno confermati con il partner prima della pubblicazione.',
      related: 'Altri partner', photoCredit: 'Foto: Point Albania'
    },
    forVendors: {
      kicker: 'Per le aziende', title: 'Cresci con Point Albania',
      lead: 'Aiutiamo hotel, guesthouse, noleggi auto, guide private ed esperienze albanesi a raggiungere viaggiatori in 7 lingue — partendo da contenuti professionali gratuiti per i primi partner.',
      offerKicker: 'Offerta partner fondatori', offerTitle: 'Produzione foto & video professionale gratuita',
      offerText: 'Il nostro team viene presso la tua attività per creare i contenuti di cui hai bisogno: riprese aeree con drone, sequenze FPV e fotografie ad alta risoluzione. Conservi tutti i file gratuitamente e pubblichiamo una pagina dedicata in 7 lingue con contatti e prenotazioni dirette.',
      gearTitle: 'Girato con attrezzatura professionale', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'Come collaboriamo',
      tiers: [
        { name: 'Partner Fondatore · Shooting gratuito', text: 'Per le prime 20 aziende: shooting completo, tutti i file gratuiti, pagina dedicata in 7 lingue, pulsanti di contatto e presenza sulla mappa.' },
        { name: 'Partner · Scheda gratuita', text: 'Pagina dedicata, contatti diretti, mappa e inclusione nelle guide di destinazione.' },
        { name: 'In evidenza · Priorità', text: 'Posizione prioritaria, guide stagionali, homepage e collaborazioni per prenotazioni.' }
      ],
      stepsTitle: 'Tre semplici passi',
      steps: [
        { title: 'Raccontaci la tua attività', text: 'Invia il modulo con luogo, categoria e contatti.' },
        { title: 'Veniamo a girare', text: 'Organizziamo la visita con drone e fotocamera e ti consegniamo foto e video.' },
        { title: 'La tua pagina è online', text: 'Prepariamo la pagina in 7 lingue collegata a prenotazioni e WhatsApp.' }
      ],
      formTitle: 'Candidati come partner', formText: 'Raccontaci la tua attività: ti ricontatteremo per organizzare lo shooting e preparare la pagina.',
      name: 'Il tuo nome', business: 'Nome dell’attività', category: 'Categoria', region: 'Regione / città',
      website: 'Sito web o social', phone: 'Telefono / WhatsApp', email: 'Email',
      shoot: 'Sì, voglio lo shooting foto & video gratuito', details: 'Raccontaci la tua attività',
      submit: 'Invia candidatura',
      submitting: 'Invio…',
      submitSuccess: 'Grazie! La tua candidatura è stata ricevuta. La esamineremo e ti ricontatteremo.',
      submitError: 'Impossibile inviare la candidatura. Controlla i campi e riprova.',
      note: 'Verifichiamo ogni candidatura per mantenere una rete curata. I tuoi dati servono solo a contattarti.'
    },
    categories: { hotel: 'Hotel', guesthouse: 'Guesthouse & Airbnb', 'car-rental': 'Noleggio auto & transfer', 'private-guide': 'Guide private & tour', restaurant: 'Ristoranti & caffè', 'beach-club': 'Beach club & esperienze' },
    regions: { sarande: 'Sarandë & Riviera', tirana: 'Tirana & centro', alps: 'Alpi albanesi', 'berat-gjirokaster': 'Berat & Gjirokastër', 'north-east': 'Nord & Est', central: 'Albania centrale' }
  },

  de: {
    navVendors: 'Partner',
    home: { kicker: 'Unsere Partner', title: 'Menschen, die Ihren Aufenthalt prägen', text: 'Hotels, Gästehäuser, Mietwagen und lokale Guides, mit denen wir in ganz Albanien zusammenarbeiten — von uns fotografiert, mit Sorgfalt empfohlen.', button: 'Partner entdecken', become: 'Partner werden' },
    directory: {
      kicker: 'Point Albania Partner', title: 'Übernachten, unterwegs sein und entdecken mit lokalen Partnern',
      lead: 'Ein kuratiertes Netzwerk aus Hotels, Mietwagen, privaten Guides und lokalen Erlebnissen in Albanien. Jeder Partner wird vor der Aufnahme von unserem Team geprüft.',
      search: 'Nach Name oder Ort suchen…', allCategories: 'Alle Kategorien', allRegions: 'Alle Regionen',
      view: 'Profil ansehen', empty: 'Keine Partner entsprechen Ihren Filtern.', results: 'Partner',
      ctaKicker: 'Für Unternehmen', ctaTitle: 'Sie haben ein Unternehmen in Albanien?',
      ctaText: 'Werden Sie Gründungspartner und erhalten Sie ein kostenloses professionelles Foto- & Videoshooting.',
      ctaButton: 'Partner werden'
    },
    badges: { partner: 'Verifizierter Partner', featured: 'Empfohlener Partner', example: 'Vorschau' },
    detail: {
      back: 'Alle Partner', about: 'Über diesen Partner', highlights: 'Warum wir ihn empfehlen', gallery: 'Fotogalerie',
      facts: 'Auf einen Blick', category: 'Kategorie', region: 'Region', season: 'Beste Saison', contactTitle: 'Kontakt',
      website: 'Webseite besuchen', whatsapp: 'WhatsApp', contactUs: 'Kontakt über Point Albania',
      pending: 'Dieses Profil wird mit dem Partner vorbereitet. Für Buchungen und Details kontaktieren Sie uns.',
      mediaNote: 'Fotografie von Point Albania.',
      exampleNotice: 'Vorschaueintrag — endgültige Angaben und Kontaktlinks werden vor Veröffentlichung mit dem Partner bestätigt.',
      related: 'Weitere Partner', photoCredit: 'Foto: Point Albania'
    },
    forVendors: {
      kicker: 'Für Unternehmen', title: 'Wachsen Sie mit Point Albania',
      lead: 'Wir helfen albanischen Hotels, Gästehäusern, Autovermietungen, Guides und Erlebnissen, Reisende in 7 Sprachen zu erreichen — beginnend mit kostenlosen professionellen Medien für die ersten Partner.',
      offerKicker: 'Gründungspartner-Angebot', offerTitle: 'Kostenlose professionelle Foto- & Videoproduktion',
      offerText: 'Unser Team kommt zu Ihrem Unternehmen und erstellt die benötigten Inhalte: Drohnenaufnahmen, FPV-Filme und hochauflösende Fotos. Sie erhalten alle Medien kostenlos, und wir veröffentlichen eine eigene Seite in 7 Sprachen mit direkten Kontakt- und Buchungslinks.',
      gearTitle: 'Mit professioneller Ausrüstung gedreht', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'So arbeiten wir zusammen',
      tiers: [
        { name: 'Gründungspartner · Gratis-Shooting', text: 'Für die ersten 20 Unternehmen: komplettes Foto- & Videoshooting, alle Medien kostenlos, eigene Seite in 7 Sprachen, Kontaktbuttons und Kartenplatzierung.' },
        { name: 'Partner · Kostenloser Eintrag', text: 'Eigene Seite, direkte Kontaktlinks, Kartenpunkt und Aufnahme in Reiseführer.' },
        { name: 'Empfohlen · Aufmerksamkeit', text: 'Priorisierte Platzierung, saisonale Guides, Startseite und Buchungskooperationen.' }
      ],
      stepsTitle: 'Drei einfache Schritte',
      steps: [
        { title: 'Erzählen Sie uns von Ihrem Unternehmen', text: 'Senden Sie das Formular mit Ort, Kategorie und Kontaktdaten.' },
        { title: 'Wir drehen vor Ort', text: 'Wir vereinbaren einen Termin mit Drohne und Kamera und übergeben Ihnen die Dateien.' },
        { title: 'Ihre Seite geht live', text: 'Wir erstellen Ihre Seite in 7 Sprachen mit Buchungs- und WhatsApp-Links.' }
      ],
      formTitle: 'Als Partner bewerben', formText: 'Erzählen Sie uns von Ihrem Unternehmen — wir melden uns für Shooting und Seitenvorbereitung.',
      name: 'Ihr Name', business: 'Unternehmensname', category: 'Kategorie', region: 'Region / Stadt',
      website: 'Webseite oder Social Media', phone: 'Telefon / WhatsApp', email: 'E-Mail',
      shoot: 'Ja, ich möchte das kostenlose Foto- & Videoshooting', details: 'Erzählen Sie uns von Ihrem Unternehmen',
      submit: 'Bewerbung senden',
      submitting: 'Wird gesendet…',
      submitSuccess: 'Danke! Ihre Bewerbung ist eingegangen. Wir prüfen sie und melden uns bei Ihnen.',
      submitError: 'Die Bewerbung konnte nicht gesendet werden. Bitte prüfen Sie die Felder und versuchen Sie es erneut.',
      note: 'Wir prüfen jede Bewerbung, um das Netzwerk hochwertig zu halten. Ihre Daten dienen nur der Kontaktaufnahme.'
    },
    categories: { hotel: 'Hotels', guesthouse: 'Gästehäuser & Airbnb', 'car-rental': 'Mietwagen & Transfers', 'private-guide': 'Private Guides & Touren', restaurant: 'Restaurants & Cafés', 'beach-club': 'Beachclubs & Erlebnisse' },
    regions: { sarande: 'Sarandë & Riviera', tirana: 'Tirana & Zentrum', alps: 'Albanische Alpen', 'berat-gjirokaster': 'Berat & Gjirokastër', 'north-east': 'Nord & Ost', central: 'Zentralalbanien' }
  },

  ru: {
    navVendors: 'Партнёры',
    home: { kicker: 'Наши партнёры', title: 'Люди, которые делают поездку особенной', text: 'Отели, гостевые дома, прокат авто и частные гиды по всей Албании — снятые нами и рекомендованные с заботой.', button: 'Смотреть партнёров', become: 'Стать партнёром' },
    directory: {
      kicker: 'Партнёры Point Albania', title: 'Проживание, транспорт и впечатления от местных партнёров',
      lead: 'Отобранная сеть отелей, проката авто, частных гидов и локальных впечатлений в Албании. Каждый партнёр проверяется нашей командой.',
      search: 'Поиск по названию или месту…', allCategories: 'Все категории', allRegions: 'Все регионы',
      view: 'Открыть страницу', empty: 'Нет партнёров по вашим фильтрам.', results: 'партнёров',
      ctaKicker: 'Для бизнеса', ctaTitle: 'У вас бизнес в Албании?',
      ctaText: 'Станьте партнёром-основателем и получите бесплатную профессиональную фото- и видеосъёмку.',
      ctaButton: 'Стать партнёром'
    },
    badges: { partner: 'Проверенный партнёр', featured: 'Рекомендуемый партнёр', example: 'Предпросмотр' },
    detail: {
      back: 'Все партнёры', about: 'О партнёре', highlights: 'Почему мы рекомендуем', gallery: 'Фотогалерея',
      facts: 'Кратко', category: 'Категория', region: 'Регион', season: 'Лучший сезон', contactTitle: 'Связаться',
      website: 'Перейти на сайт', whatsapp: 'WhatsApp', contactUs: 'Написать через Point Albania',
      pending: 'Страница готовится вместе с партнёром. Для бронирования свяжитесь с нами.',
      mediaNote: 'Фотография: Point Albania.',
      exampleNotice: 'Демо-страница — окончательные данные и контакты будут согласованы с партнёром перед публикацией.',
      related: 'Другие партнёры', photoCredit: 'Фото: Point Albania'
    },
    forVendors: {
      kicker: 'Для бизнеса', title: 'Развивайте бизнес с Point Albania',
      lead: 'Мы помогаем албанским отелям, гостевым домам, прокату авто, гидам и локальным проектам привлекать путешественников на 7 языках — начиная с бесплатной профессиональной съёмки для первых партнёров.',
      offerKicker: 'Предложение для первых партнёров', offerTitle: 'Бесплатная профессиональная фото- и видеосъёмка',
      offerText: 'Наша команда приезжает к вам и создаёт контент: аэросъёмка с дрона, кинематографичные FPV-полёты и фотографии высокого разрешения. Все материалы остаются у вас бесплатно, а мы публикуем отдельную страницу на 7 языках с прямыми ссылками для связи и бронирования.',
      gearTitle: 'Снято профессиональной техникой', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'Форматы сотрудничества',
      tiers: [
        { name: 'Партнёр-основатель · Съёмка бесплатно', text: 'Для первых 20 компаний: полная фото- и видеосъёмка, все файлы бесплатно, страница на 7 языках, кнопки связи и точка на карте.' },
        { name: 'Партнёр · Бесплатное размещение', text: 'Отдельная страница, прямые контакты, точка на карте и упоминание в гидах.' },
        { name: 'Рекомендуемый · Приоритет', text: 'Приоритетное размещение, сезонные гиды, главная страница и партнёрство по бронированиям.' }
      ],
      stepsTitle: 'Три простых шага',
      steps: [
        { title: 'Расскажите о бизнесе', text: 'Отправьте форму с регионом, категорией и контактами.' },
        { title: 'Мы приезжаем на съёмку', text: 'Согласуем визит с дроном и камерой и передадим вам файлы.' },
        { title: 'Страница публикуется', text: 'Создаём страницу на 7 языках со ссылками на бронирование и WhatsApp.' }
      ],
      formTitle: 'Стать партнёром', formText: 'Расскажите о вашем бизнесе — мы свяжемся с вами, чтобы согласовать съёмку и подготовить страницу.',
      name: 'Ваше имя', business: 'Название компании', category: 'Категория', region: 'Регион / город',
      website: 'Сайт или соцсети', phone: 'Телефон / WhatsApp', email: 'Email',
      shoot: 'Да, хочу бесплатную фото- и видеосъёмку', details: 'Расскажите о вашем бизнесе',
      submit: 'Отправить заявку',
      submitting: 'Отправка…',
      submitSuccess: 'Спасибо! Ваша заявка получена. Мы рассмотрим её и свяжемся с вами.',
      submitError: 'Не удалось отправить заявку. Проверьте поля и попробуйте снова.',
      note: 'Мы проверяем каждую заявку, чтобы сеть оставалась качественной. Данные используются только для связи с вами.'
    },
    categories: { hotel: 'Отели', guesthouse: 'Гостевые дома & Airbnb', 'car-rental': 'Прокат авто & трансферы', 'private-guide': 'Частные гиды & туры', restaurant: 'Рестораны & кафе', 'beach-club': 'Пляжные клубы & впечатления' },
    regions: { sarande: 'Саранда & Ривьера', tirana: 'Тирана & центр', alps: 'Албанские Альпы', 'berat-gjirokaster': 'Берат & Гирокастра', 'north-east': 'Север & Восток', central: 'Центральная Албания' }
  },

  he: {
    navVendors: 'שותפים',
    home: { kicker: 'השותפים שלנו', title: 'אנשים שהופכים את השהות למיוחדת', text: 'מלונות, אכסניות, השכרת רכב ומדריכים מקומיים שאנחנו עובדים איתם בכל אלבניה — מצולמים על ידינו ומומלצים בקפידה.', button: 'לגלות שותפים', become: 'הפכו לשותפים' },
    directory: {
      kicker: 'שותפי Point Albania', title: 'לינה, תחבורה וחוויות עם שותפים מקומיים',
      lead: 'רשת נבחרת של מלונות, השכרת רכב, מדריכים פרטיים וחוויות מקומיות באלבניה. כל שותף נבדק על ידי הצוות שלנו לפני הצטרפות.',
      search: 'חיפוש לפי שם או מקום…', allCategories: 'כל הקטגוריות', allRegions: 'כל האזורים',
      view: 'לצפייה בפרופיל', empty: 'אין שותפים התואמים לסינון.', results: 'שותפים',
      ctaKicker: 'לעסקים', ctaTitle: 'יש לכם עסק באלבניה?',
      ctaText: 'הצטרפו לשותפים המייסדים וקבלו צילום מקצועי חינם של העסק שלכם.',
      ctaButton: 'הפכו לשותפים'
    },
    badges: { partner: 'שותף מאומת', featured: 'שותף מוביל', example: 'תצוגה מקדימה' },
    detail: {
      back: 'כל השותפים', about: 'על השותף', highlights: 'למה אנחנו ממליצים', gallery: 'גלריית תמונות',
      facts: 'בקצרה', category: 'קטגוריה', region: 'אזור', season: 'העונה הטובה ביותר', contactTitle: 'יצירת קשר',
      website: 'לאתר', whatsapp: 'וואטסאפ', contactUs: 'יצירת קשר דרך Point Albania',
      pending: 'הפרופיל מוכן יחד עם השותף. לפרטים והזמנות צרו קשר איתנו.',
      mediaNote: 'צילום: Point Albania.',
      exampleNotice: 'רישום לתצוגה מקדימה — הפרטים וקישורי הקשר יאושרו עם השותף לפני הפרסום.',
      related: 'שותפים נוספים', photoCredit: 'תמונה: Point Albania'
    },
    forVendors: {
      kicker: 'לעסקים', title: 'צמחו עם Point Albania',
      lead: 'אנחנו עוזרים למלונות, אכסניות, השכרת רכב, מדריכים פרטיים וחוויות באלבניה להגיע לתיירים ב־7 שפות — החל מצילום מקצועי חינם לשותפים הראשונים.',
      offerKicker: 'הצעת שותפים מייסדים', offerTitle: 'הפקת תמונות ווידאו מקצועית בחינם',
      offerText: 'הצוות שלנו מגיע לעסק שלכם ויוצר את התוכן הנדרש: צילום רחפן, מעופי FPV קולנועיים ותמונות באיכות גבוהה. כל המדיה נשארת אצלכם בחינם, ואנחנו מפרסמים עמוד ייעודי ב־7 שפות עם קישורי קשר והזמנה ישירים.',
      gearTitle: 'מצולם בציוד מקצועי', gearNote: 'DJI Mini 5 Pro · Avata 360 · Sony A7 V',
      tiersTitle: 'אופני שיתוף פעולה',
      tiers: [
        { name: 'שותף מייסד · צילום חינם', text: 'ל־20 העסקים הראשונים: צילום מלא של תמונות ווידאו, כל הקבצים בחינם, עמוד ייעודי ב־7 שפות, כפתורי קשר ומיקום במפה.' },
        { name: 'שותף · רישום חינם', text: 'עמוד ייעודי, קישורי קשר ישירים, סימון במפה והכללה במדריכים.' },
        { name: 'מוביל · קידום', text: 'מיקום עדיף, מדריכים עונתיים, דף הבית ושיתופי פעולה להזמנות.' }
      ],
      stepsTitle: 'שלושה שלבים פשוטים',
      steps: [
        { title: 'ספרו לנו על העסק', text: 'שלחו את הטופס עם האזור, הקטגוריה ופרטי הקשר.' },
        { title: 'אנחנו מגיעים לצלם', text: 'נתאם ביקור עם רחפן ומצלמה ונמסור לכם את הקבצים.' },
        { title: 'העמוד שלכם עולה לאוויר', text: 'נבנה עמוד ב־7 שפות עם קישורי הזמנה ווואטסאפ.' }
      ],
      formTitle: 'הגישו מועמדות כשותף', formText: 'ספרו לנו על העסק וניצור קשר לתיאום הצילום והכנת העמוד.',
      name: 'שמכם', business: 'שם העסק', category: 'קטגוריה', region: 'אזור / עיר',
      website: 'אתר או רשת חברתית', phone: 'טלפון / וואטסאפ', email: 'אימייל',
      shoot: 'כן, אני רוצה את הצילום החינמי', details: 'ספרו לנו על העסק',
      submit: 'שליחת מועמדות',
      submitting: 'שולח…',
      submitSuccess: 'תודה! המועמדות שלכם התקבלה. נבדוק אותה וניצור עמכם קשר.',
      submitError: 'לא ניתן היה לשלוח את המועמדות. בדקו את השדות ונסו שוב.',
      note: 'אנחנו בודקים כל בקשה כדי לשמור על רשת איכותית. הפרטים ישמשו רק ליצירת קשר איתכם.'
    },
    categories: { hotel: 'מלונות', guesthouse: 'אכסניות & Airbnb', 'car-rental': 'השכרת רכב & העברות', 'private-guide': 'מדריכים פרטיים & טיולים', restaurant: 'מסעדות & בתי קפה', 'beach-club': 'מועדוני חוף & חוויות' },
    regions: { sarande: 'סרנדה & הריביירה', tirana: 'טירנה & מרכז', alps: 'האלפים האלבניים', 'berat-gjirokaster': 'בראט & ג’ירוקסטר', 'north-east': 'צפון & מזרח', central: 'אלבניה המרכזית' }
  }
};

export function getVendorDict(locale: Locale): VendorDict {
  return vendorTranslations[locale];
}
