function getEntregas() {
  return JSON.parse(localStorage.getItem("entregas")) || [];
}

function salvarEntregas(lista) {
  localStorage.setItem("entregas", JSON.stringify(lista));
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

/* CARREGAR ALUNOS DA EQUIPE */
function carregarAlunosEquipe() {
  const equipeId = document.getElementById("equipeSelect").value;
  const tbody = document.querySelector("#tabelaAlunos tbody");

  tbody.innerHTML = "";

  const equipes = JSON.parse(localStorage.getItem("equipes")) || [];
  const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

  const equipe = equipes.find(e => e.id == equipeId);

  if (!equipe) return;

  equipe.alunos.forEach(id => {
    const aluno = alunos.find(a => a.id === id);

    if (aluno) {
      tbody.innerHTML += `
        <tr>
          <td>${aluno.nome}</td>
          <td>
            <input type="number" min="0" max="10" data-id="${aluno.id}" />
          </td>
        </tr>
      `;
    }
  });
}

/* SALVAR */
function salvarEntrega() {
  const equipeId = document.getElementById("equipeSelect").value;
  const descricao = document.getElementById("descricao").value;
  const data = document.getElementById("data").value;
  const comentario = document.getElementById("comentario").value;

  if (!equipeId || !descricao) {
    alert("Preencha equipe e descrição!");
    return;
  }

  const notas = [];

  document.querySelectorAll("#tabelaAlunos input").forEach(input => {
    notas.push({
      alunoId: Number(input.dataset.id),
      nota: Number(input.value)
    });
  });

  let entregas = getEntregas();

  entregas.push({
    id: Date.now(),
    equipeId,
    descricao,
    data,
    notas,
    comentario
  });

  salvarEntregas(entregas);
  listarEntregas();
}

/* LISTAR */
function listarEntregas() {
  const lista = document.getElementById("listaEntregas");
  lista.innerHTML = "";

  const entregas = getEntregas();
  const equipes = JSON.parse(localStorage.getItem("equipes")) || [];
  const alunos = JSON.parse(localStorage.getItem("alunos")) || [];

  entregas.forEach(e => {
    const equipe = equipes.find(eq => eq.id == e.equipeId);

    const notasTexto = e.notas.map(n => {
      const aluno = alunos.find(a => a.id === n.alunoId);
      return `${aluno?.nome}: ${n.nota}`;
    }).join(", ");

    lista.innerHTML += `
      <li>
        <strong>${equipe?.nome}</strong><br>
        ${e.descricao}<br>
        Data: ${e.data}<br>
        Notas: ${notasTexto}<br>
        Comentário: ${e.comentario}
      </li>
    `;
  });
}

/* LIMPAR */
function limparEntregas() {
  if (confirm("Deseja apagar todas as entregas?")) {
    localStorage.removeItem("entregas");
    listarEntregas();
  }
}

/* INIT */
carregarEquipes();
listarEntregas();