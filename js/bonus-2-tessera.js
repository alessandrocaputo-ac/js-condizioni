// Bonus 2 · La tessera fedeltà
// La consegna è nel README, alla voce "Bonus 2 · La tessera fedeltà".

/*
  STEPS
  1 - Mi segno che con la tessera si ha diritto a uno sconto del 10% e che soltanto se ricevo la risposta si l'utente ha diritto allo sconto
  2 - Chiedo all'utente il prezzo di un prodotto e se ha la tessera fedeltà
  3 - Se l'utente ha la tessera calcolo uno sconto del 10% e scalo dal totale lo sconto applicato,
      altrimenti il prezzo resta quello iniziale
  4 - Mostro il risultato in un alert con: "Prezzo da pagare: " inserendo sempre i decimali
*/

// # Fase di preparazione
const utenteConTessera = "si";
const scontoTessera = 10;

// # Fase di raccolta dati
const prezzoProdotto = parseInt(prompt("Qual è il prezzo del prodotto ?"));
const possiediTessera = prompt("Possiedi la tessera fedeltà ?");

// # Fase di elaborazione
let prezzoFinale = prezzoProdotto;

if (possiediTessera === utenteConTessera) {
  const importoSconto = prezzoProdotto * scontoTessera / 100;
  prezzoFinale = prezzoFinale - importoSconto;
}

// # Fase di output
alert(`Prezzo da pagare: ${prezzoFinale.toFixed(2)} €`);
