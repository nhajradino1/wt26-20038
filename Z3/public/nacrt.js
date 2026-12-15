window.addEventListener("DOMContentLoaded", function () {
  const forma = document.getElementById("nacrtForma");
  const naslovInput = document.getElementById("naslov");
  const opisInput = document.getElementById("opis");
  const kategorijaSelect = document.getElementById("kategorija");
  const sacuvajBtn = document.getElementById("sacuvajBtn");
  const obrisiBtn = document.getElementById("obrisiBtn");
  const porukaDiv = document.getElementById("poruka");

  forma.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  function postaviPoruku(tekst, tip) {
    porukaDiv.textContent = tekst;
    porukaDiv.className = tip || "info";
  }

  function ucitajNacrt() {
    postaviPoruku("Provjera sačuvanog nacrta u sesiji...", "info");

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
      if (ajax.readyState === 4) {
        if (ajax.status === 200) {
          try {
            const data = JSON.parse(ajax.responseText);
            if (data.postoji && data.nacrt) {
              naslovInput.value = data.nacrt.naslov || "";
              opisInput.value = data.nacrt.opis || "";
              if (data.nacrt.kategorija) {
                kategorijaSelect.value = data.nacrt.kategorija;
              }
              postaviPoruku(data.poruka || "Učitan sačuvani nacrt.", "ok");
            } else {
              postaviPoruku(
                data.poruka || "Nema sačuvanih podataka o nacrtu.",
                "info"
              );
            }
          } catch (e) {
            postaviPoruku("Greška pri parsiranju odgovora sa servera.", "err");
          }
        } else {
          postaviPoruku("Greška pri dohvatanju nacrta (status " + ajax.status + ").", "err");
        }
      }
    };

    ajax.onerror = function () {
      postaviPoruku("Mrežna greška pri dohvatanju nacrta.", "err");
    };

    ajax.open("GET", "/nacrt", true);
    ajax.send();
  }

  function sacuvajNacrt() {
    const payload = {
      naslov: naslovInput.value,
      opis: opisInput.value,
      kategorija: kategorijaSelect.value
    };

    sacuvajBtn.disabled = true;
    obrisiBtn.disabled = true;
    postaviPoruku("Čuvanje nacrta...", "info");

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
      if (ajax.readyState === 4) {
        sacuvajBtn.disabled = false;
        obrisiBtn.disabled = false;

        let odgovor = null;
        try {
          odgovor = JSON.parse(ajax.responseText);
        } catch (e) {
          odgovor = null;
        }

        if (ajax.status === 200 && odgovor && odgovor.uspjeh) {
          postaviPoruku(odgovor.poruka, "ok");
        } else {
          const poruka =
            (odgovor && odgovor.poruka) ||
            "Greška pri čuvanju nacrta (status " + ajax.status + ").";
          postaviPoruku(poruka, "err");
        }
      }
    };

    ajax.onerror = function () {
      sacuvajBtn.disabled = false;
      obrisiBtn.disabled = false;
      postaviPoruku("Mrežna greška pri slanju zahtjeva za čuvanje.", "err");
    };

    ajax.open("POST", "/nacrt", true);
    ajax.setRequestHeader("Content-Type", "application/json");
    ajax.send(JSON.stringify(payload));
  }

  function obrisiNacrt() {
    sacuvajBtn.disabled = true;
    obrisiBtn.disabled = true;
    postaviPoruku("Brisanje nacrta iz sesije...", "info");

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
      if (ajax.readyState === 4) {
        sacuvajBtn.disabled = false;
        obrisiBtn.disabled = false;

        let odgovor = null;
        try {
          odgovor = JSON.parse(ajax.responseText);
        } catch (e) {
          odgovor = null;
        }

        if (ajax.status === 200 && odgovor && odgovor.uspjeh) {
          naslovInput.value = "";
          opisInput.value = "";
          kategorijaSelect.selectedIndex = 0;
          postaviPoruku(odgovor.poruka, "ok");
        } else {
          const poruka =
            (odgovor && odgovor.poruka) ||
            "Greška pri brisanju nacrta (status " + ajax.status + ").";
          postaviPoruku(poruka, "err");
        }
      }
    };

    ajax.onerror = function () {
      sacuvajBtn.disabled = false;
      obrisiBtn.disabled = false;
      postaviPoruku("Mrežna greška pri brisanju nacrta.", "err");
    };

    ajax.open("DELETE", "/nacrt", true);
    ajax.send();
  }

  sacuvajBtn.addEventListener("click", sacuvajNacrt);
  obrisiBtn.addEventListener("click", obrisiNacrt);

  ucitajNacrt();
});