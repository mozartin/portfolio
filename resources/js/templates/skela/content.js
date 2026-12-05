const asset = (name) => `/images/templates/skela/${name}`;

export const content = {
    mark: 'Skela',
    tagline: 'Specialisten in gevelbouw',
    lang: 'nl',
    siteUrl: 'http://www.skela.nl/',
    // From facebook.com/skela.nl intro (public page)
    email: 'info@skela.nl',
    phone: '06 36546306',
    phoneHref: 'tel:+31636546306',
    facebookUrl: 'https://www.facebook.com/skela.nl/',
    address: null,
    copyrightYear: 2020,

    meta: {
        title: 'Skela — Specialisten in gevelbouw',
        description:
            'Montagebedrijf gespecialiseerd in aluminium kozijnen, aluminium vliesgevels, HSB-elementen en glasdaken. Vraag een offerte aan.',
        ogTitle: 'Skela — Specialisten in gevelbouw',
        ogDescription:
            'Montage van aluminium kozijnen, vliesgevels, HSB-elementen en glasdaken. Partner voor aannemers, architecten en ontwikkelaars.',
    },

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Diensten', path: '/diensten' },
        { label: 'Projecten', path: '/projecten' },
        { label: 'Over ons', path: '/over-ons' },
        { label: 'Contact', path: '/contact' },
    ],

    cta: 'Offerte aanvragen',
    ctaPath: '/offerte',

    logo: asset('logo.png'),
    logoAlt: 'Skela — Specialisten in gevelbouw',

    services: [
        {
            id: 'kozijnen',
            slug: 'aluminium-kozijnen',
            path: '/diensten/aluminium-kozijnen',
            name: 'Aluminium kozijnen',
            short: 'Kozijnen',
            navLabel: 'Kozijnen',
            eyebrow: 'Montage · aluminium',
            summary:
                'Nauwkeurige montage van aluminium kozijnen voor nieuwbouw en renovatie — strak, winddicht en afgestemd op het gevelsysteem.',
            heroImage: asset('aluminium-frames.webp'),
            heroAlt: 'Modern interieur met aluminium raamprofielen en glas',
            panelImage: asset('window-profile.webp'),
            panelAlt: 'Detail van aluminium raamprofiel en glas',
            image: asset('aluminium-frames.webp'),
            install: [
                'Aluminium raam- en deurkozijnen',
                'Inbouw in bestaande en nieuwe gevels',
                'Aansluiting op dampremmende lagen en waterkering',
                'Afwerking van aansluitnaden en dorpels',
            ],
            benefits: [
                {
                    title: 'Strakke lijnen',
                    text: 'Aluminium profielen geven smalle zichtlijnen en een rustig gevelbeeld.',
                },
                {
                    title: 'Montage op maat',
                    text: 'Elk element wordt gecontroleerd op maat, vlakheid en aansluiting voordat het vastzit.',
                },
                {
                    title: 'Duurzaam in gebruik',
                    text: 'Stabiele montage beperkt nadenproblemen en onderhoud achteraf.',
                },
            ],
            process: [
                'Opmeten van openingen en referentiepunten',
                'Controle van ondergrond en bevestigingspunten',
                'Plaatsen, uitlijnen en verankeren van de elementen',
                'Afdichting, afwerking en eindcontrole',
            ],
            applications: [
                'Woningbouw en appartementen',
                'Utiliteitsbouw',
                'Renovatie van bestaande gevels',
            ],
            faq: [
                {
                    q: 'Werken jullie met voorgeschreven systemen?',
                    a: 'Ja. Wij monteren volgens de specificatie van het project en de leverancier. Welk profielmerk van toepassing is, stemmen we af op tekening en planning.',
                },
                {
                    q: 'Kunnen kozijnen in een bewoonde situatie?',
                    a: 'Renovatie in bewoonde situaties is mogelijk. We plannen fasering, bereikbaarheid en bescherming van de omgeving vooraf.',
                },
            ],
        },
        {
            id: 'vliesgevels',
            slug: 'aluminium-vliesgevels',
            path: '/diensten/aluminium-vliesgevels',
            name: 'Aluminium vliesgevels',
            short: 'Vliesgevels',
            navLabel: 'Vliesgevels',
            eyebrow: 'Montage · vliesgevel',
            summary:
                'Montage van aluminium vliesgevels: panel voor panel, met aandacht voor uitlijning, waterdichtheid en de ritmiek van de gevel.',
            heroImage: asset('curtain-wall.webp'),
            heroAlt: 'Moderne glazen vliesgevel met aluminium muntijnen',
            panelImage: asset('facade-grid.webp'),
            panelAlt: 'Gevelraster van glas en aluminium',
            image: asset('curtain-wall.webp'),
            install: [
                'Stick- en unitized vliesgevelsystemen',
                'Glazen en gesloten panelen',
                'Mullion-transom uitlijning',
                'Dichtingen, afwatering en afwerking',
            ],
            benefits: [
                {
                    title: 'Gevelritme',
                    text: 'Strakke muntijnen en gelijke voegen bepalen hoe de gevel leest vanaf de straat.',
                },
                {
                    title: 'Technische discipline',
                    text: 'Water, wind en thermische beweging krijgen aandacht bij elke aansluiting.',
                },
                {
                    title: 'Samenwerking op de bouwplaats',
                    text: 'Heldere afstemming met aannemer, engineer en leverancier houdt de planning haalbaar.',
                },
            ],
            process: [
                'Controle van ankers, maatvoering en referentieassen',
                'Opbouw van muntijnen en horizontale profielen',
                'Inzetten van glas- en gevelelementen',
                'Afdichting, afwerking en oplevering',
            ],
            applications: [
                'Kantoor- en utiliteitsgevels',
                'Hoogbouw en middellange gevels',
                'Combinaties met aluminium kozijnen',
            ],
            faq: [
                {
                    q: 'Monteren jullie alleen of ook leveren?',
                    a: 'Skela is gericht op montage. Levering van systemen verloopt via de projectafspraken met aannemer of leverancier.',
                },
                {
                    q: 'Hoe gaan jullie om met toleranties?',
                    a: 'We toetsen de bouwplaatsmaatvoering aan de engineering en signaleren afwijkingen voordat elementen vastzitten.',
                },
            ],
        },
        {
            id: 'hsb',
            slug: 'hsb-elementen',
            path: '/diensten/hsb-elementen',
            name: 'HSB-elementen',
            short: 'HSB',
            navLabel: 'HSB-elementen',
            eyebrow: 'Montage · houtskeletbouw',
            summary:
                'Plaatsen van HSB-elementen met aandacht voor maatvastheid, aansluiting op de dragende constructie en een schone gevelopbouw.',
            heroImage: asset('timber-frame.webp'),
            heroAlt: 'Houtskeletbouw frame tijdens montage op de bouwplaats',
            panelImage: asset('timber-frame.webp'),
            panelAlt: 'Houten skeletelementen in opbouw',
            image: asset('timber-frame.webp'),
            install: [
                'Prefab HSB-wand- en gevelelementen',
                'Positionering op fundering of verdiepingsvloer',
                'Verankering en uitlijning',
                'Aansluiting op kozijnen en gevelafwerking',
            ],
            benefits: [
                {
                    title: 'Snelheid op de bouwplaats',
                    text: 'Prefab elementen verkorten de montagefase wanneer maatvoering en logistiek kloppen.',
                },
                {
                    title: 'Precisie',
                    text: 'Elementen worden gezet volgens de engineering, met controle op loft en vlakheid.',
                },
                {
                    title: 'Integratie',
                    text: 'HSB vormt vaak de basis voor kozijnen of gevelbekleding — die overgang plannen we mee.',
                },
            ],
            process: [
                'Intake van tekeningen en elementenlijst',
                'Controle van opleggingen en bevestigingspunten',
                'Hijsen, plaatsen en verankeren',
                'Aansluitingen en gereedmelding voor volgende vakdisciplines',
            ],
            applications: [
                'Woningbouw in houtskeletbouw',
                'Optoppingen en lichte gevels',
                'Hybride bouwsystemen',
            ],
            faq: [
                {
                    q: 'Werken jullie met prefab-leveranciers?',
                    a: 'Ja. We monteren volgens de elementtekeningen en afspraken met de prefableverancier en hoofdaannemer.',
                },
                {
                    q: 'Is hijsmaterieel inbegrepen?',
                    a: 'Hijsvoorzieningen maken deel uit van de projectafspraken. We stemmen bereik, gewichten en hijsmomenten vooraf af.',
                },
            ],
        },
        {
            id: 'glasdaken',
            slug: 'glasdaken',
            path: '/diensten/glasdaken',
            name: 'Glasdaken',
            short: 'Glasdaken',
            navLabel: 'Glas daken',
            eyebrow: 'Montage · glasdak',
            summary:
                'Montage van glasdaken en lichtstraten: heldere details, gecontroleerde afwatering en een nette aansluiting op de gevel.',
            heroImage: asset('site-gallery.webp'),
            heroAlt: 'Stalen constructie met glasdak en lichtinval',
            panelImage: asset('glass-roof.webp'),
            panelAlt: 'Architecturaal glasdak met geometrische structuur',
            image: asset('glass-roof.webp'),
            install: [
                'Glasdak- en lichtstraatconstructies',
                'Glazen panelen in aluminium of stalen draagsystemen',
                'Dichtingen en afwatering',
                'Aansluiting op opstanden en gevel',
            ],
            benefits: [
                {
                    title: 'Licht zonder compromis',
                    text: 'Een glasdak vraagt om zuivere montage: vlak, dicht en visueel rustig.',
                },
                {
                    title: 'Detailgericht',
                    text: 'Overlappen, gootlijnen en dilataties bepalen of het dak blijft presteren.',
                },
                {
                    title: 'Ervaring met hoogtewerk',
                    text: 'Montage op hoogte vraagt planning, bereikbaarheid en veilige werkvolgorde.',
                },
            ],
            process: [
                'Opname van opstanden en maatvoering',
                'Montage van draagprofielen',
                'Plaatsen van glaspanelen',
                'Afdichting, waterproef en oplevering',
            ],
            applications: [
                'Atria en entrees',
                'Uitbouwen en serres',
                'Utiliteit met daglichtbehoefte',
            ],
            faq: [
                {
                    q: 'Monteren jullie ook bestaande glasdaken opnieuw?',
                    a: 'Vervanging of herplaatsing van glas is mogelijk binnen een renovatieopdracht. We beoordelen eerst draagvermogen, bereik en veiligheid.',
                },
                {
                    q: 'Hoe wordt waterdichtheid geborgd?',
                    a: 'Via de juiste volgorde van dichtingen, afwatering en eindcontrole. Bij twijfel plannen we een gerichte waterproef.',
                },
            ],
        },
    ],

    usp: [
        {
            title: 'Specialisten in gevelbouw',
            text: 'Montagebedrijf voor aluminium kozijnen, aluminium vliesgevels, HSB-elementen en glasdaken.',
        },
        {
            title: 'Panel voor panel',
            text: 'Elk element wordt gezet, uitgelijnd en gecontroleerd voordat we doorgaan.',
        },
        {
            title: 'Voor bouwprofessionals',
            text: 'Duidelijke afstemming met aannemers, architecten en ontwikkelaars.',
        },
    ],

    process: {
        eyebrow: 'Werkwijze',
        title: 'Van meting tot oplevering',
        lede: 'Vijf stappen. Eén doorlopende lijn van maatvoering naar een gecontroleerde oplevering.',
        steps: [
            {
                num: '01',
                title: 'Opmeten',
                text: 'Openingen, ankers en referentiepunten vastleggen. Afwijkingen signaleren vóór productie of montage.',
                image: asset('construction-site.webp'),
                alt: 'Bouwplaats met steigers en gevelopbouw',
            },
            {
                num: '02',
                title: 'Engineering',
                text: 'Afstemming met tekeningen, toleranties en bevestigingsdetails. Geen gokwerk op de steiger.',
                image: asset('timber-frame.webp'),
                alt: 'Constructieve opbouw in houtskeletbouw',
            },
            {
                num: '03',
                title: 'Productie',
                text: 'Elementen komen klaar voor montage. Wij toetsen levering aan planning en specificatie.',
                image: asset('window-profile.webp'),
                alt: 'Aluminium raamprofiel gereed voor montage',
            },
            {
                num: '04',
                title: 'Montage',
                text: 'Plaatsen, uitlijnen, verankeren en afdichten — in de juiste volgorde, met oog voor het gevelbeeld.',
                image: asset('installer-work.webp'),
                alt: 'Monteurs aan het werk op de bouwplaats',
            },
            {
                num: '05',
                title: 'Oplevering',
                text: 'Eindcontrole op aansluitingen, werking en netheid. Klaar voor volgende disciplines of gebruik.',
                image: asset('atrium.webp'),
                alt: 'Afgewerkt interieur met glas en daglicht',
            },
        ],
    },

    projects: [
        {
            slug: 'vliesgevel-kader',
            title: 'Vliesgevel — utiliteit',
            service: 'vliesgevels',
            serviceLabel: 'Aluminium vliesgevels',
            type: 'Utiliteit',
            summary:
                'Glazen vliesgevel in een metalkader: strakke muntijnen, gecontroleerde voegen en een rustig glasbeeld op utiliteitsschaal.',
            image: asset('project-glass-frame.webp'),
            alt: 'Moderne glazen vliesgevel in bronzen metalkader',
            gallery: [
                { src: asset('project-glass-frame.webp'), alt: 'Voorzijde van de glazen vliesgevel' },
                { src: asset('project-copper-atrium.webp'), alt: 'Aangrenzend gevelvolume met atriumglas' },
                { src: asset('project-glass-install.webp'), alt: 'Glasplaatsing op de bouwplaats' },
            ],
            narrative:
                'Bij vliesgevelmontage telt de lijnvoering even zwaar als de dichtingen. Dit type werk vraagt om maatcontrole, schone bevestiging en een montagevolgorde die het ritme van de gevel bewaart.',
            facts: {
                type: 'Aluminium vliesgevel',
                sector: 'Utiliteit',
            },
            note: 'Bouwplaatsfoto’s van Skela. Opdrachtgever, locatie en jaar nog door de eigenaar in te vullen.',
        },
        {
            slug: 'gevel-atrium',
            title: 'Gevel & atriumglas — utiliteit',
            service: 'vliesgevels',
            serviceLabel: 'Aluminium vliesgevels',
            type: 'Utiliteit',
            summary:
                'Metalen gevelbanden gecombineerd met atriumglas — montage die detail, waterdichtheid en het gevelbeeld samen houdt.',
            image: asset('project-copper-atrium.webp'),
            alt: 'Utiliteitsgebouw met metalen gevel en glazen atrium',
            gallery: [
                { src: asset('project-copper-atrium.webp'), alt: 'Overzicht van gevel en atrium' },
                { src: asset('project-glass-frame.webp'), alt: 'Detail van de glazen gevelkop' },
                { src: asset('project-glass-install.webp'), alt: 'Montage van glas op hoogte' },
            ],
            narrative:
                'Grote glasvlakken en metalen geveldelen vragen om een vaste volgorde: referentiepunten, hijsen, uitlijnen, verankeren en afdichten — zonder het gevelritme te breken.',
            facts: {
                type: 'Gevelmontage / atriumglas',
                sector: 'Utiliteit',
            },
            note: 'Bouwplaatsfoto’s van Skela. Projectgegevens volgen zodra de eigenaar ze bevestigt.',
        },
        {
            slug: 'glasplaatsing-bouwplaats',
            title: 'Glasplaatsing — bouwplaats',
            service: 'kozijnen',
            serviceLabel: 'Aluminium kozijnen',
            type: 'Montage',
            summary:
                'Glas plaatsen met zuignaptechniek vanaf de steiger — maatvast, gecontroleerd en met oog voor het gevelpaneel.',
            image: asset('project-glass-install.webp'),
            alt: 'Monteur van Skela plaatst glas vanaf de steiger',
            gallery: [
                { src: asset('project-glass-install.webp'), alt: 'Glasplaatsing met zuignapapparaat' },
                { src: asset('project-glass-frame.webp'), alt: 'Gerealiseerde glazen gevel' },
                { src: asset('project-copper-atrium.webp'), alt: 'Utiliteitsgevel in context' },
            ],
            narrative:
                'Op de steiger telt elke millimeter. Glas wordt gehesen, gepositioneerd en vastgezet in de juiste volgorde — zodat panelen, naden en het gevelbeeld kloppen.',
            facts: {
                type: 'Glasplaatsing',
                sector: 'Bouwplaats',
            },
            note: 'Bouwplaatsfoto van Skela. Opdrachtgever en locatie nog aan te vullen.',
        },
    ],

    home: {
        eyebrow: 'Montage · gevelbouw · Nederland',
        title: 'Gevels die strak staan.',
        // Aligned with Facebook intro: montagebedrijf · aluminium kozijnen · vliesgevels · HSB · glasdaken
        lede: 'Montagebedrijf gespecialiseerd in aluminium kozijnen, aluminium vliesgevels, HSB-elementen en glasdaken. Precies, kalm en afgestemd op de bouwplaats.',
        primary: 'Offerte aanvragen',
        secondary: 'Bekijk diensten',
        heroImage: asset('hero-facade.webp'),
        heroAlt: 'Moderne glazen gevel van een hoogbouw',
        heroCredit: null,
        bandTitle: 'Specialisten in gevelbouw',
        bandText:
            'Van eerste maatcontrole tot oplevering: montage die het ontwerp recht doet en de planning respecteert.',
    },

    // Facebook page facts used for alignment (posts are mostly untitled site photos)
    social: {
        facebook: {
            url: 'https://www.facebook.com/skela.nl/',
            intro:
                'Montage bedrijf. Wij zijn gespecialiseerd in montage van aluminium kozijnen, aluminium vliesgevels, HSB elementen, glas daken',
            followersNote: '62 volgers op Facebook (publieke pagina)',
            postThemes: [
                'Bouwplaatsfoto’s van gevelmontage en glazen gevels in aanbouw',
                'Coverfoto met utiliteitsbouw, kraan en aluminium/glasgevel (september 2022)',
                'Albums met montagewerk zonder projecttitels of locaties in de captions',
            ],
        },
    },

    diensten: {
        eyebrow: 'Diensten',
        title: 'Vier montage disciplines.',
        lede: 'Kies de discipline die bij uw project past — of combineer ze in één offerteaanvraag.',
        heroImage: asset('facade-grid.webp'),
        heroAlt: 'Gevelraster van een modern woongebouw',
    },

    projectenPage: {
        eyebrow: 'Projecten',
        title: 'Montage in beeld.',
        lede: 'Selectie van representatieve montagebeelden per discipline. Concrete projectgegevens vullen we aan zodra ze bevestigd zijn.',
        heroImage: asset('project-glass-frame.webp'),
        heroAlt: 'Glazen vliesgevel in bronzen metalkader — utiliteitsbouw',
    },

    overOns: {
        eyebrow: 'Over ons',
        title: 'Montage met discipline.',
        lede: 'Skela is een montagebedrijf in gevelbouw — gespecialiseerd in aluminium kozijnen, aluminium vliesgevels, HSB-elementen en glasdaken.',
        heroImage: asset('installer-work.webp'),
        heroAlt: 'Team aan het werk op een bouwplaats',
        storyImage: asset('project-glass-install.webp'),
        storyImageAlt: 'Skela-monteur plaatst glas vanaf de steiger',
        storyTitle: 'Wie we zijn',
        storyEyebrow: 'Bedrijf',
        story: [
            {
                html: 'Skela is een <strong>montagebedrijf in gevelbouw</strong>, gespecialiseerd in aluminium kozijnen, aluminium vliesgevels, HSB-elementen en glasdaken. Op de site staan daarnaast ook deuren en schuifdeuren.',
            },
            {
                html: 'We werken vanuit de bouwplaats: <strong>gevels in aanbouw</strong>, glas en aluminium op hoogte — met oog voor maatvoering, volgorde en een rustig gevelbeeld.',
            },
            {
                html: 'Adres, KvK en certificeringen zijn nog niet publiek — die vullen we aan zodra de eigenaar ze bevestigt.',
            },
        ],
        werkwijze: [
            {
                title: 'Voorbereiding',
                text: 'Tekeningen, maatvoering en logistiek vooraf. Geen improvisatie op hoogte.',
            },
            {
                title: 'Uitvoering',
                text: 'Element voor element monteren, uitlijnen en vastzetten volgens specificatie.',
            },
            {
                title: 'Oplevering',
                text: 'Controle op aansluitingen en netheid, klaar voor volgende stappen op de bouw.',
            },
        ],
        kwaliteit:
            'Kwaliteit en veiligheid zijn inherent aan gevelmontage. Specifieke certificeringen (zoals VCA of ISO) zijn niet vermeld op skela.nl — die vullen we aan zodra de eigenaar ze bevestigt.',
        kwaliteitImage: asset('project-copper-atrium.webp'),
        kwaliteitImageAlt: 'Utiliteitsgevel met metalen bekleding en atriumglas',
    },

    contact: {
        eyebrow: 'Contact',
        title: 'Neem contact op',
        lede: 'Bel, mail of gebruik het formulier. Voor een gerichte prijsindicatie start u de offerteaanvraag.',
        heroImage: asset('dutch-architecture.webp'),
        heroAlt: 'Nederlandse architectuur met baksteen en glas',
        formNote:
            'Telefoon en e-mail zoals op facebook.com/skela.nl. Adres volgt zodra de eigenaar het bevestigt.',
        siteLabel: 'Website',
        siteValue: 'www.skela.nl',
    },

    offerte: {
        eyebrow: 'Offerte',
        title: 'Offerte aanvragen',
        lede: 'Vijf korte stappen. U ontvangt een bevestiging van uw aanvraag — dit is een front-end demonstratie zonder verzending.',
        heroImage: asset('glass-edge.webp'),
        heroAlt: 'Glazen geveldetail',
        successTitle: 'Aanvraag vastgelegd',
        successText:
            'Bedankt. In de live versie sturen we een bevestiging en nemen we contact op om tekening en planning te bespreken. Controleer ondertussen of uw bijlage compleet is.',
        nextSteps: [
            'Wij beoordelen type werk en omvang',
            'Bij onduidelijkheden mailen we over tekeningen of maatvoering',
            'U ontvangt een voorstel of een voorstel tot opname',
        ],
    },

    footer: {
        blurb: 'Specialisten in gevelbouw. Montage van aluminium kozijnen, vliesgevels, HSB-elementen en glasdaken.',
        confirmNote: 'Adres, KvK en certificeringen: door eigenaar te bevestigen.',
    },

    ownerConfirm: [
        'Bezoek- / postadres',
        'KvK-nummer',
        'BTW-nummer',
        'Certificeringen (VCA, ISO, …)',
        'Teamnamen en functies',
        'Concrete projectnamen, opdrachtgevers, locaties en jaren bij Facebook-foto’s',
        'Statistieken (aantal projecten, jaren ervaring, …)',
        'Werkgebied / regio’s',
        'Of Deuren en Schuifdeuren als aparte dienstenpagina’s moeten blijven',
        'Toestemming om Facebook-bouwplaatsfoto’s als projectbeelden te gebruiken',
    ],
};

export function getService(slug) {
    return content.services.find((s) => s.slug === slug) || null;
}

export function getProject(slug) {
    return content.projects.find((p) => p.slug === slug) || null;
}

export function projectsByService(serviceId) {
    if (!serviceId || serviceId === 'all') return content.projects;
    return content.projects.filter((p) => p.service === serviceId);
}
