let score = {
  puntos: { jugador1: 0, jugador2: 0 },
  games:  { jugador1: 0, jugador2: 0 },
  sets:   { jugador1: 0, jugador2: 0 }
};

let historico = {
  
  games:  { jugador1: [], jugador2: [] },
 
};

const Jugador1 = document.getElementById("Jugador1");
const puntosJugador1 = document.getElementById("puntosJugador1");
const juegosJugador1 = document.getElementById("juegosJugador1");
const setsJugador1 = document.getElementById("setsJugador1");
const Jugador2 = document.getElementById("Jugador2");
const puntosJugador2 = document.getElementById("puntosJugador2");
const juegosJugador2 = document.getElementById("juegosJugador2");
const setsJugador2 = document.getElementById("setsJugador2");
const historial = document.getElementById("historial");
const modal = document.getElementById("modal");
const jugador1Set1 = document.getElementById("jugador1Set1");
const jugador1Set2 = document.getElementById("jugador1Set2");
const jugador1Set3 = document.getElementById("jugador1Set3");
const jugador1Set4 = document.getElementById("jugador1Set4");
const jugador1Set5 = document.getElementById("jugador1Set5");
const jugador2Set1 = document.getElementById("jugador2Set1");
const jugador2Set2 = document.getElementById("jugador2Set2");
const jugador2Set3 = document.getElementById("jugador2Set3");
const jugador2Set4 = document.getElementById("jugador2Set4");
const jugador2Set5 = document.getElementById("jugador2Set5");

let deuce = 0;

function reset (jugador1,jugador2){

  score.puntos[jugador1]++;

  if (score.games[jugador1]===6 && score.games[jugador2]===6) {

    let p1 = score.puntos[jugador1];
    let p2 = score.puntos[jugador2];
    let dif = Math.abs(p1-p2)

   if (score.puntos[jugador1]===7 && dif>=2) {
      score.games[jugador1]++;
      historico.games[jugador1].push(score.games[jugador1]);
      historico.games[jugador2].push(score.games[jugador2]);
      score.puntos[jugador1] = 0;
      score.puntos[jugador2] = 0;
      score.games[jugador1] = 0;
      score.games[jugador2] = 0;
      score.sets[jugador1]++;
      console.log(historico);
    }

    if (score.puntos[jugador1]>=5 && score.puntos[jugador2]>=5 && dif>=2) {
      score.games[jugador1]++;
      historico.games[jugador1].push(score.games[jugador1]);
      historico.games[jugador2].push(score.games[jugador2]);
      score.puntos[jugador1] = 0;
      score.puntos[jugador2] = 0;
      score.games[jugador1] = 0;
      score.games[jugador2] = 0;
      score.sets[jugador1]++;
      console.log(historico);
    }

    puntosJugador1.textContent = score.puntos.jugador1;
    juegosJugador1.textContent = score.games.jugador1;
    puntosJugador2.textContent = score.puntos.jugador2;
    juegosJugador2.textContent = score.games.jugador2;
    jugador1Set1.textContent = historico.games.jugador1[0]
    jugador1Set2.textContent = historico.games.jugador1[1]
    jugador1Set3.textContent = historico.games.jugador1[2]
    jugador1Set4.textContent = historico.games.jugador1[3]
    jugador1Set5.textContent = historico.games.jugador1[4]
    jugador2Set1.textContent = historico.games.jugador2[0]
    jugador2Set2.textContent = historico.games.jugador2[1]
    jugador2Set3.textContent = historico.games.jugador2[2]
    jugador2Set4.textContent = historico.games.jugador2[3]
    jugador2Set5.textContent = historico.games.jugador2[4]

    

    
  } else {
  
  if (score.puntos[jugador1]>=3 && score.puntos[jugador2]>=3) {

    
    
    if (score.puntos[jugador1]===3 && score.puntos[jugador2]===3) {

      deuce++;
      console.log(`deuce: ${deuce}`)

    }

    
    if (score.puntos[jugador1]===5) {
      score.puntos[jugador1] = 0;
      score.puntos[jugador2] = 0;
      score.games[jugador1]++;
      deuce = 0;
    }
    
    if (score.puntos[jugador1]===4 && score.puntos[jugador2]===4) {

      score.puntos[jugador1] = 3;
      score.puntos[jugador2] = 3;
      deuce++;
      console.log(`deuce: ${deuce}`)

    }

      
  } else {
    
    if (score.puntos[jugador1]===4) {
      score.puntos[jugador1] = 0;
      score.puntos[jugador2] = 0;
      score.games[jugador1]++;
    }

      
  }

  if (score.games[jugador1]>=5 && score.games[jugador2]>=5) {
    
    if (score.games[jugador1]===7) {
      historico.games[jugador1].push(score.games[jugador1]);
      historico.games[jugador2].push(score.games[jugador2]);
      score.games[jugador1] = 0;
      score.games[jugador2] = 0;
      score.sets[jugador1]++;
      console.log(historico);
    }
    
    if (score.games[jugador1]===6 && score.games[jugador2]===6) {

      console.log("tie-break")

    }

      
  } else {
    
    if (score.games[jugador1]===6) {
      historico.games[jugador1].push(score.games[jugador1]);
      historico.games[jugador2].push(score.games[jugador2]);
      score.games[jugador1] = 0;
      score.games[jugador2] = 0;
      score.sets[jugador1]++;
      console.log(historico);
    }

      
  }

  puntosJugador1.textContent = convertidor(score.puntos.jugador1);
  juegosJugador1.textContent = score.games.jugador1;
  puntosJugador2.textContent = convertidor(score.puntos.jugador2);
  juegosJugador2.textContent = score.games.jugador2;
  jugador1Set1.textContent = historico.games.jugador1[0]
  jugador1Set2.textContent = historico.games.jugador1[1]
  jugador1Set3.textContent = historico.games.jugador1[2]
  jugador1Set4.textContent = historico.games.jugador1[3]
  jugador1Set5.textContent = historico.games.jugador1[4]
  jugador2Set1.textContent = historico.games.jugador2[0]
  jugador2Set2.textContent = historico.games.jugador2[1]
  jugador2Set3.textContent = historico.games.jugador2[2]
  jugador2Set4.textContent = historico.games.jugador2[3]
  jugador2Set5.textContent = historico.games.jugador2[4]
  
  

  }

}

function convertidor (points){

  let tabla = ["0","15","30","40","A"]

  return tabla[points]  
}


puntosJugador1.addEventListener("click", () => {
  
  reset("jugador1","jugador2");


});

puntosJugador2.addEventListener("click", () => {
  
   
  reset("jugador2","jugador1");
  

});

historial.addEventListener("click", () => {
  
   
  modal.style.display = "flex";
  

});

modal.addEventListener("click", () => {
  
   
  modal.style.display = "none";
  

});
