// CHART JS
// Line Chart
const ctx = document.getElementById("myLineChart").getContext("2d");

const myLineChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ],
    datasets: [
      {
        label: "Jumlah Pendapatan",
        data: [
          12000000, 19000000, 3000000, 500000, 700000, 15000000, 13000000,
          10000000, 2000000, 4500000, 7700000, 15000000,
        ],
        borderColor: "#012a52",
        backgroundColor: "#2980b9",
        tension: 0.3,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: {
          color: "#012a52",
        },
      },
      tooltip: {
        bodyColor: "#FFFFFF",
        titleColor: "#FFFFFF",
        backgroundColor: "#012a52",
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#012a52", // Label sumbu X
        },
        grid: {
          color: "rgba(75, 192, 192, 0.2)", // Garis bantu X
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: "#012a52", // Label sumbu Y
        },
        grid: {
          color: "rgba(75, 192, 192, 0.2)", // Garis bantu Y
        },
      },
    },
  },
});

// Pie Chart

const ctxPie = document.getElementById("myPieChart").getContext("2d");
const myPieChart = new Chart(ctxPie, {
  type: "pie",
  data: {
    labels: ["Bongkar Muat", "Penumpukan", "Pelra", "Lainnya"],
    datasets: [
      {
        data: [30, 40, 30, 10],
        backgroundColor: ["#012a52", "#2980b9", "#7f8c8d", "#ccc"],
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
  },
});

// FORM SEARCH
document.getElementById("searchInput").addEventListener("keyup", function () {
  const input = this.value.toLowerCase();
  const rows = document.querySelectorAll("#tableBody tr");

  rows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    row.style.display = rowText.includes(input) ? "" : "none";
  });
});

// Tooltip
document.addEventListener("DOMContentLoaded", function () {
  var tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
  );
  tooltipTriggerList.forEach(function (tooltipTriggerEl) {
    new bootstrap.Tooltip(tooltipTriggerEl);
  });
});

// Tab Chart
function openChart(evt, chartName) {
  const tabcontent = document.getElementsByClassName("tabcontent-chart");
  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  const tablinks = document.getElementsByClassName("tablinks-chart");
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
  }

  document.getElementById(chartName).style.display = "block";
  evt.currentTarget.classList.add("active");
}

// Tab Filter
function openFilter(evt, tabName) {
  const tabcontent = document.getElementsByClassName("tabcontent-filter");
  for (let i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  const tablinks = document.getElementsByClassName("tablinks-filter");
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
  }

  document.getElementById(tabName).style.display = "block";
  evt.currentTarget.classList.add("active");
}

// Default open tab
window.onload = function () {
  document.getElementById("defaultOpenChart").click();
  document.getElementById("defaultOpenFilter").click();
};

// Pagination
const table = document.getElementById("dataTable");
const tbody = table.querySelector("tbody");
const rows = tbody.querySelectorAll("tr");
const pagination = document.getElementById("pagination");
const rowsPerPageSelect = document.getElementById("rowsPerPageSelect");

let currentPage = 1;
let rowsPerPage = parseInt(rowsPerPageSelect.value);

function displayRows() {
  const totalRows = rows.length;
  let start = (currentPage - 1) * rowsPerPage;
  let end = start + rowsPerPage;

  rows.forEach((row, index) => {
    row.style.display =
      rowsPerPage === 100 || (index >= start && index < end) ? "" : "none";
  });
}

function setupPagination() {
  pagination.innerHTML = "";
  const totalRows = rows.length;
  const pageCount =
    rowsPerPage === 100 ? 1 : Math.ceil(totalRows / rowsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    const li = document.createElement("li");
    li.className = "page-item" + (i === currentPage ? " active" : "");
    li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
    li.addEventListener("click", function (e) {
      e.preventDefault();
      currentPage = i;
      displayRows();
      setupPagination();
    });
    pagination.appendChild(li);
  }
}

// Dropdown listener
rowsPerPageSelect.addEventListener("change", function () {
  rowsPerPage = parseInt(this.value);
  currentPage = 1;
  displayRows();
  setupPagination();
});

// Initial load
displayRows();
setupPagination();
