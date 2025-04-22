let points;

let liv;

let speed;

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}

const fe1 = document.querySelector("#fe_container");
const fe2 = document.querySelector("#fe_container2");
const fe3 = document.querySelector("#fe_container3");
const trold1 = document.querySelector("#trold_container");
const trold2 = document.querySelector("#trold_container2");

window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#intro").classList.add("hide");
  document.querySelector("#start").classList.remove("hide");

  document.querySelector("#start_knap").addEventListener("click", pitch);
}

function pitch() {
  console.log("pitch");
  // Skjul andre skærme
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#start").classList.add("hide");

  // Vis pitch skærm
  document.querySelector("#intro").classList.remove("hide");

  document.querySelector("#intro_knap").addEventListener("click", startSpil);
}

function startSpil() {
  //skjul andre skærme
  console.log("startSpil");

  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#intro").classList.add("hide");

  //nustil point og liv
  points = 0;

  //skriv point og lyd ud
  liv = 3;
  document.querySelector("#liv1").classList.remove("life_loss");
  document.querySelector("#liv2").classList.remove("life_loss");
  document.querySelector("#liv3").classList.remove("life_loss");

  //nustil speed
  speed = "speed1";

  //start timer
  document.querySelector("#time_sprite2").classList.add("timer");
  //timer done
  document.querySelector("#time_container").addEventListener("animationend", stopSpillet);
  //random position og random delay
  //Random position og random delay
  //Start slide -animationer på elementer

  fe1.classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  fe1.addEventListener("mousedown", clickFe);
  fe1.addEventListener("animationiteration", feClickReset);

  fe2.classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  fe2.addEventListener("mousedown", clickFe);
  fe2.addEventListener("animationiteration", feClickReset);

  fe3.classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  fe3.addEventListener("mousedown", clickFe);
  fe3.addEventListener("animationiteration", feClickReset);

  trold1.classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  trold1.addEventListener("mousedown", clickTrold);
  trold1.addEventListener("animationiteration", troldSlideEnd);
  //trold1.addEventListener("animationiteration", feClickReset);

  trold2.classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  trold2.addEventListener("mousedown", clickTrold);
  trold2.addEventListener("animationiteration", troldSlideEnd);

  //fald animation kørt en gang
  //fald animation kørt en gang
  //timer animation færdig

  //document.querySelector.removeEventListener("mousedown", clickFe);
  //document.querySelector.removeEventListener("mousedown", clickTrold);
}

function clickFe() {
  //skjul andre skærme
  console.log("clickFe");
  //du mister et point
  //skriv point ud
  //afspil græde lyd
  //start feForsvind animation igen
  //feForsvind -animation færdig
  points--;
  this.classList.add("stop");
  this.firstElementChild.classList.add("gone");
  document.querySelector("#points").textContent = points;
  this.addEventListener("animationend", feClickReset);
}

function feSlideEnd() {
  console.log("feSlideEnd");
  feClickReset();
}

function feClickReset() {
  //skjul andre skærme
  console.log("feClickReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  //vis element igen
  //ny random position
  //genstart slide -animation
  this.offsetLeft;
  this.classList.add("slide", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickFe);
}

function clickTrold() {
  //skjul andre skærme
  console.log("clickTrold");
  //får et point
  //skriv point ind
  //afspil trylle puf lyd
  //troldForsvind -animation
  //troldForsvind -animation færdig
  points++;
  this.classList.add("stop");
  this.firstElementChild.classList.add("gone");
  document.querySelector("#points").textContent = points;
  //ingen liv tilbage
  this.addEventListener("animationend", troldClickReset);
  if (points >= 4) {
    speed = "speed3";
    console.log("speed er nu på speed3 ");
  } else if (points >= 2) {
    console.log("speed er nu " + speed);
    speed = "speed2";
  }
}

function troldSlideEnd() {
  console.log("troldSlideEnd");
  document.querySelector("#liv" + liv).classList.add("life_loss");
  liv--;
  this.classList = "";
  this.firstElementChild.classList = "";
  //vis element igen
  //ny random position
  //genstart slide -animation
  this.offsetLeft;
  this.classList.add("slide", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickTrold);
  if (liv <= 0) {
    stopSpillet();
  }
}

function troldClickReset() {
  console.log("troldClickReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  //vis element igen
  //ny random position
  //genstart slide -animation
  this.offsetLeft;
  this.classList.add("slide", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickTrold);
}

function troldSlideReset() {
  console.log("troldSlideReset");
  //du mister et liv
  //skriv liv ud
  //vis element igen
  //ny random position
  //genstart fald -animation
  //ingen liv tilbage
  //slide -animation kørt en gang
}

function stopSpillet() {
  console.log("stopSpillet");

  //fjern alle eventListerner-ere
  document.querySelector("#time_container").removeEventListener("animationend", stopSpillet);
  document.querySelector("#time_sprite").classList.remove("timer");

  fe1.classList = "";
  fe1.firstElementChild.classList = "";
  fe1.removeEventListener("mousedown", clickFe);
  fe1.removeEventListener("animationiteration", feClickReset);
  fe1.removeEventListener("animationend", feClickReset);

  fe2.classList = "";
  fe2.firstElementChild.classList = "";
  fe2.removeEventListener("mousedown", clickFe);
  fe2.removeEventListener("animationiteration", feClickReset);
  fe2.removeEventListener("animationend", feClickReset);

  fe3.classList = "";
  fe3.firstElementChild.classList = "";
  fe3.removeEventListener("mousedown", clickFe);
  fe3.removeEventListener("animationiteration", feClickReset);
  fe3.removeEventListener("animationend", feClickReset);

  trold1.classList = "";
  trold1.firstElementChild.classList = "";
  trold1.classList.remove("slide");
  trold1.removeEventListener("mousedown", clickTrold);
  trold1.removeEventListener("animationiteration", troldSlideEnd);
  trold1.removeEventListener("animationend", troldClickReset);

  trold2.classList = "";
  trold2.firstElementChild.classList = "";
  trold2.classList.remove("slide");
  trold2.removeEventListener("mousedown", clickTrold);
  trold2.removeEventListener("animationiteration", troldSlideEnd);
  trold2.removeEventListener("animationend", troldClickReset);
  //fjern alle animationer

  //[ingen liv tilbage]
  //[ellers]
  //point > 10
  if (liv <= 0) {
    gameOver();
  } else if (points >= 3) {
    levelComplete();
  } else {
    gameOver();
  }
}

function gameOver() {
  console.log("gameOver");
  //vis gameover skærm
  document.querySelector("#game_over").classList.remove("hide");
  //klik genstart1
  document.querySelector("#game_over_knap").addEventListener("click", startSpil);
}

function levelComplete() {
  console.log("levelComplete");
  //vis levelcomplete skærm
  document.querySelector("#level_complete").classList.remove("hide");

  //Klik på genstart2
  document.querySelector("#level_complete_knap").addEventListener("click", startSpil);
}
