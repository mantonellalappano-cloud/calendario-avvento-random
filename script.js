
const caselle = document.querySelectorAll(".casella");

const sorprese = [
    "🎄 Buon inizio di dicembre!",
    "❤️ Regala un sorriso",
    "☕ Concediti una pausa",
    "🎁 Fai un piccolo regalo",
    "⭐ Credi nei tuoi sogni",
    "🍫 Mangia qualcosa di buono",
    "🎶 Ascolta una canzone natalizia",
    "😊 Sorridi!",
    "❄️ Goditi la magia del Natale",
    "💌 Scrivi un messaggio affettuoso",
    "🎅 La magia è nell'aria!",
    "🍪 Prepara dei biscotti",
    "❤️ Dedica tempo a chi ami",
    "✨ Esprimi un desiderio",
    "🎄 Decora la casa",
    "☃️ Divertiti!",
    "🎁 Fai una sorpresa",
    "🌟 Non smettere di sognare",
    "🍬 Concediti una dolcezza",
    "🎶 Canta una canzone",
    "❤️ Diffondi gentilezza",
    "🎅 Il Natale si avvicina!",
    "🎁 Prepara i regali",
    "🎄 Buon Natale!"
];

// Funzione per mescolare le frasi
function mescolaFrasi(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Recuperiamo la combinazione salvata
const chiaveFrasi = "calendarioAvventoRandom";

let sorpreseUtente = JSON.parse(localStorage.getItem(chiaveFrasi));

// Se non esiste, creiamo una nuova combinazione
if (!sorpreseUtente) {
    console.log("FRASI RANDOM:", sorpreseUtente);
    sorpreseUtente = [...sorprese];

    const frasiIntermedie = sorpreseUtente.slice(1, 23);

    mescolaFrasi(frasiIntermedie);

    sorpreseUtente.splice(1, 22, ...frasiIntermedie);

    localStorage.setItem(
        chiaveFrasi,
        JSON.stringify(sorpreseUtente)
    );
}


const oggi = new Date();
const mese = oggi.getMonth();
const giorno = oggi.getDate();

// Recuperiamo i giorni già aperti
let giorniAperti = JSON.parse(
    localStorage.getItem("giorniAperti")
) || [];

// Coloriamo le caselle già aperte
caselle.forEach(function(casella, indice) {

    const numeroGiorno = indice + 1;

    if (giorniAperti.includes(numeroGiorno)) {
        casella.style.background = "#FFD700";
        casella.style.color = "#165B33";
    }

    casella.addEventListener("click", function() {

        if (mese === 11 && numeroGiorno <= giorno) {

            alert(sorpreseUtente[indice]);

            if (!giorniAperti.includes(numeroGiorno)) {

                giorniAperti.push(numeroGiorno);

                localStorage.setItem(
                    "giorniAperti",
                    JSON.stringify(giorniAperti)
                );

                casella.style.background = "#FFD700";
                casella.style.color = "#165B33";
            }

        } else {

            alert("🎅 Non puoi ancora aprire questa casella!");

        }

    });

});



// Registriamo il Service Worker
if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./sw.js")
            .then(function() {
                console.log("App pronta per funzionare offline!");
            })
            .catch(function(errore) {
                console.log("Errore:", errore);
            });

    });

}


