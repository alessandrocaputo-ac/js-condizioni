// Bonus 1 · La pagella
// La consegna è nel README, alla voce "Bonus 1 · La pagella".

/*
  STEPS
  1 - Mi segno i limiti dei voti: voto minimo 1, voto massimo 10, le fasce vanno da 1 a 5, da 6 a 7, da 8 a 9 e poi 10 
      e preparo il messaggio messaggioGiudizio
  2 - Chiedo un voto da 1 a 10
  3 - se non è un numero o è minore di 1 o maggiore di 10: `Voto non  valido,
      altrimenti `Insufficiente` se è sotto il 6, altrimenti `Sufficiente` se il voto è 6 e 7,
      altrimenti `Buono` se il voto è 8 e 9, altrimenti `Ottimo` per 10
  4 - Mostro il risultato in un alert
*/

// # Fase di preparazione
const votoMinimo = 1;
const votoMassimo = 10;

const limitePrimaFascia = 5;
const limiteSecondaFascia = 7;
const limiteTerzaFascia = 9;

let messaggioGiudizio = '';

// # Fase di raccolta dati
const votoAlunno = parseInt(prompt("Qual è il tuo voto ?"));

// # Fase di elaborazione
if (isNaN(votoAlunno) || votoAlunno < votoMinimo || votoAlunno > votoMassimo) {
  messaggioGiudizio = "Voto non valido";
} else if (votoAlunno <= limitePrimaFascia) {
  messaggioGiudizio = "Insufficiente";
} else if (votoAlunno <= limiteSecondaFascia) {
  messaggioGiudizio = "Sufficiente";
} else if (votoAlunno <= limiteTerzaFascia) {
  messaggioGiudizio = "Buono";
} else {
  messaggioGiudizio = "Ottimo";
}

// # Fase di output
alert(messaggioGiudizio);
