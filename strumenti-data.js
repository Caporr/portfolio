/*
  STRUMENTI
  =========
  Le 4 icone sotto il riquadro in cima alla pagina ("Chi sono"):
  cliccandole cambia l'immagine o il video mostrato nel riquadro
  sopra.

  Campi:
  - label         : nome del programma (etichetta accessibile,
                     letta anche dagli screen reader)
  - short         : 2 lettere mostrate nel quadratino dell'icona
                     (es. "FI" per Figma)
  - media         : percorso dell'immagine o del video da mostrare
                     quando selezioni questo programma. Va bene sia
                     una foto (.jpg, .png) sia un video (.mp4,
                     .webm) — il sito riconosce da solo l'estensione.
                     Carica il file nella cartella
                     assets/strumenti/ con questo stesso nome.
  - fallbackLabel : scritta mostrata finché non carichi il file
                     (nessun errore, nessuna immagine rotta)

  Per aggiungere o togliere un programma: aggiungi o rimuovi un
  intero blocco { ... } (il layout si adatta da solo al numero di
  icone, non serve per forza restare a 4).
*/

window.TOOLS = [
  {
    label: 'Blender',
    short: 'BL',
    media: 'assets/strumenti/blender.jpg',
    fallbackLabel: 'Immagine in arrivo'
  },
  {
    label: 'Pacchetto Adobe',
    short: 'AD',
    media: 'assets/strumenti/adobe.jpg',
    fallbackLabel: 'Immagine in arrivo'
  },
  {
    label: 'Rhino',
    short: 'RH',
    media: 'assets/strumenti/rhino.jpg',
    fallbackLabel: 'Immagine in arrivo'
  },
  {
    label: 'Procreate',
    short: 'PR',
    media: 'assets/strumenti/procreate.jpg',
    fallbackLabel: 'Immagine in arrivo'
  }
];
