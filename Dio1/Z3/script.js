const reStrogoVrijeme = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const reVremenaUTekstu = /(?:^|(?<=\s))(?:[01]\d|2[0-3]):[0-5]\d(?=\s|$)/g;

document.getElementById("btnProvjeri").addEventListener("click", () => {
  const val = document.getElementById("vrijeme").value.trim();
  const ok = reStrogoVrijeme.test(val);
  document.getElementById("statusVremena").textContent =
    ok ? "Ispravan 24-satni format." : "Neispravan unos (dozvoljeno 00:00 - 23:59).";
});

document.getElementById("btnIzvuci").addEventListener("click", () => {
  const tekst = document.getElementById("recenica").value;
  const pogodci = tekst.match(reVremenaUTekstu) || [];
  const ul = document.getElementById("listaVremena");
  ul.innerHTML = "";
  for (const v of pogodci) {
    const li = document.createElement("li");
    li.textContent = v;
    ul.appendChild(li);
  }
});
