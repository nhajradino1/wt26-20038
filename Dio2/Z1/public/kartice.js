window.addEventListener("DOMContentLoaded", function () {
  const dugmad = document.querySelectorAll(".tab-btn");
  const okvir = document.getElementById("sadrzaj");

  function ucitajKarticu(url, aktivnoDugme) {
    dugmad.forEach(function (btn) {
      btn.classList.remove("active");
    });
    if (aktivnoDugme) {
      aktivnoDugme.classList.add("active");
    }

    okvir.innerHTML = "Učitavanje...";

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
      if (ajax.readyState === 4) {
        if (ajax.status === 200) {
          okvir.innerHTML = ajax.responseText;
        } else {
          okvir.innerHTML = "Greška pri učitavanju (status: " + ajax.status + ").";
        }
      }
    };
    ajax.open("GET", url, true);
    ajax.send();
  }

  dugmad.forEach(function (btn) {
    btn.addEventListener("click", function () {
      ucitajKarticu(this.getAttribute("data-url"), this);
    });
  });

  ucitajKarticu("stranica1.html", dugmad[0]);
});