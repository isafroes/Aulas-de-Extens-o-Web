// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", function () {
  // Contador de Cliques
  let contador = 0;
  const spanContador = document.getElementById("contador");
  const btnIncrementar = document.getElementById("btnIncrementar");
  const btnDecrementar = document.getElementById("btnDecrementar");

  btnIncrementar.onclick = function () {
    contador++;
    spanContador.textContent = contador;
  };

  btnDecrementar.onclick = function () {
    if (contador > 0) {
      contador--;
      spanContador.textContent = contador;
    } else {
      alert("O contador já está em zero!");
    }
  };

  // Texto Dinâmico + Contador de Caracteres
  const campoTexto = document.getElementById("campoTexto");
  const contadorCaracteres = document.getElementById("contadorCaracteres");
  const mensagens = document.getElementById("mensagens");

  campoTexto.addEventListener("input", function () {
    contadorCaracteres.textContent = campoTexto.value.length;
  });

  campoTexto.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && campoTexto.value.trim() !== "") {
      const novaLinha = document.createElement("p");
      novaLinha.textContent = campoTexto.value;
      mensagens.appendChild(novaLinha);
      campoTexto.value = "";
      contadorCaracteres.textContent = "0";
    }
  });

  // Lista Dinâmica
  const novoItem = document.getElementById("novoItem");
  const btnAdicionarItem = document.getElementById("btnAdicionarItem");
  const listaItens = document.getElementById("listaItens");

  btnAdicionarItem.onclick = function () {
    const texto = novoItem.value.trim();
    if (texto !== "") {
      const li = document.createElement("li");
      li.textContent = texto;

      const btnRemover = document.createElement("button");
      btnRemover.textContent = "Remover";
      btnRemover.style.marginLeft = "10px";
      btnRemover.onclick = function () {
        listaItens.removeChild(li);
      };

      li.appendChild(btnRemover);
      listaItens.appendChild(li);
      novoItem.value = "";
    }
  };

  // Resetar Tudo
  const btnResetarTudo = document.getElementById("btnResetarTudo");

  btnResetarTudo.onclick = function () {
    // Zera contador
    contador = 0;
    spanContador.textContent = "0";

    // Limpa campo de texto e mensagens
    campoTexto.value = "";
    contadorCaracteres.textContent = "0";
    mensagens.innerHTML = "";

    // Limpa lista de itens
    novoItem.value = "";
    listaItens.innerHTML = "";
  };
});
