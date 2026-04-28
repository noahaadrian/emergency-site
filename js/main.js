window.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#mand").addEventListener("click", infomand);
  document.querySelector("#fod").addEventListener("click", infofod);
  document.querySelector("#sten").addEventListener("click", infosten);

  function infostart() {
    console.log("start");
    document.querySelector(".info-text > h2").textContent = "VÆLG ET OBJEKT";
    document.querySelector(".placeholder").innerHTML =
      "Du befinder dig i en verden, hvor mennesker er blevet krympet til miniature størrelse.<br><br>Klik på et objekt i omgivelserne for at lære, hvordan du overlever.";
    document.querySelector("#efficiency").innerHTML =
      "<h3>HVAD KAN DU GØRE?</h3><ul><li>Klik på manden for overlevelsesstrategier</li><li>Klik på foden for at forstå farer</li><li>Klik på stenen for at finde beskyttelse</li></ul>";
    document.querySelector("#requirement").innerHTML =
      "<h3>TIP</h3><p>Udforsk alle elementer for at få den fulde forståelse af din situation</p>";
  }
  function infomand() {
    console.log("infomand");
    active_part = "mand";
    document.querySelector(".info-text > h2").textContent =
      "OVERLEVELSE SOM MINIATURE";
    document.querySelector(".placeholder").textContent =
      "Du er blevet krympet til en brøkdel af din normale størrelse. Det betyder, at verden omkring dig ikke længere er designet til dig. Selv små bevægelser og beslutninger kan afgøre, om du overlever eller ej.";
    document.querySelector("#efficiency").innerHTML =
      "<h3>ADFÆRD I FELTEN</h3> <ul><li>Bevæg dig langsomt og kontrolleret</li><li>Hold dig tæt på skjul hele tiden</li><li>Undgå at tiltrække opmærksomhed</li><li>Lyt til omgivelserne før du handler</li></ul>";
    document.querySelector("#requirement").innerHTML =
      "<h3>MENTAL OVERLEVELSE</h3><ul><li>Panik er din værste fjende</li><li>Tænk strategisk - ikke impulsivt</li><li>Prioritér sikkerhed frem for hastighed</li><li>Observer før du bevæger dig</li></ul>";
  }

  function infofod() {
    console.log("infofod");
    active_part = "fod";
    document.querySelector(".info-text > h2").textContent = "EKSTREM FAREZONE";
    document.querySelector(".placeholder").textContent =
      "I din nuværende størrelse er et menneskes fod ikke bare en kropsdel. Det er en katastrofe. Hvert skridt kan skabe trykbølger, der kan knuse dig eller kaste dig flere meter væk.";
    document.querySelector("#efficiency").innerHTML =
      "<h3>DIREKTE TRUSLER</h3> <ul><li>Ét skridt kan øjeblikkeligt dræbe dig</li><li>Jordens rystelser afslører bevægelse</li><li>Skygger kan indikere kommende fare</li><li>Uforudsigelige bevægelser gør flugt svær</li></ul>";
    document.querySelector("#requirement").innerHTML =
      "<h3>OVERLEVELSESTAKTIK</h3> <ul><li>Reagér hurtigt på vibrationer</li><li>Søg dækning under faste objekter</li><li>Undgå områder med gentagne bevægelser</li><li>Stop op i stedet for at løbe blindt</li></ul>";
  }

  function infosten() {
    console.log("infosten");
    active_part = "sten";
    document.querySelector(".info-text > h2").textContent =
      "NATURLIG BESKYTTELSE";
    document.querySelector(".placeholder").textContent =
      "I en verden hvor alt er blevet større end dig, kan selv simple elementer som en sten være forskellen på liv og død. Den giver struktur, skygge og stabilitet i et ellers kaotisk miljø.";
    document.querySelector("#efficiency").innerHTML =
      "<h3>FORDELE VED STENEN</h3> <ul><li>Stabil beskyttelse mod vind og bevægelse</li><li>Skaber skygge og temperaturkontrol</li><li>Kan bruges som fast orienteringspunkt</li><li>Reducerer risikoen for at blive opdaget</li></ul>";
    document.querySelector("#requirement").innerHTML =
      "<h3>TING DU SKAL VÆRE OPMÆRKSOM PÅ</h3> <ul><li>Insekter kan gemme sig under stenen</li><li>Fugtige områder kan være glatte</li><li>Pludselige bevægelser kan flytte stenen</li><li>Begrænset plads kræver planlægning</li></ul>";
  }

  /*  funktionalitet til knapperne  */

  const mand = document.querySelector("#mand");
  const fod = document.querySelector("#fod");
  const sten = document.querySelector("#sten");

  const buttons_mand = document.querySelector("#buttons_mand");
  const buttons_fod = document.querySelector("#buttons_fod");
  const buttons_sten = document.querySelector("#buttons_sten");

  let active_part = "";

  buttons_mand.addEventListener("click", infomand);
  buttons_fod.addEventListener("click", infofod);
  buttons_sten.addEventListener("click", infosten);

  buttons_mand?.addEventListener("mouseover", highlightmand);
  buttons_fod?.addEventListener("mouseover", highlightfod);
  buttons_sten?.addEventListener("mouseover", highlightsten);

  buttons_mand?.addEventListener("mouseout", de_light);
  buttons_fod?.addEventListener("mouseout", de_light);
  buttons_sten?.addEventListener("mouseout", de_light);

  function highlightmand() {
    mand.style.filter = "brightness(1.4)";
  }

  function highlightfod() {
    fod.style.filter = "brightness(1.4)";
  }

  function highlightsten() {
    sten.style.filter = "brightness(1.4)";
  }

  function de_light() {
    console.log("de_light");
    console.log(active_part);
    if (active_part !== "mand") mand.style.filter = "";
    if (active_part !== "fod") fod.style.filter = "";
    if (active_part !== "sten") sten.style.filter = "";
  }

  infostart();
});
