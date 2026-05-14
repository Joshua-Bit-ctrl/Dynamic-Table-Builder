function renderTable(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container with id "${containerId}" not found`);
    return;
  }
  if (!data || data.length === 0) {
    container.innerHTML = "<p>No data to display</p>";
    return;
  }

  let currentData = [...data];
  let sortKey = null;
  let sortAsc = true;

  container.innerHTML = "";

  // Search input
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search...";
  searchInput.style.marginBottom = "10px";
  searchInput.style.padding = "5px";
  searchInput.style.width = "200px";
  container.appendChild(searchInput);

  // Table setup
  const table = document.createElement("table");
  table.style.borderCollapse = "collapse";
  table.style.width = "100%";
  table.style.border = "1px solid #ccc";

  const headers = Object.keys(data[0]);

  // Table head
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  headers.forEach((key) => {
    const th = document.createElement("th");
    th.style.border = "1px solid #ccc";
    th.style.padding = "8px";
    th.style.background = "#f2f2f2";
    th.style.textAlign = "left";

    const titleSpan = document.createElement("span");
    titleSpan.textContent = key;

    const sortBtn = document.createElement("button");
    sortBtn.textContent = "Sort";
    sortBtn.style.marginLeft = "8px";
    sortBtn.style.fontSize = "12px";
    sortBtn.onclick = () => sortTable(key);

    th.appendChild(titleSpan);
    th.appendChild(sortBtn);
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Table body
  const tbody = document.createElement("tbody");
  table.appendChild(tbody);
  container.appendChild(table);

  renderRows(currentData);

  // Search/filter
  searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = data.filter((item) =>
      headers.some((key) => String(item[key]).toLowerCase().includes(term)),
    );
    renderRows(filtered);
  });

  // Sort function
  function sortTable(key) {
    if (sortKey === key) {
      sortAsc = !sortAsc;
    } else {
      sortKey = key;
      sortAsc = true;
    }

    currentData.sort((a, b) => {
      if (a[key] < b[key]) return sortAsc ? -1 : 1;
      if (a[key] > b[key]) return sortAsc ? 1 : -1;
      return 0;
    });

    renderRows(currentData);
  }

  // Render rows
  function renderRows(rows) {
    tbody.innerHTML = "";
    rows.forEach((item) => {
      const tr = document.createElement("tr");
      headers.forEach((key) => {
        const td = document.createElement("td");
        td.style.border = "1px solid #ccc";
        td.style.padding = "8px";
        td.textContent = item[key];
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }
}
