fetch("/prijave")
      .then(r => r.json())
      .then(data => {
        const ul = document.getElementById("lista");
        for (const p of data) {
          const li = document.createElement("li");
          li.textContent = `${p.id}: ${p.naziv}`;
          ul.appendChild(li);
        }
      });