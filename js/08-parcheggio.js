// Traccia 08 · Il parcheggio
// La consegna è nel README, alla voce "08 · Il parcheggio".

/*
  STEPS
  1 - Mi segno che il parcheggio costa 5 € fino a 2 ore, 10 € fino a 5 ore, 15 € oltre le 5 ore
  2 - Chiedo quante ore resta l'auto nel parcheggio
  3 - Se l'utente non scrive un numero, o scrive un numero minore di 1, stampo `Scrivi il numero di ore`, altrimenti se l'utente scrive un numero uguale o minore di 2, stampo: 'Da pagare: 5€', altrimenti se scrive un numero uguale o minore di 5, stampo 'Da pagare: 10 €, altrimenti stampo: 'Da pagare: 15 € 
  4 - Stampo in console il risultato
*/

// # Fase di preparazione
const prezzoFinoDueOre = 5;
const prezzoFinoCinqueOre = 10;
const prezzoOltreCinqueOre = 15;
const limitePrimaFascia = 2;
const limiteSecondaFascia = 5;

let messaggioPagamento = '';

// # Fase di raccolta dati
const tempoParcheggio = parseInt(prompt("Quante ore resterà l'auto nel parcheggio ?"));

// # Fase di elaborazione
if (isNaN(tempoParcheggio) || tempoParcheggio < 1) {
  messaggioPagamento = "Scrivi il numero di ore";
} else if (tempoParcheggio <= limitePrimaFascia) {
  messaggioPagamento = `Da pagare: ${prezzoFinoDueOre} €`;
} else if (tempoParcheggio <= limiteSecondaFascia) {
  messaggioPagamento = `Da pagare: ${prezzoFinoCinqueOre} €`;
} else {
  messaggioPagamento = `Da pagare: ${prezzoOltreCinqueOre} €`;
}

// # Fase di output
console.log(messaggioPagamento);
