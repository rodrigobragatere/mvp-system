const dadosMock = [
  {
    semestre: "2025.2",
    equipe: "Equipe Alpha",
    alunos: ["João", "Maria", "Carlos"],
    notas: [8, 7, 9],
    data: "2025-11-10",
  },
  {
    semestre: "2025.2",
    equipe: "Equipe Beta",
    alunos: ["Ana", "Lucas"],
    notas: [6, 7],
    data: "2025-11-11",
  },
  {
    semestre: "2026.1",
    equipe: "Equipe Gamma",
    alunos: ["Pedro", "Julia"],
    notas: [9, 10],
    data: "2026-04-01",
  },
];

function calcularMedia(notas) {
  return (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(2);
}

/* DASHBOARD PRINCIPAL */
function carregarDashboard() {
  const semestre = document.getElementById("filtroSemestre").value;
  const dadosFiltrados = dadosMock.filter((d) => d.semestre === semestre);

  const ranking = dadosFiltrados.map((d) => ({
    equipe: d.equipe,
    media: Number(calcularMedia(d.notas)),
  }));

  ranking.sort((a, b) => b.media - a.media);

  renderRanking(ranking);
  gerarGrafico(ranking);
}

/* RENDER RANKING */
function renderRanking(ranking) {
  const div = document.getElementById("ranking");
  div.innerHTML = "<h3>🏆 Ranking</h3>";

  ranking.forEach((r, i) => {
    div.innerHTML += `
      <div class="card-dashboard">
        <strong>${i + 1}º</strong> - ${r.equipe} <br>
        Média: ${r.media}
      </div>
    `;
  });
}

/* GRÁFICO */
let chart;

function gerarGrafico(ranking) {
  const ctx = document.getElementById("graficoNotas");

  const labels = ranking.map((r) => r.equipe);
  const dados = ranking.map((r) => r.media);

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Média das Equipes",
          data: dados,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false, // 👈 ESSENCIAL

      scales: {
        y: {
          beginAtZero: true,
          max: 10,
        },
      },
    },
  });
}

/* INIT */
window.onload = carregarDashboard;
