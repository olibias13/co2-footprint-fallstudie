const co2Daten = [
  {
    land: "Deutschland",
    unternehmen: "Audi",
    branche: "Automobil",
    co2: 120000,
    jahr: 2022,
  },
  {
    land: "USA",
    unternehmen: "Ford",
    branche: "Automobil",
    co2: 150000,
    jahr: 2022,
  },
  {
    land: "USA",
    unternehmen: "OpenAI",
    branche: "Artificial Intelligence",
    co2: 300000,
    jahr: 2022,
  },
  {
    land: "China",
    unternehmen: "BYD",
    branche: "Automobil",
    co2: 200000,
    jahr: 2022,
  },
  {
    land: "Japan",
    unternehmen: "Toyota",
    branche: "Automobil",
    co2: 180000,
    jahr: 2022,
  },
  {
    land: "Deutschland",
    unternehmen: "Siemens",
    branche: "Technologie",
    co2: 100000,
    jahr: 2022,
  },
  {
    land: "USA",
    unternehmen: "Microsoft",
    branche: "Technologie",
    co2: 250000,
    jahr: 2022,
  },
  {
    land: "China",
    unternehmen: "Huawei",
    branche: "Technologie",
    co2: 220000,
    jahr: 2022,
  },
  {
    land: "Japan",
    unternehmen: "Sony",
    branche: "Technologie",
    co2: 160000,
    jahr: 2022,
  },
  {
    land: "Deutschland",
    unternehmen: "BASF",
    branche: "Chemie",
    co2: 140000,
    jahr: 2022,
  },
  {
    land: "USA",
    unternehmen: "Dow Chemical",
    branche: "Chemie",
    co2: 130000,
    jahr: 2022,
  },
  {
    land: "China",
    unternehmen: "Sinopec",
    branche: "Chemie",
    co2: 210000,
    jahr: 2022,
  },
  {
    land: "Japan",
    unternehmen: "Mitsubishi Chemical",
    branche: "Chemie",
    co2: 170000,
    jahr: 2022,
  },
];

function renderTable(daten) {
  const tbody = document.getElementById("co2-table-body");
  tbody.innerHTML = "";

  daten.forEach((eintrag, index) => {
    const tr = document.createElement("tr");

    const tdNummer = document.createElement("td");
    tdNummer.textContent = index + 1;
    tr.appendChild(tdNummer);

    const tdLand = document.createElement("td");
    tdLand.textContent = eintrag.land;
    tr.appendChild(tdLand);

    const tdUnternehmen = document.createElement("td");
    tdUnternehmen.textContent = eintrag.unternehmen;
    tr.appendChild(tdUnternehmen);

    const tdBranche = document.createElement("td");
    tdBranche.textContent = eintrag.branche;
    tr.appendChild(tdBranche);

    const tdCo2 = document.createElement("td");
    tdCo2.textContent = eintrag.co2.toLocaleString("de-DE");
    tr.appendChild(tdCo2);

    const tdJahr = document.createElement("td");
    tdJahr.textContent = eintrag.jahr;
    tr.appendChild(tdJahr);

    tbody.appendChild(tr);
  });
}

renderTable(co2Daten);

const sortierbareSpalten = document.querySelectorAll("th[data-sort]");

sortierbareSpalten.forEach((spalte) => {
  spalte.addEventListener("click", () => {
    const feld = spalte.dataset.sort;
    co2Daten.sort((a, b) => {
      if (typeof a[feld] === "string") {
        return a[feld].localeCompare(b[feld]);
      } else {
        return a[feld] - b[feld];
      }
    });

    renderTable(co2Daten);
  });
});

const filterButton = document.getElementById("filter-button");
function filterUndRender() {
  const landWert = document
    .getElementById("filter-land")
    .value.trim()
    .toLowerCase();
  const unternehmenWert = document
    .getElementById("filter-unternehmen")
    .value.trim()
    .toLowerCase();
  const brancheWert = document
    .getElementById("filter-branche")
    .value.trim()
    .toLowerCase();

  const gefiltert = co2Daten.filter((eintrag) => {
    return (
      eintrag.land.toLowerCase().includes(landWert) &&
      eintrag.unternehmen.toLowerCase().includes(unternehmenWert) &&
      eintrag.branche.toLowerCase().includes(brancheWert)
    );
  });

  renderTable(gefiltert);
}

filterButton.addEventListener("click", filterUndRender);

document.getElementById("rtl-toggle").addEventListener("click", () => {
  if (document.documentElement.dir === "rtl") {
    document.documentElement.dir = "ltr";
  } else {
    document.documentElement.dir = "rtl";
  }
});
