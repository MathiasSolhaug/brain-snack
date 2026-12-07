// Matematikk R1 (LK20, MAT03-02): short understanding tasks plus a formula breakdown per topic.
// Goals are short paraphrases, not the official wording.
// formulas: [{ name, formula, parts: [[symbol, meaning]], note? }]

export const r1Subject = {
  id: 'r1',
  name: 'Matematikk R1',
  tone: 'mint',
  blurb: 'Logaritmer, grenseverdier, derivasjon, vektorer og vekst. Korte forståelsesoppgaver med formlene forklart.',
  topics: [
    {
      id: 'logaritmer',
      title: 'Potenser og logaritmer',
      minutes: 3,
      goal: 'Bruke regler for potenser og logaritmer, og løse eksponential- og logaritmelikninger.',
      formulas: [
        {
          name: 'Hva en logaritme er',
          formula: 'lg a = x  ⇔  10ˣ = a',
          parts: [
            ['lg a', 'tallet du må opphøye 10 i for å få a'],
            ['a', 'et positivt tall (a > 0)'],
          ],
          note: 'ln bruker e ≈ 2,718 som grunntall: ln a = x ⇔ eˣ = a.',
        },
        {
          name: 'Logaritmereglene',
          formula: 'ln(a·b) = ln a + ln b   ·   ln(a/b) = ln a − ln b   ·   ln(aⁿ) = n·ln a',
          parts: [
            ['gange', 'blir pluss'],
            ['dele', 'blir minus'],
            ['potens', 'eksponenten flyttes ned foran'],
          ],
          note: 'Det finnes ingen regel for ln(a + b).',
        },
        {
          name: 'Potensreglene',
          formula: 'aᵐ·aⁿ = aᵐ⁺ⁿ   ·   aᵐ/aⁿ = aᵐ⁻ⁿ   ·   (aᵐ)ⁿ = aᵐⁿ',
          parts: [
            ['a', 'grunntallet'],
            ['m, n', 'eksponentene'],
          ],
          note: 'a⁰ = 1 og a⁻ⁿ = 1/aⁿ.',
        },
        {
          name: 'Eksponentiallikning',
          formula: 'eˣ = b  ⇒  x = ln b',
          parts: [
            ['b', 'må være positiv'],
            ['ln', 'ta ln på begge sider, så forsvinner e'],
          ],
          note: 'Med andre grunntall: aˣ = b ⇒ x = ln b / ln a.',
        },
      ],
      tasks: [
        {
          type: 'mc',
          prompt: 'Hva er lg 1000?',
          options: ['2', '3', '10', '100'],
          answer: 1,
          explain: '10³ = 1000, så lg 1000 = 3.',
        },
        {
          type: 'fill',
          prompt: 'Skriv ln(e⁵) som et tall.',
          answers: ['5'],
          explain: 'ln og e opphever hverandre: ln(e⁵) = 5·ln e = 5·1 = 5.',
        },
        {
          type: 'tf',
          prompt: 'ln(a + b) = ln a + ln b',
          answer: false,
          explain: 'Regelen gjelder produkt: ln(a·b) = ln a + ln b. Det finnes ingen regel for ln av en sum.',
        },
        {
          type: 'order',
          prompt: 'Sorter fra minst til størst.',
          items: ['lg 0,1', 'ln 1', 'lg 50', 'ln 10'],
          explain: 'lg 0,1 = −1 · ln 1 = 0 · lg 50 ≈ 1,70 · ln 10 ≈ 2,30',
        },
        {
          type: 'mc',
          prompt: 'Løs likningen 2ˣ = 8.',
          options: ['x = 2', 'x = 3', 'x = 4', 'x = 6'],
          answer: 1,
          explain: 'x = ln 8 / ln 2 = 3. Sjekk: 2³ = 8.',
        },
        {
          type: 'tf',
          prompt: 'a⁰ = 1 for alle a ≠ 0.',
          answer: true,
          explain: 'aⁿ/aⁿ = aⁿ⁻ⁿ = a⁰, og et tall delt på seg selv er 1.',
        },
        {
          type: 'flash',
          front: 'Hvorfor kan du ikke ta logaritmen av et negativt tall?',
          back: 'Fordi 10ˣ og eˣ alltid er positive. Ingen eksponent gir et negativt tall eller 0.',
        },
      ],
    },
    {
      id: 'grenseverdi',
      title: 'Grenseverdier og kontinuitet',
      minutes: 3,
      goal: 'Forstå grenseverdi, og vurdere om en funksjon er kontinuerlig i et punkt.',
      formulas: [
        {
          name: 'Grenseverdi',
          formula: 'lim (x → a) f(x) = L',
          parts: [
            ['x → a', 'x kommer så nær a vi vil, uten å måtte være lik a'],
            ['L', 'verdien f(x) nærmer seg'],
          ],
          note: 'Grensen finnes bare hvis grensen fra venstre og fra høyre er like.',
        },
        {
          name: 'Kontinuitet i x = a',
          formula: 'lim (x → a) f(x) = f(a)',
          parts: [
            ['f(a)', 'funksjonen er definert i a'],
            ['lim', 'grensen finnes'],
            ['=', 'og de to er like'],
          ],
          note: 'Du kan tegne grafen gjennom punktet uten å løfte blyanten.',
        },
        {
          name: 'Forkorting ved «0/0»',
          formula: '(x² − a²) / (x − a) = x + a   når x ≠ a',
          parts: [
            ['0/0', 'tegn på at uttrykket kan faktoriseres og forkortes'],
            ['x + a', 'det forenklede uttrykket du setter x = a inn i'],
          ],
        },
        {
          name: 'Grense mot uendelig',
          formula: 'lim (x → ∞) 1/x = 0',
          parts: [['1/x', 'blir så liten du vil når x blir stor']],
          note: 'Del teller og nevner på høyeste potens av x.',
        },
      ],
      tasks: [
        {
          type: 'mc',
          prompt: 'Hva er lim (x → 2) (x² − 4)/(x − 2)?',
          options: ['0', '2', '4', 'Finnes ikke'],
          answer: 2,
          explain: '(x² − 4)/(x − 2) = (x + 2)(x − 2)/(x − 2) = x + 2. Sett inn x = 2: 4.',
        },
        {
          type: 'tf',
          prompt: 'Selv om f(a) ikke er definert, kan lim (x → a) f(x) finnes.',
          answer: true,
          explain: 'Grensen handler om verdiene nær a, ikke i a. (x² − 4)/(x − 2) er udefinert i 2, men har grense 4.',
        },
        {
          type: 'tf',
          prompt: 'Har f en grenseverdi i x = a, er f alltid kontinuerlig der.',
          answer: false,
          explain: 'f må også være definert i a, og f(a) må være lik grensen.',
        },
        {
          type: 'mc',
          prompt: 'f(x) = 1 når x < 0 og f(x) = 2 når x ≥ 0. Hva gjelder i x = 0?',
          options: [
            'f er kontinuerlig',
            'Grensen er 1,5',
            'Ikke kontinuerlig: grensene fra venstre og høyre er ulike',
            'f er ikke definert',
          ],
          answer: 2,
          explain: 'Fra venstre går f mot 1, fra høyre mot 2. Grensen finnes ikke, så f er ikke kontinuerlig i 0.',
        },
        {
          type: 'fill',
          prompt: 'Finn lim (x → ∞) (3x + 1)/x.',
          answers: ['3'],
          explain: 'Del hvert ledd på x: 3 + 1/x. Når x → ∞ går 1/x mot 0, så grensen er 3.',
        },
        {
          type: 'flash',
          front: 'Hva betyr det at f er kontinuerlig i x = a?',
          back: 'f(a) finnes, grensen finnes, og lim (x → a) f(x) = f(a). Ingen hopp og ingen hull.',
        },
      ],
    },
    {
      id: 'derivasjon',
      title: 'Derivasjon',
      minutes: 3,
      goal: 'Forstå den deriverte som vekstfart, og bruke derivasjonsreglene.',
      formulas: [
        {
          name: 'Definisjonen',
          formula: 'f′(x) = lim (h → 0) [f(x + h) − f(x)] / h',
          parts: [
            ['f(x + h) − f(x)', 'endringen i y'],
            ['h', 'endringen i x (et lite steg)'],
            ['f′(x)', 'momentan vekstfart: stigningstallet til tangenten'],
          ],
          note: 'Uten grensen er brøken gjennomsnittlig vekstfart (en sekant).',
        },
        {
          name: 'Potensregelen',
          formula: '(xⁿ)′ = n·xⁿ⁻¹',
          parts: [
            ['n', 'eksponenten flyttes ned foran'],
            ['n − 1', 'eksponenten blir én mindre'],
          ],
          note: 'En konstant deriveres til 0, og (k·f)′ = k·f′.',
        },
        {
          name: 'e og ln',
          formula: '(eˣ)′ = eˣ   ·   (ln x)′ = 1/x',
          parts: [
            ['eˣ', 'er sin egen deriverte'],
            ['ln x', 'gir 1/x (for x > 0)'],
          ],
        },
        {
          name: 'Produktregelen',
          formula: '(u·v)′ = u′·v + u·v′',
          parts: [
            ['u, v', 'to funksjoner som ganges'],
            ['u′, v′', 'de deriverte av dem'],
          ],
        },
        {
          name: 'Kjerneregelen',
          formula: '[g(u)]′ = g′(u)·u′',
          parts: [
            ['u', 'kjernen: det indre uttrykket'],
            ['g′(u)', 'deriver det ytre og la kjernen stå'],
            ['u′', 'gang med den deriverte av kjernen'],
          ],
          note: '(x² + 1)⁵ ⇒ 5(x² + 1)⁴ · 2x.',
        },
      ],
      tasks: [
        {
          type: 'fill',
          prompt: 'Deriver f(x) = x³. Hva er f′(x)?',
          answers: ['3x²', '3x^2', '3x2', '3·x²', '3*x^2'],
          explain: 'Potensregelen: 3·x³⁻¹ = 3x².',
        },
        {
          type: 'mc',
          prompt: 'Hva forteller f′(2) = 5?',
          options: [
            'f(2) = 5',
            'Grafen stiger 5 per enhet i x akkurat i x = 2',
            'Gjennomsnittlig vekstfart fra 0 til 2 er 5',
            'Grafen har et toppunkt i x = 2',
          ],
          answer: 1,
          explain: 'Den deriverte er stigningstallet til tangenten i punktet: momentan vekstfart.',
        },
        {
          type: 'mc',
          prompt: 'Deriver f(x) = e^(2x).',
          options: ['e^(2x)', '2e^(2x)', '2x·e^(2x − 1)', 'e²'],
          answer: 1,
          explain: 'Kjerneregelen: kjernen u = 2x gir u′ = 2. f′(x) = e^(2x) · 2.',
        },
        {
          type: 'tf',
          prompt: '(x · ln x)′ = ln x + 1',
          answer: true,
          explain: 'Produktregelen: 1 · ln x + x · 1/x = ln x + 1.',
        },
        {
          type: 'fill',
          prompt: 'f(x) = 4x² − 3x + 7. Finn f′(1).',
          answers: ['5'],
          explain: 'f′(x) = 8x − 3, så f′(1) = 8 − 3 = 5.',
        },
        {
          type: 'order',
          prompt: 'Sorter verdiene i x = 1 fra minst til størst.',
          items: ['(ln x)′', '(x²)′', '(eˣ)′', '(x³)′'],
          explain: '1/1 = 1 · 2·1 = 2 · e¹ ≈ 2,72 · 3·1² = 3',
        },
        {
          type: 'flash',
          front: 'Gjennomsnittlig eller momentan vekstfart: hva er forskjellen?',
          back: 'Gjennomsnittlig: stigningstallet til en sekant over et intervall, Δy/Δx. Momentan: stigningstallet til tangenten i ett punkt, f′(x).',
        },
      ],
    },
    {
      id: 'drofting',
      title: 'Funksjonsdrøfting',
      minutes: 3,
      goal: 'Bruke den deriverte til å finne hvor en funksjon stiger og synker, og topp- og bunnpunkter.',
      formulas: [
        {
          name: 'Stiger eller synker',
          formula: 'f′(x) > 0 ⇒ f stiger   ·   f′(x) < 0 ⇒ f synker',
          parts: [['fortegnslinje', 'tegn f′ og les av hvor den er + og −']],
        },
        {
          name: 'Topp- og bunnpunkt',
          formula: 'f′(a) = 0 og f′ skifter fortegn i a',
          parts: [
            ['+ til −', 'toppunkt'],
            ['− til +', 'bunnpunkt'],
            ['ingen skifte', 'terrassepunkt'],
          ],
        },
        {
          name: 'Andrederiverttesten',
          formula: 'f′(a) = 0 og f″(a) < 0 ⇒ toppunkt   ·   f″(a) > 0 ⇒ bunnpunkt',
          parts: [
            ['f″', 'hvordan stigningen endrer seg (krumning)'],
            ['f″ > 0', 'grafen krummer opp'],
            ['f″ = 0 med skifte', 'vendepunkt'],
          ],
        },
      ],
      tasks: [
        {
          type: 'mc',
          prompt: 'f(x) = x² − 4x. Hvor har f et bunnpunkt?',
          options: ['x = −2', 'x = 0', 'x = 2', 'x = 4'],
          answer: 2,
          explain: 'f′(x) = 2x − 4 = 0 gir x = 2. f′ går fra − til +, så det er et bunnpunkt.',
        },
        {
          type: 'tf',
          prompt: 'Hvis f′(a) = 0, har f alltid et topp- eller bunnpunkt i a.',
          answer: false,
          explain: 'f(x) = x³ har f′(0) = 0, men grafen fortsetter å stige. Det er et terrassepunkt.',
        },
        {
          type: 'mc',
          prompt: 'f′ skifter fortegn fra + til − i x = 1. Hva har f der?',
          options: ['Bunnpunkt', 'Toppunkt', 'Vendepunkt', 'Nullpunkt'],
          answer: 1,
          explain: 'Grafen stiger fram til x = 1 og synker etterpå: et toppunkt.',
        },
        {
          type: 'fill',
          prompt: 'f(x) = x³ − 3x. For hvilken positiv x har f et bunnpunkt?',
          answers: ['1', 'x = 1', 'x=1'],
          explain: 'f′(x) = 3x² − 3 = 0 gir x = ±1. f″(1) = 6 > 0, så x = 1 er et bunnpunkt.',
        },
        {
          type: 'tf',
          prompt: 'f″(x) > 0 betyr at grafen krummer opp.',
          answer: true,
          explain: 'Når f″ er positiv, øker stigningstallet, og grafen bøyer seg oppover som en skål.',
        },
        {
          type: 'flash',
          front: 'Hvordan lager du en fortegnslinje for f′?',
          back: 'Faktoriser f′(x), finn nullpunktene, og sjekk fortegnet til hver faktor i hvert intervall. Gang fortegnene sammen.',
        },
      ],
    },
    {
      id: 'vektorer',
      title: 'Vektorer og parameterframstilling',
      minutes: 3,
      goal: 'Regne med vektorer i planet, og beskrive linjer med parameterframstilling.',
      formulas: [
        {
          name: 'Vektor mellom to punkter',
          formula: 'AB→ = [x₂ − x₁, y₂ − y₁]',
          parts: [
            ['A(x₁, y₁)', 'startpunkt'],
            ['B(x₂, y₂)', 'endepunkt'],
            ['slutt − start', 'alltid i den rekkefølgen'],
          ],
        },
        {
          name: 'Lengde',
          formula: '|[x, y]| = √(x² + y²)',
          parts: [
            ['x, y', 'koordinatene'],
            ['√', 'Pytagoras'],
          ],
        },
        {
          name: 'Skalarprodukt',
          formula: 'u→ · v→ = x₁x₂ + y₁y₂ = |u→| · |v→| · cos α',
          parts: [
            ['α', 'vinkelen mellom vektorene'],
            ['= 0', 'vektorene står vinkelrett'],
          ],
        },
        {
          name: 'Parameterframstilling',
          formula: 'x = x₀ + a·t,   y = y₀ + b·t',
          parts: [
            ['(x₀, y₀)', 'et punkt på linja'],
            ['[a, b]', 'retningsvektor'],
            ['t', 'parameter: hvert tall gir ett punkt'],
          ],
        },
      ],
      tasks: [
        {
          type: 'mc',
          prompt: 'A(1, 2) og B(4, 6). Hva er AB→?',
          options: ['[3, 4]', '[5, 8]', '[−3, −4]', '[4, 3]'],
          answer: 0,
          explain: 'Slutt minus start: [4 − 1, 6 − 2] = [3, 4].',
        },
        {
          type: 'fill',
          prompt: 'Hva er lengden av vektoren [3, 4]?',
          answers: ['5'],
          explain: '√(3² + 4²) = √25 = 5.',
        },
        {
          type: 'tf',
          prompt: '[2, 1] og [−1, 2] står vinkelrett på hverandre.',
          answer: true,
          explain: 'Skalarproduktet er 2·(−1) + 1·2 = 0.',
        },
        {
          type: 'mc',
          prompt: 'Linja l: x = 1 + 2t, y = 3 − t. Hvilket punkt får du for t = 2?',
          options: ['(5, 1)', '(3, 2)', '(2, −1)', '(5, 5)'],
          answer: 0,
          explain: 'x = 1 + 2·2 = 5 og y = 3 − 2 = 1.',
        },
        {
          type: 'mc',
          prompt: 'Linja l: x = 1 + 2t, y = 3 − t. Hva er en retningsvektor?',
          options: ['[1, 3]', '[2, −1]', '[2, 3]', '[−1, 2]'],
          answer: 1,
          explain: 'Tallene foran t: [2, −1]. [1, 3] er et punkt på linja.',
        },
        {
          type: 'flash',
          front: 'Hva betyr det at skalarproduktet av to vektorer er 0?',
          back: 'De står vinkelrett på hverandre (når ingen er nullvektoren), fordi cos 90° = 0.',
        },
      ],
    },
    {
      id: 'vekst',
      title: 'Eksponentiell og logistisk vekst',
      minutes: 3,
      goal: 'Modellere vekst med eksponential- og logistiske funksjoner, og tolke parametrene.',
      formulas: [
        {
          name: 'Eksponentiell vekst',
          formula: 'f(t) = a · bᵗ',
          parts: [
            ['a', 'startverdi, f(0)'],
            ['b', 'vekstfaktor per tidsenhet (b > 1 vekst, 0 < b < 1 nedgang)'],
            ['t', 'tid'],
          ],
          note: '8 % vekst gir b = 1,08. 8 % nedgang gir b = 0,92.',
        },
        {
          name: 'Med e som grunntall',
          formula: 'f(t) = a · e^(kt)',
          parts: [
            ['k', 'vekstrate: k = ln b'],
            ['f′(t) = k · f(t)', 'veksten er proporsjonal med størrelsen'],
          ],
        },
        {
          name: 'Logistisk vekst',
          formula: 'f(t) = K / (1 + a · e^(−kt))',
          parts: [
            ['K', 'bæreevne: verdien f(t) nærmer seg'],
            ['a', 'styrer startverdien: f(0) = K / (1 + a)'],
            ['k', 'hvor raskt veksten går'],
          ],
          note: 'Veksten er raskest når f(t) = K/2.',
        },
      ],
      tasks: [
        {
          type: 'mc',
          prompt: 'En bakteriekultur starter på 100 og dobles hver time. Hvilken modell passer?',
          options: ['f(t) = 100 + 2t', 'f(t) = 100 · 2ᵗ', 'f(t) = 2 · 100ᵗ', 'f(t) = 100 · t²'],
          answer: 1,
          explain: 'Startverdi a = 100 og vekstfaktor b = 2 per time.',
        },
        {
          type: 'fill',
          prompt: 'Et beløp vokser med 5 % per år. Hva er vekstfaktoren?',
          answers: ['1,05'],
          explain: '100 % + 5 % = 105 % = 1,05.',
        },
        {
          type: 'tf',
          prompt: 'Ved logistisk vekst blir veksten bare større og større.',
          answer: false,
          explain: 'Veksten er størst ved K/2 og avtar mot 0 når f nærmer seg bæreevnen K.',
        },
        {
          type: 'mc',
          prompt: 'f(t) = 500 / (1 + 9e^(−0,4t)). Hva er bæreevnen?',
          options: ['9', '50', '500', '0,4'],
          answer: 2,
          explain: 'Når t blir stor, går e^(−0,4t) mot 0, og f(t) går mot 500.',
        },
        {
          type: 'fill',
          prompt: 'f(t) = 500 / (1 + 9e^(−0,4t)). Hva er f(0)?',
          answers: ['50'],
          explain: 'e⁰ = 1, så f(0) = 500 / (1 + 9) = 50.',
        },
        {
          type: 'order',
          prompt: 'Sorter vekstfaktorene fra kraftigst nedgang til kraftigst vekst.',
          items: ['0,85', '0,98', '1,02', '1,3'],
          explain: '0,85 = −15 % · 0,98 = −2 % · 1,02 = +2 % · 1,3 = +30 %',
        },
        {
          type: 'flash',
          front: 'Hvorfor er logistisk vekst ofte mer realistisk enn eksponentiell?',
          back: 'Ressursene er begrenset. Logistisk vekst flater ut mot bæreevnen K i stedet for å vokse uten grense.',
        },
      ],
    },
  ],
}
