function getEquipes() {
  return JSON.parse(localStorage.getItem("equipes")) || [];
}

function salvarEquipes(lista) {
  localStorage.setItem("equipes", JSON.stringify(lista));
}

function carregarAlunosSelect() {
  const select = document.getElementById("alunosSelect");
  select.innerHTML = "";

  getAlunos().forEach(a => {
    select.innerHTML += `<option value="${a.id}">
      ${a.nome} (${a.matricula})
    </option>`;
  });
}

function salvarEquipe() {
  const codigo = document.getElementById("codigo").value.trim();
  const nome = document.getElementById("nomeEquipe").value.trim();
  const select = document.getElementById("alunosSelect");

  const alunosSelecionados = Array.from(select.selectedOptions).map(opt => Number(opt.value));

  if (!codigo || !nome) {
    alert("Código e nome são obrigatórios!");
    return;
  }

  let equipes = getEquipes();

  // valida código único
  if (equipes.find(e => e.codigo === codigo)) {
    alert("Código da equipe já existe!");
    return;
  }

  equipes.push({
    id: Date.now(),
    codigo,
    nome,
    alunos: alunosSelecionados
  });

  salvarEquipes(equipes);
  listarEquipes();
  limparCampos();
}

function listarEquipes() {
  const lista = document.getElementById("listaEquipes");
  lista.innerHTML = "";

  const alunos = getAlunos();

  getEquipes().forEach(e => {

    const nomesAlunos = e.alunos.map(id => {
      const aluno = alunos.find(a => a.id === id);
      return aluno ? aluno.nome : "N/A";
    });

    lista.innerHTML += `
      <li>
        <strong>${e.nome}</strong> (${e.codigo})<br>
        Alunos: ${nomesAlunos.join(", ") || "Nenhum"}
      </li>
    `;
  });
}

function limparEquipes() {
  if (confirm("Deseja apagar todas as equipes?")) {
    localStorage.removeItem("equipes");
    listarEquipes();
  }
}

function limparCampos() {
  document.getElementById("codigo").value = "";
  document.getElementById("nomeEquipe").value = "";
  document.getElementById("alunosSelect").selectedIndex = -1;
}

/* INIT */
carregarAlunosSelect();
listarEquipes();