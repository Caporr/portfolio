/*
  ELENCO PROGETTI
  ================
  Ogni oggetto qui sotto genera automaticamente una riga nella lista
  "Progetti selezionati" della home page, nell'ordine in cui è scritto.

  Per aggiungere un nuovo progetto: copia un blocco { ... } esistente,
  incollalo (con una virgola prima), e modifica i valori.
  Non serve toccare index.html: la home si aggiorna da sola.

  Guida completa (dimensioni immagini, come creare la pagina del
  progetto, ecc.): vedi GUIDA-IMMAGINI.txt nella cartella principale.

  Campi:
  - slug           : nome-file-progetto, senza spazi, minuscolo, con i trattini
                      (deve corrispondere al nome del file in progetti/ e
                      al nome della cartella in assets/progetti/)
  - title          : titolo mostrato
  - tags           : sottotitolo con la tipologia di lavoro
  - status         : testo del badge di stato ("Completato", "In corso", ecc.)
  - statusClass    : lascia '' per uno stato normale, 'progress' per uno stato
                      "in corso / non ancora pronto" (diventa colorato di rosso)
  - desc           : descrizione breve mostrata quando si apre la riga
                      (puoi usare <strong>...</strong> per dare risalto a una parte)
  - cardImage      : percorso dell'immagine (o video) della card, es.
                      'assets/progetti/nome-slug/card.jpg'
                      Puoi usare anche un video al posto della foto: basta
                      mettere 'card.mp4' invece di 'card.jpg' (riconosce
                      l'estensione da solo, parte in loop muto al passaggio
                      del mouse e si ferma quando esci dalla riga).
                      Se il file non esiste ancora, non è un problema:
                      finché non lo carichi, il sito mostra automaticamente
                      il placeholder colorato con la scritta di fallbackLabel.
  - fallbackGradient : colori del placeholder mostrato finché non carichi card.jpg
  - fallbackLabel  : scritta mostrata sul placeholder
*/

window.PROJECTS = [
  {
    slug: 'nadia-conti',
    title: 'Nadia Conti',
    tags: 'Portfolio personale, Art Direction',
    status: 'Completato',
    statusClass: '',
    desc: 'Un portfolio-vetrina per un\'artista visiva: <strong>layout essenziale</strong>, immagini a piena larghezza e una griglia che lascia respirare il lavoro invece di soffocarlo.',
    cardImage: 'assets/progetti/nadia-conti/card.jpg',
    fallbackGradient: 'linear-gradient(135deg,#3a2f0e,#0d0d0b)',
    fallbackLabel: 'Immagine in arrivo'
  },
  {
    slug: 'marchetti-soci',
    title: 'Marchetti & Soci',
    tags: 'Identità di brand, Sito vetrina',
    status: 'Completato',
    statusClass: '',
    desc: 'Rebranding completo per uno studio legale boutique: <strong>identità visiva</strong> sobria ma riconoscibile, dal logo al sito, pensata per trasmettere fiducia senza risultare anonima.',
    cardImage: 'assets/progetti/marchetti-soci/card.jpg',
    fallbackGradient: 'linear-gradient(135deg,#1c2a1a,#0d0d0b)',
    fallbackLabel: 'Immagine in arrivo'
  },
  {
    slug: 'sotto-voce',
    title: 'Sotto Voce',
    tags: 'E-commerce, Sviluppo',
    status: 'In corso',
    statusClass: 'progress',
    desc: 'Un e-commerce per una piccola etichetta vinicola artigianale. <strong>Ancora in lavorazione</strong>: qui arriveranno schermate e dettagli non appena il progetto sarà pronto.',
    cardImage: 'assets/progetti/sotto-voce/card.jpg',
    fallbackGradient: 'linear-gradient(135deg,#2b1712,#0d0d0b)',
    fallbackLabel: 'Progetto in sviluppo'
  },
  {
    slug: 'orlo-fintech',
    title: 'Orlo Fintech',
    tags: 'Dashboard, UX/UI Design',
    status: 'Completato',
    statusClass: '',
    desc: 'Dashboard per una fintech: dati complessi resi <strong>leggibili a colpo d\'occhio</strong>, con un sistema di componenti pensato per scalare su più prodotti.',
    cardImage: 'assets/progetti/orlo-fintech/card.jpg',
    fallbackGradient: 'linear-gradient(135deg,#101f2b,#0d0d0b)',
    fallbackLabel: 'Immagine in arrivo'
  },
  {
    slug: 'fiera-studio',
    title: 'Fiera Studio',
    tags: 'Case study, UX Research',
    status: 'Presto online',
    statusClass: 'progress',
    desc: 'Un case study di ricerca UX ancora in scrittura. <strong>Presto disponibile</strong> con processo, interviste e wireframe.',
    cardImage: 'assets/progetti/fiera-studio/card.jpg',
    fallbackGradient: 'linear-gradient(135deg,#241028,#0d0d0b)',
    fallbackLabel: 'Case study in arrivo'
  }
];
