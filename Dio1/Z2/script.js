const reOznaka = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

document.getElementById("btnMaskiraj").addEventListener("click", () => {
  const tekst = document.getElementById("biljeska").value;
  const mod = document.querySelector('input[name="mod"]:checked').value;
  const pronadjene = tekst.match(/\[[A-Z]{3}-\d{4}\]/g) || [];

  const maskirano = tekst.replace(reOznaka, (_, slova, prveDvije, zadnjeDvije) => {
    if (mod === "sve") return `[${slova}-****]`;
    return `[${slova}-**${zadnjeDvije}]`;
  });

  document.getElementById("rezultat").innerHTML =
    `Pronađeno: ${pronadjene.join(", ") || "nema"}<br>Rezultat: ${maskirano}`;
});
