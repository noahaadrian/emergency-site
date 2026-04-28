const form = document.querySelector("form");

function cancelPopup(event) {
  event.preventDefault();

  form.querySelector(":user-invalid").focus();
}

form.addEventListener("invalid", cancelPopup, true);

const outputFirst = document.querySelector("#fnavn_output");
const outputLast = document.querySelector("#størrelse_output");
const outputEmail = document.querySelector("#tilstand_output");
const outputPass = document.querySelector("#lokation_output");
const outputMiljø = document.querySelector("#miljø_output");
const outputFare = document.querySelector("#fare_output");
const outputTrusler = document.querySelector("#trusler_output");
const outputFlyttet = document.querySelector("#flyttet_output");
const outputTerms = document.querySelector("#terms_output");

function handleSubmit(event) {
  // 1. forhindr standardopførslen
  event.preventDefault();

  const formData = new FormData(form);

  // 2. vis værdierne i de rigtige output-felter
  outputFirst.textContent = formData.get("fulde_navn");
  outputLast.textContent = formData.get("størrelse");
  outputEmail.textContent = formData.get("tilstand");
  outputPass.textContent = formData.get("lokation");
  outputMiljø.textContent = formData.getAll("miljø");
  outputFare.textContent = formData.get("fare");
  outputTrusler.textContent = formData.getAll("trusler");
  outputFlyttet.textContent = formData.get("flyttet");
  outputTerms.textContent = formData.get("accept_terms");
  // 2. nustil formular
  form.reset();
}

form.addEventListener("submit", handleSubmit);
