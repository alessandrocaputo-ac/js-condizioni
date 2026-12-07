// Traccia 09 · Come mi vesto?
// La consegna è nel README, alla voce "09 · Come mi vesto?".

/*
  STEPS
  1 - Mi segno che il limite di temperatura è di 15 gradi e che se l'utente risponde si significa che piove
  2 - Chiedo all'utente la temperatura esterna
  3 - Se non è un numero il messaggio sarà 'Scrivi la temperatura',
      altrimenti se è da 15 gradi in su il messaggio sarà 'Vai leggero',
      altrimenti se è sotto i 15 gradi chiedo se piove,
        se risponde si il messaggio sarà 'Metti l'impermeabile',
        altrimenti il messaggio sarà 'Metti la giacca'.
  4 - Mostro il messaggio in un alert
*/

// # Fase di preparazione
const limiteTemperatura = 15;
const sePiove = "si";

let messaggioTemperatura = "";

// # Fase di raccolta dati
const temperaturaEsterna = parseInt(prompt("Qual è la temperatura esterna?"));

// # Fase di elaborazione
if (isNaN(temperaturaEsterna)) {
  messaggioTemperatura = "Scrivi la temperatura";
} else if (temperaturaEsterna >= limiteTemperatura) {
  messaggioTemperatura = "Vai leggero";
} else {
  const rispostaPioggia = prompt("Piove ?");
  if (rispostaPioggia === sePiove) {
    messaggioTemperatura = "Metti l'impermeabile";
  } else {
    messaggioTemperatura = "Metti la giacca";
  }
}



// # Fase di output
alert(messaggioTemperatura);
