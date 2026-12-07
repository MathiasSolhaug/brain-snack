// Demo content for the LK20 subjects. Goals are short paraphrases, not the official wording.
// Task types: mc (options + answer index), tf (answer bool), fill (answers[] + optional suffix),
// order (items in the correct order), flash (front/back).

import { r1Subject } from './r1.js'

export const subjects = [
  {
    id: 'matematikk',
    name: 'Matematikk',
    tone: 'lime',
    blurb: 'Prosent, brøk og likninger fra hverdagen.',
    topics: [
      {
        id: 'prosent',
        title: 'Prosentregning',
        minutes: 2,
        goal: 'Bruke prosent i praktiske situasjoner, som rabatt og prisøkning.',
        formulas: [
          {
            name: 'Prosent av et tall',
            formula: 'del = p/100 · helhet',
            parts: [
              ['p/100', 'prosenten som desimaltall (25 % = 0,25)'],
              ['helhet', 'tallet du tar prosent av'],
            ],
            note: '10 % av 450 = 0,10 · 450 = 45.',
          },
          {
            name: 'Vekstfaktor',
            formula: 'ny verdi = gammel verdi · vekstfaktor',
            parts: [
              ['økning med p %', 'vekstfaktor 1 + p/100 (20 % opp → 1,2)'],
              ['nedgang med p %', 'vekstfaktor 1 − p/100 (20 % rabatt → 0,8)'],
            ],
            note: '800 kr med 25 % rabatt: 800 · 0,75 = 600 kr.',
          },
          {
            name: 'Prosentvis endring',
            formula: 'endring i % = (ny − gammel) / gammel · 100',
            parts: [
              ['ny − gammel', 'hvor mye verdien endret seg'],
              ['/ gammel', 'sammenlign alltid med verdien du startet med'],
            ],
            note: '200 kr → 250 kr: 50 / 200 = 0,25 = 25 %.',
          },
        ],
        tasks: [
          {
            type: 'mc',
            prompt: 'En jakke koster 800 kr. Du får 25 % rabatt. Hva blir den nye prisen?',
            options: ['200 kr', '575 kr', '600 kr', '775 kr'],
            answer: 2,
            explain: '25 % av 800 er 200. 800 − 200 = 600 kr.',
          },
          {
            type: 'fill',
            prompt: 'Hva er 10 % av 450?',
            answers: ['45'],
            explain: '10 % er en tidel: 450 : 10 = 45.',
          },
          {
            type: 'tf',
            prompt: '50 % er det samme som en halv.',
            answer: true,
            explain: '50 % = 50/100 = 1/2.',
          },
          {
            type: 'order',
            prompt: 'Sorter fra minst til størst.',
            items: ['1/4', '0,3', '40 %', '1/2'],
            explain: '1/4 = 0,25 · 0,3 · 40 % = 0,4 · 1/2 = 0,5',
          },
          {
            type: 'mc',
            prompt: 'En billett går fra 200 kr til 250 kr. Hvor mange prosent økte prisen?',
            options: ['20 %', '25 %', '50 %', '125 %'],
            answer: 1,
            explain: 'Økningen er 50 kr. 50 av 200 er 1/4, altså 25 %.',
          },
          {
            type: 'fill',
            prompt: 'Skriv 3/4 som prosent.',
            answers: ['75'],
            suffix: '%',
            explain: '3/4 = 0,75 = 75 %.',
          },
          {
            type: 'flash',
            front: 'Hva er vekstfaktoren ved 20 % rabatt?',
            back: '0,8. Du betaler 100 % − 20 % = 80 % av prisen.',
          },
        ],
      },
      {
        id: 'brok',
        title: 'Brøk og desimaltall',
        minutes: 2,
        goal: 'Regne med brøk og desimaltall, og bytte mellom dem.',
        formulas: [
          {
            name: 'Legge sammen brøker',
            formula: 'a/b + c/d = (a·d + c·b) / (b·d)',
            parts: [
              ['b·d', 'felles nevner'],
              ['a·d og c·b', 'tellerne utvidet til samme nevner'],
            ],
            note: '1/2 + 1/4 = 2/4 + 1/4 = 3/4. Bruk minste felles nevner når du kan.',
          },
          {
            name: 'Gange brøker',
            formula: 'a/b · c/d = (a·c) / (b·d)',
            parts: [
              ['a·c', 'teller ganger teller'],
              ['b·d', 'nevner ganger nevner'],
            ],
          },
          {
            name: 'Dele på en brøk',
            formula: 'a/b : c/d = a/b · d/c',
            parts: [['d/c', 'den omvendte brøken: snu den du deler på']],
          },
          {
            name: 'Brøk til desimaltall og prosent',
            formula: 'a/b = a : b',
            parts: [
              ['a : b', 'del telleren på nevneren'],
              ['· 100', 'gjør desimaltallet om til prosent'],
            ],
            note: '3/4 = 0,75 = 75 %.',
          },
        ],
        tasks: [
          {
            type: 'mc',
            prompt: 'Hva er 1/2 + 1/4?',
            options: ['2/6', '1/6', '3/4', '2/4'],
            answer: 2,
            explain: '1/2 = 2/4. 2/4 + 1/4 = 3/4.',
          },
          {
            type: 'fill',
            prompt: 'Skriv 0,25 som en forkortet brøk.',
            answers: ['1/4'],
            explain: '0,25 = 25/100 = 1/4.',
          },
          {
            type: 'tf',
            prompt: '2/3 er større enn 3/5.',
            answer: true,
            explain: '2/3 ≈ 0,67 og 3/5 = 0,6.',
          },
          {
            type: 'order',
            prompt: 'Sorter fra minst til størst.',
            items: ['0,05', '0,5', '0,55', '5'],
            explain: 'Se på plassverdien: hundredeler, tideler, så enere.',
          },
          {
            type: 'mc',
            prompt: 'Hva er 3/5 av 20?',
            options: ['4', '12', '15', '60'],
            answer: 1,
            explain: '20 : 5 = 4, og 4 · 3 = 12.',
          },
          {
            type: 'flash',
            front: 'Minste felles nevner for 1/3 og 1/4?',
            back: '12. Både 3 og 4 går opp i 12.',
          },
        ],
      },
      {
        id: 'likninger',
        title: 'Likninger',
        minutes: 3,
        goal: 'Løse enkle likninger og forklare framgangsmåten.',
        formulas: [
          {
            name: 'Balanseprinsippet',
            formula: 'VS = HS  ⇒  VS + c = HS + c  og  VS · c = HS · c',
            parts: [
              ['VS, HS', 'venstre og høyre side av likhetstegnet'],
              ['c', 'gjør det samme på begge sider (ikke del på 0)'],
            ],
          },
          {
            name: 'Løse ax + b = c',
            formula: 'x = (c − b) / a',
            parts: [
              ['− b', 'trekk fra konstantleddet på begge sider'],
              ['/ a', 'del på tallet foran x'],
            ],
            note: '3x + 2 = 11 ⇒ 3x = 9 ⇒ x = 3.',
          },
          {
            name: 'Sett prøve',
            formula: 'sett x inn: VS = HS?',
            parts: [['VS = HS', 'da er løsningen riktig']],
          },
        ],
        tasks: [
          {
            type: 'mc',
            prompt: 'Løs likningen: 2x + 3 = 11',
            options: ['x = 3', 'x = 4', 'x = 7', 'x = 8'],
            answer: 1,
            explain: '2x = 11 − 3 = 8, så x = 4.',
          },
          {
            type: 'fill',
            prompt: 'Løs likningen: x : 3 = 5. x = ?',
            answers: ['15', 'x=15', 'x = 15'],
            explain: 'Gang med 3 på begge sider: x = 15.',
          },
          {
            type: 'tf',
            prompt: 'x = 2 er løsningen av 3x − 1 = 5.',
            answer: true,
            explain: '3 · 2 − 1 = 5. Det stemmer.',
          },
          {
            type: 'order',
            prompt: 'Sett stegene i riktig rekkefølge.',
            items: ['4x + 2 = 10', '4x = 8', 'x = 2'],
            explain: 'Trekk først fra 2 på begge sider, del så på 4.',
          },
          {
            type: 'flash',
            front: 'Hva betyr det å løse en likning?',
            back: 'Å finne verdien av den ukjente som gjør venstre og høyre side like store.',
          },
        ],
      },
    ],
  },
  r1Subject,
  {
    id: 'engelsk',
    name: 'Engelsk',
    tone: 'sky',
    blurb: 'Ord, uttrykk og grammatikk du faktisk bruker.',
    topics: [
      {
        id: 'ord',
        title: 'Ord og uttrykk',
        minutes: 2,
        goal: 'Bruke et variert ordforråd og vanlige idiomer.',
        tasks: [
          {
            type: 'mc',
            prompt: "What does 'reliable' mean?",
            options: ['Pålitelig', 'Avslappet', 'Lettet', 'Ekte'],
            answer: 0,
            explain: "A reliable friend is someone you can trust: en pålitelig venn.",
          },
          {
            type: 'fill',
            prompt: "Fill in: 'Jeg gleder meg til ferien' = 'I'm looking ___ to the holiday.'",
            answers: ['forward'],
            explain: "'Look forward to' = å glede seg til.",
          },
          {
            type: 'tf',
            prompt: "'Actually' means 'aktuelt'.",
            answer: false,
            explain: "'Actually' means 'faktisk'. 'Aktuelt' is 'relevant' or 'current'.",
          },
          {
            type: 'order',
            prompt: 'Put the words in the right order.',
            items: ['I', 'have', 'never', 'been', 'to', 'London'],
            explain: 'Subject + have + never + past participle.',
          },
          {
            type: 'mc',
            prompt: "Choose the right word: 'She has lived in Oslo ___ 2020.'",
            options: ['for', 'since', 'from', 'in'],
            answer: 1,
            explain: "Use 'since' with a point in time, 'for' with a period.",
          },
          {
            type: 'flash',
            front: "What does 'break the ice' mean?",
            back: 'Å bryte isen: få i gang en samtale når stemningen er stiv.',
          },
        ],
      },
      {
        id: 'tider',
        title: 'Grammar: tenses',
        minutes: 2,
        goal: 'Bruke verbtider riktig i muntlig og skriftlig engelsk.',
        tasks: [
          {
            type: 'mc',
            prompt: "Yesterday I ___ to school by bike.",
            options: ['go', 'goes', 'went', 'have gone'],
            answer: 2,
            explain: "'Yesterday' points to a finished time: simple past, 'went'.",
          },
          {
            type: 'fill',
            prompt: 'He ___ (play) football every Monday.',
            answers: ['plays'],
            explain: "Habits use simple present. He/she/it gets an -s: 'plays'.",
          },
          {
            type: 'tf',
            prompt: "'Much' is used with countable nouns, like 'much apples'.",
            answer: false,
            explain: "Countable: 'many apples'. Uncountable: 'much water'.",
          },
          {
            type: 'order',
            prompt: 'Make a question.',
            items: ['Where', 'do', 'you', 'live'],
            explain: "Question word + do + subject + verb.",
          },
          {
            type: 'flash',
            front: 'How do you make the present perfect?',
            back: "have/has + past participle: 'I have finished my homework.'",
          },
        ],
      },
    ],
  },
  {
    id: 'norsk',
    name: 'Norsk',
    tone: 'sand',
    blurb: 'Ordklasser, tegnsetting og tekstbygging.',
    topics: [
      {
        id: 'ordklasser',
        title: 'Ordklasser',
        minutes: 2,
        goal: 'Kjenne igjen ordklasser og bruke grammatiske begreper.',
        tasks: [
          {
            type: 'mc',
            prompt: "Hvilken ordklasse er «raskt» i setningen «Hun løp raskt»?",
            options: ['Substantiv', 'Verb', 'Adjektiv', 'Adverb'],
            answer: 3,
            explain: 'Ordet sier noe om hvordan hun løp. Det beskriver verbet, så det er et adverb.',
          },
          {
            type: 'tf',
            prompt: '«Glad» er et adjektiv.',
            answer: true,
            explain: 'Adjektiv beskriver substantiv: en glad hund.',
          },
          {
            type: 'fill',
            prompt: 'Bøy verbet: å skrive – skriver – skrev – har ___',
            answers: ['skrevet'],
            explain: 'Perfektum partisipp av «skrive» er «skrevet».',
          },
          {
            type: 'order',
            prompt: 'Sorter fra minst til størst.',
            items: ['Bokstav', 'Ord', 'Setning', 'Avsnitt'],
            explain: 'Bokstaver blir ord, ord blir setninger, setninger blir avsnitt.',
          },
          {
            type: 'flash',
            front: 'Hva er et substantiv?',
            back: 'Navn på ting, personer, steder og ideer: bil, Oslo, glede.',
          },
        ],
      },
      {
        id: 'tegnsetting',
        title: 'Komma og tegnsetting',
        minutes: 2,
        goal: 'Bruke tegnsetting som gjør teksten lett å lese.',
        tasks: [
          {
            type: 'mc',
            prompt: 'Hvor skal kommaet stå? «Når du kommer hjem skal vi spise.»',
            options: ['Etter «Når»', 'Etter «du»', 'Etter «hjem»', 'Etter «skal»'],
            answer: 2,
            explain: 'Leddsetningen «Når du kommer hjem» står først, så vi setter komma etter den.',
          },
          {
            type: 'tf',
            prompt: 'Vi setter komma foran «men».',
            answer: true,
            explain: '«Jeg ville gå, men det regnet.»',
          },
          {
            type: 'fill',
            prompt: 'Hva heter tegnet som avslutter et spørsmål?',
            answers: ['spørsmålstegn', 'spørsmålstegnet'],
            explain: 'Et spørsmål slutter med spørsmålstegn.',
          },
          {
            type: 'order',
            prompt: 'Sett delene av en tekst i riktig rekkefølge.',
            items: ['Innledning', 'Hoveddel', 'Avslutning'],
            explain: 'Innledningen presenterer, hoveddelen utdyper, avslutningen runder av.',
          },
          {
            type: 'flash',
            front: 'Hva er en leddsetning?',
            back: 'En setning som ikke kan stå alene, ofte med «fordi», «når» eller «som». Står den først, settes komma etter.',
          },
        ],
      },
    ],
  },
  {
    id: 'naturfag',
    name: 'Naturfag',
    tone: 'lilac',
    blurb: 'Celler, energi og hvordan naturen henger sammen.',
    topics: [
      {
        id: 'celler',
        title: 'Celler',
        minutes: 2,
        goal: 'Beskrive oppbygningen av celler og hva de ulike delene gjør.',
        tasks: [
          {
            type: 'mc',
            prompt: 'Hvor finner vi det meste av arvestoffet (DNA) i en dyrecelle?',
            options: ['I cellemembranen', 'I cellekjernen', 'I cytoplasmaet', 'I celleveggen'],
            answer: 1,
            explain: 'DNA ligger i cellekjernen. Dyreceller har heller ikke cellevegg.',
          },
          {
            type: 'tf',
            prompt: 'Planteceller har cellevegg.',
            answer: true,
            explain: 'Celleveggen gir plantecellen fasthet. Dyreceller mangler den.',
          },
          {
            type: 'fill',
            prompt: 'Delene av cellen som frigjør energi kalles ___',
            answers: ['mitokondrier', 'mitokondriene', 'mitokondrie'],
            explain: 'Mitokondriene er cellens «kraftverk».',
          },
          {
            type: 'order',
            prompt: 'Sorter fra minst til størst.',
            items: ['Celle', 'Vev', 'Organ', 'Organsystem', 'Organisme'],
            explain: 'Celler danner vev, vev danner organer, og organer samarbeider i organsystemer.',
          },
          {
            type: 'flash',
            front: 'Hva er fotosyntese?',
            back: 'Planter lager sukker og oksygen av karbondioksid og vann ved hjelp av lysenergi.',
          },
        ],
      },
      {
        id: 'energi',
        title: 'Energi og krefter',
        minutes: 2,
        goal: 'Forklare energiformer og at energi er bevart.',
        tasks: [
          {
            type: 'mc',
            prompt: 'Hvilken enhet måler vi energi i?',
            options: ['Newton', 'Watt', 'Joule', 'Volt'],
            answer: 2,
            explain: 'Energi måles i joule (J). Watt er effekt, altså energi per sekund.',
          },
          {
            type: 'tf',
            prompt: 'Energi kan forsvinne.',
            answer: false,
            explain: 'Energi kan bare gå over til andre former, for eksempel varme.',
          },
          {
            type: 'fill',
            prompt: 'Tyngdeakselerasjonen på jorda er omtrent ___ m/s²',
            answers: ['9,8', '9,81', '10'],
            suffix: 'm/s²',
            explain: 'Omtrent 9,8 m/s². I overslag bruker vi ofte 10.',
          },
          {
            type: 'order',
            prompt: 'Sorter fra lavest til høyest fart.',
            items: ['Snegle', 'Menneske som går', 'Sykkel', 'Bil på motorvei'],
            explain: 'Omtrent 0,001 · 1,4 · 5 · 30 meter per sekund.',
          },
          {
            type: 'flash',
            front: 'Hva sier loven om energibevaring?',
            back: 'Energi kan ikke skapes eller forsvinne, bare gå over fra én form til en annen.',
          },
        ],
      },
    ],
  },
]

export function findSubject(subjectId) {
  return subjects.find((s) => s.id === subjectId) ?? null
}

export function findTopic(subjectId, topicId) {
  const subject = findSubject(subjectId)
  const topic = subject?.topics.find((t) => t.id === topicId)
  return subject && topic ? { subject, topic } : null
}

export const allTopics = subjects.flatMap((subject) => subject.topics.map((topic) => ({ subject, topic })))
