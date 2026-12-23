# Prime note — quiz musicale

Indovina la canzone da pochi secondi di ascolto. La TV (il Mac in mirroring) fa suonare i brani, i giocatori rispondono dal telefono.

## File

I file del sito sono nella cartella `public/`.

- `index.html` — schermo della TV: scelta del tema, QR code, domande, classifica
- `play.html` — controller per i telefoni (si apre dal QR code)
- `solo.html` — versione a turni su un solo schermo, senza telefoni
- `wifi.html` e `wifi-qr.png` — QR code per collegarsi al Wi-Fi di casa (anche dal pulsante "QR Wi-Fi" nella schermata iniziale)
- `impostore.html` (TV), `impostore-gioca.html` (telefoni), `impostore-parole.js` (coppie di parole) — il gioco dell'impostore. Si apre anche dal pulsante "L'impostore" nella schermata iniziale del quiz
- `onda.html` (TV), `onda-gioca.html` (telefoni), `onda-scale.js` (coppie di opposti) — Lunghezza d'onda, cooperativa o a squadre
- `hawkins/` — Quiz z Hawkins: quiz su Stranger Things in polacco, sezione a sé (TV: `hawkins/`, telefoni: `hawkins/gra.html`, domande e canzoni: `hawkins/pytania.js`)
- `pubquiz/` — The Pub Quiz, in inglese per gruppi internazionali: manche a categorie, Higher or Lower, jolly ×2 (TV: `pubquiz/`, telefoni: `pubquiz/play.html`, domande e dati: `pubquiz/questions.js`)
- `roma/` — Er Pendolare, gioco satirico a scorrimento: arrivare in ufficio entro le 9:00 attraversando Roma (4 giornate × a piedi, bus, bici, monopattino). Un solo file, gira su telefono in orizzontale o su computer
- `songs.js` — elenco dei brani per tema (`Titolo|Artista|Anno originale`, uno per riga; l'anno serve alla modalità "Che anno è?"). Il tema "Film e colonne sonore" usa il formato `Film|Brano|Artista|Anno del film`: si indovina il film, ed è escluso dal Mix. Per aggiungere un tema, copia un blocco e cambia chiave, nome e brani
- `vendor/` — PeerJS 1.5.4 (collegamento telefoni ↔ TV) e qrcode-generator 1.4.4

## Pubblicazione

Cloudflare Workers collegato al repository GitHub: a ogni push su `main` esegue `npx wrangler deploy`, che pubblica la cartella `public/` e il Worker `src/worker.js` secondo `wrangler.jsonc`.

## Come si gioca

1. Sul Mac apri il sito (`index.html`) e attiva il mirroring sulla Apple TV.
2. I giocatori inquadrano il QR code, scrivono il nome ed entrano.
3. Scegli la modalità ("Indovina il titolo" o "Che anno è?"), il tema, durata e numero di domande, poi "Inizia la partita".
4. Se l'audio sulla TV arriva in ritardo, alza "Ritardo audio della TV": il cronometro partirà dopo.

## Note

- Audio e copertine arrivano dalle anteprime di 30 secondi di iTunes (limite di circa 20 richieste al minuto; il gioco ne fa 1–2 per domanda).
- Collegamento tra telefoni e TV: prima il ripetitore WebSocket del Worker (`src/worker.js` + `public/net.js`, una "stanza" Durable Object per partita), poi, se non funziona, il collegamento diretto con PeerJS. La TV apre la stanza su entrambi.
- Uso privato: non diffondere il link.
