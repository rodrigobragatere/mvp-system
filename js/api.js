function getProjetos() {
  return JSON.parse(localStorage.getItem("projetos")) || [];
}

function salvarProjetos(lista) {
  localStorage.setItem("projetos", JSON.stringify(lista));
}

function getAlunos() {
  return JSON.parse(localStorage.getItem("alunos")) || [];
}