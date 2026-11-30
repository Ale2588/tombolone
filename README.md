# Tombolone BIP Red

Tombola napoletana per la festa di Natale: un banco da proiettare e le cartelle per i giocatori, da telefono o PC. Sito statico, niente server.

- `index.html` è il **banco**: estrazione con la smorfia, cartellone 1–90, vincitori con la cascata di cornetti, verifica delle cartelle, QR per i giocatori.
- `cartelle.html` è per i **giocatori**: nome, da 1 a 6 cartelle, segni toccando i numeri, avviso quando si fa ambo, terno, quaterna, cinquina o tombola.
- `cards.js` genera le cartelle: ogni cartella nasce da un codice di 5 caratteri, quindi il banco può ricostruirla e controllarla senza che nessun dato passi in rete.

## Come si gioca

1. Il banco apre il sito sul portatile collegato al proiettore e preme **Link cartelle**: compare un QR.
2. I giocatori inquadrano il QR, scrivono il nome e prendono le cartelle.
3. Il banco estrae; i giocatori segnano i numeri.
4. Chi vince grida e legge il **codice** della cartella. Il banco preme **Verifica cartella**, scrive codice e nome, e se è valida preme **Segna**: parte la cascata di cornetti.

Partita, vincitori e cartelle restano salvati nel browser di ciascuno.

## Pubblicazione

Settings → Pages → Deploy from a branch → `main` / root. Il sito sarà su `https://ale2588.github.io/tombolone/`.
