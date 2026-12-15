window.addEventListener("DOMContentLoaded", function () {
  const osvjeziBtn = document.getElementById("osvjeziBtn");
  const status1 = document.getElementById("status1");
  const podaci1 = document.getElementById("podaci1");
  const status2 = document.getElementById("status2");
  const podaci2 = document.getElementById("podaci2");

  function dohvatiResurs(url, statusEl, podaciEl, zavrsiJedan) {
    statusEl.textContent = "Učitavanje...";
    statusEl.className = "ucitavanje";

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
      if (ajax.readyState === 4) {
        if (ajax.status === 200) {
          try {
            const data = JSON.parse(ajax.responseText);
            statusEl.textContent = "Uspješno dohvaćeno";
            statusEl.className = "ok";
            podaciEl.textContent = data.naziv + ": " + data.vrijednost;
          } catch (e) {
            statusEl.textContent = "Greška u formatu odgovora";
            statusEl.className = "greska";
          }
        } else {
          statusEl.textContent = "Greška (" + ajax.status + ")";
          statusEl.className = "greska";
        }
        zavrsiJedan();
      }
    };

    ajax.onerror = function () {
      statusEl.textContent = "Greška pri komunikaciji sa serverom";
      statusEl.className = "greska";
      zavrsiJedan();
    };

    ajax.open("GET", url, true);
    ajax.send();
  }

  function osvjezi() {
    osvjeziBtn.disabled = true;
    let zavrseni = 0;

    function provjeriKraj() {
      zavrseni++;
      if (zavrseni === 2) {
        osvjeziBtn.disabled = false;
      }
    }

    dohvatiResurs("/api/resurs1", status1, podaci1, provjeriKraj);
    dohvatiResurs("/api/resurs2", status2, podaci2, provjeriKraj);
  }

  osvjeziBtn.addEventListener("click", osvjezi);
  osvjezi();
});