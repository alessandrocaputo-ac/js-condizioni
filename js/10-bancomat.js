// Traccia 10 · Il bancomat
// La consegna è nel README, alla voce "10 · Il bancomat".

/*
  STEPS
  1 - Preparo il messaggio messaggioBancomat
  2 - Chiedo il saldo del conto e quanto l'utente vuole prelevare
  3 - Se l'importo è minore o uguale a 0 il messaggio è `Importo non valido`, 
      altrimenti se l'importo è valido e il saldo basta, il messaggio è `Prelievo effettuato. Calcola il nuovo saldo: saldo - importo prelevato`; 
      altrimenti `Saldo insufficiente`
  4 - Mostro il messaggio in un alert
*/

// # Fase di preparazione
let messaggioBancomat = "";

// # Fase di raccolta dati
const saldoConto = parseInt(prompt("Qual è il saldo totale del conto ?"));
const prelievoRichiesto = parseInt(prompt("Quale importo vuoi prelevare ?"));

// # Fase di elaborazione

if (isNaN(prelievoRichiesto) || prelievoRichiesto <= 0) {
  messaggioBancomat = "Importo non valido";
} else {
  if (saldoConto >= prelievoRichiesto) {
    const nuovoSaldo = saldoConto - prelievoRichiesto;
    messaggioBancomat = `Prelievo effettuato. Nuovo saldo: ${nuovoSaldo} €`;
  } else {
    messaggioBancomat = "Saldo insufficiente";
  }
}

// # Fase di output
alert(messaggioBancomat);
