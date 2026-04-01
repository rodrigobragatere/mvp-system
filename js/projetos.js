function getProjetos() {
  return JSON.parse(localStorage.getItem("projetos")) || [];
}

function salvarProjetos(lista) {
  localStorage.setItem("projetos", JSON.stringify(lista));
}

/* CARREGAR EQUIPES */
function carregarEquipes() {
  const select = document.getElementById("equipeSelect");
  select.innerHTML = "<option value=''>Selecione uma equipe</option>";

  const equipes = JSON.parse(localStorage.getItem("equipes")) || [];

  equipes.forEach(e => {
    select.innerHTML += `<option value="${e.id}">${e.nome}</option>`;
  });
}

/* CARREGAR ALUNOS */
function carregarAlunos() {
  const select = document.getElementById("alunosSelect");
  select.innerHTML = "";

  const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

  alunos.forEach(a => {
    select.innerHTML += `<option value="${a.id}">
      ${a.nome} (${a.matricula})
    </option>`;
  });
}

/* FORMATAR STATUS (melhor UX) */
function formatarStatus(status) {
  switch (status) {
    case "nao_iniciado": return "Não iniciado";
    case "em_andamento": return "Em andamento";
    case "concluido": return "Concluído";
    default: return status;
  }
}

/* SALVAR PROJETO */
function salvarProjeto() {
  const titulo = document.getElementById("titulo").value.trim();
  const github = document.getElementById("github").value.trim();
  const equipeId = document.getElementById("equipeSelect").value;
  const status = document.getElementById("status").value;

  const alunosSelecionados = Array.from(
    document.getElementById("alunosSelect").selectedOptions
  ).map(opt => Number(opt.value));

  if (!titulo || !equipeId) {
    alert("Título e equipe são obrigatórios!");
    return;
  }

  if (alunosSelecionados.length > 4) {
    alert("Selecione no máximo 4 alunos!");
    return;
  }

  let projetos = getProjetos();

  projetos.push({
    id: Date.now(),
    titulo,
    equipeId,
    alunos: alunosSelecionados,
    github,
    status
  });

  salvarProjetos(projetos);
  listarProjetos();
  limparCampos();
}

/* LISTAR PROJETOS */
function listarProjetos() {
  const lista = document.getElementById("listaProjetos");
  lista.innerHTML = "";

  const projetos = getProjetos();
  const alunos = JSON.parse(localStorage.getItem("alunos")) || [];
  const equipes = JSON.parse(localStorage.getItem("equipes")) || [];

  projetos.forEach(p => {
    const equipe = equipes.find(e => e.id == p.equipeId);

    const nomesAlunos = p.alunos.map(id => {
      const aluno = alunos.find(a => a.id === id);
      return aluno ? aluno.nome : "N/A";
    });

    lista.innerHTML += `
      <li>
        <strong>${p.titulo}</strong><br>
        Equipe: ${equipe ? equipe.nome : "N/A"}<br>
        Alunos: ${nomesAlunos.join(", ")}<br>
        Status: <span class="status ${p.status}">
          ${formatarStatus(p.status)}
        </span><br>
        GitHub: <a href="${p.github}" target="_blank">Acessar</a>
      </li>
    `;
  });
}

/* LIMPAR */
function limparProjetos() {
  if (confirm("Deseja apagar todos os projetos?")) {
    localStorage.removeItem("projetos");
    listarProjetos();
  }
}

function limparCampos() {
  document.getElementById("titulo").value = "";
  document.getElementById("github").value = "";
  document.getElementById("equipeSelect").selectedIndex = 0;
  document.getElementById("alunosSelect").selectedIndex = -1;
  document.getElementById("status").selectedIndex = 0; /* 👈 reset do status */
}

/* INIT */
carregarEquipes();
carregarAlunos();
listarProjetos();