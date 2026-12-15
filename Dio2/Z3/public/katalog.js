window.addEventListener("DOMContentLoaded", function () {
  const nazivInput = document.getElementById("naziv");
  const kategorijaSelect = document.getElementById("kategorija");
  const pretraziBtn = document.getElementById("pretraziBtn");
  const porukaEl = document.getElementById("poruka");
  const rezultatiEl = document.getElementById("rezultati");

  function pretrazi() {
    const n = encodeURIComponent(nazivInput.value.trim());
    const k = encodeURIComponent(kategorijaSelect.value);
    const url = "/api/katalog?naziv=" + n + "&kategorija=" + k;

    porukaEl.textContent = "Učitavanje...";
    rezultatiEl.innerHTML = "";
    pretraziBtn.disabled = true;

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
      if (ajax.readyState === 4) {
        pretraziBtn.disabled = false;
        if (ajax.status === 200) {
          try {
            const lista = JSON.parse(ajax.responseText);
            if (!lista.length) {
              porukaEl.textContent = "Nema pronađenih rezultata.";
              return;
            }
            porukaEl.textContent = "Pronađeno zapisa: " + lista.length;
            lista.forEach(function (zapis) {
              const li = document.createElement("li");
              li.textContent = zapis.naziv + " (" + zapis.kategorija + ")";
              rezultatiEl.appendChild(li);
            });
          } catch (e) {
            porukaEl.textContent = "Greška pri obradi odgovora.";
          }
        } else {
          porukaEl.textContent = "Greška pri pretrazi (" + ajax.status + ").";
        }
      }
    };

    ajax.onerror = function () {
      pretraziBtn.disabled = false;
      porukaEl.textContent = "Greška pri slanju zahtjeva.";
    };

    ajax.open("GET", url, true);
    ajax.send();
  }

  pretraziBtn.addEventListener("click", pretrazi);
  pretrazi();
});