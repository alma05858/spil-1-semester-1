let points;

let liv;

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}

window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  //skjul andre skærme
  //vis start skærm
  //klik på start knap
  startSpil();
}

function startSpil() {
  //skjul andre skærme
  console.log("startSpil");
  //nustil point og liv
  points = 0;

  //skriv point og lyd ud
  liv = 3;
  document.querySelector("#liv1").classList.remove("life_loss");
  document.querySelector("#liv2").classList.remove("life_loss");
  document.querySelector("#liv3").classList.remove("life_loss");

  //start timer
  document.querySelector("#time_sprite").classList.add("timer");
  //timer done
  document.querySelector("#time_container").addEventListener("animationend", stopSpillet);
  //random position og random delay
  //Random position og random delay
  //Start slide -animationer på elementer

  document.querySelector("#fe_container").classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6));
  document.querySelector("#trold_container").classList.add("slide", "pos" + nyRand(6), "delay" + nyRand(6));

  //fald animation kørt en gang
  //fald animation kørt en gang
  //timer animation færdig
  document.querySelector("#fe_container").addEventListener("mousedown", clickFe);
  document.querySelector("#trold_container").addEventListener("mousedown", clickTrold);
  document.querySelector("#fe_container").addEventListener("animationiteration", feClickReset);
  document.querySelector("#trold_container").addEventListener("animationiteration", troldSlideEnd);
  document.querySelector.removeEventListener("mousedown", clickFe);
  document.querySelector.removeEventListener("mousedown", clickTrold);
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
  document.querySelector("#fe_container").classList.add("stop");
  document.querySelector("#fe_sprite").classList.add("gone");
  document.querySelector("#points").textContent = points;
  document.querySelector("#fe_container").addEventListener("animationend", feClickReset);
}

function feSlideEnd() {
  console.log("feSlideEnd");
  feClickReset();
}

function feClickReset() {
  //skjul andre skærme
  console.log("feClickReset");
  document.querySelector("#fe_container").classList = "";
  document.querySelector("#fe_sprite").classList = "";
  //vis element igen
  //ny random position
  //genstart slide -animation
  document.querySelector("#fe_container").offsetLeft;
  document.querySelector("#fe_container").classList.add("slide", "pos" + nyRand(6));
  document.querySelector.addEventListener("mousedown", clickFe);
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
  document.querySelector("#trold_container").classList.add("stop");
  document.querySelector("#trold_sprite").classList.add("gone");
  document.querySelector("#points").textContent = points;
  //ingen liv tilbage
  document.querySelector("#trold_container").addEventListener("animationend", troldClickReset);
}

function troldSlideEnd() {
  console.log("troldSlideEnd");
  document.querySelector("#liv" + liv).classList.add("life_loss");
  liv--;
  document.querySelector("#trold_container").classList = "";
  document.querySelector("#trold_sprite").classList = "";
  //vis element igen
  //ny random position
  //genstart slide -animation
  document.querySelector("#trold_container").offsetLeft;
  document.querySelector("#trold_container").classList.add("slide", "pos" + nyRand(6));
  document.querySelector("#trold_container").addEventListener("mousedown", clickTrold);
}

function troldClickReset() {
  console.log("troldClickReset");
  document.querySelector("#trold_container").classList = "";
  document.querySelector("#trold_sprite").classList = "";
  //vis element igen
  //ny random position
  //genstart slide -animation
  document.querySelector("#trold_container").offsetLeft;
  document.querySelector("#trold_container").classList.add("slide", "pos" + nyRand(6));
  document.querySelector("#trold_container").addEventListener("mousedown", clickTrold);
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
  console.log("troldSlideReset");
  //fjern alle animationer
  //fjern alle eventListerner-ere
  //[ingen liv tilbage]
  //[ellers]
  //point > 10
}

function gameOver() {
  console.log("gameOver");
  //vis gameover skærm
  //klik genstart1
}

function levelComplete() {
  console.log("levelComplete");
  //vis levelcomplete skærm
  //klik genstart2
}
