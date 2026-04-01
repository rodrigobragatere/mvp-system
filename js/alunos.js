function getAlunos() {
  return JSON.parse(localStorage.getItem("alunos")) || [];
}

function salvarAlunos(lista) {
  localStorage.setItem("alunos", JSON.stringify(lista));
}

function salvarAluno() {
  const matricula = document.getElementById("matricula").value.trim();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const celular = document.getElementById("celular").value.trim();

  // Validação básica
  if (!matricula || !nome) {
    alert("Matrícula e Nome são obrigatórios!");
    return;
  }

  let alunos = getAlunos();

  // Verifica matrícula única
  const existe = alunos.find(a => a.matricula === matricula);
  if (existe) {
    alert("Matrícula já cadastrada!");
    return;
  }

  alunos.push({
    id: Date.now(),
    matricula,
    nome,
    email,
    celular
  });

  salvarAlunos(alunos);
  listarAlunos();
  limparCampos();
}

function listarAlunos() {
  const lista = document.getElementById("listaAlunos");
  lista.innerHTML = "";

  getAlunos().forEach(a => {
    lista.innerHTML += `
      <li>
        <strong>${a.nome}</strong><br>
        Matrícula: ${a.matricula} |
        Email: ${a.email || "-"} |
        Celular: ${a.celular || "-"}
      </li>
    `;
  });
}

function limparAlunos() {
  if (confirm("Deseja apagar todos os alunos?")) {
    localStorage.removeItem("alunos");
    listarAlunos();
  }
}

function limparCampos() {
  document.getElementById("matricula").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("email").value = "";
  document.getElementById("celular").value = "";
}

// Inicialização
listarAlunos();