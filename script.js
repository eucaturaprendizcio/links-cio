const API_URL = "https://script.google.com/macros/s/AKfycbx6Mq4VvKMNT-9xAuBG0-a4TXrfSBK0W0GEGmoe0qBXZ2_uf1ztKQQXuTed9pwqq3U5LQ/exec";

let dados = [];

fetch(API_URL)
  .then(r => r.json())
  .then(json => {
    dados = json;
    render(dados);
  });

function render(lista){
  const area = document.getElementById("cards");
  area.innerHTML = "";

  lista.forEach(item => {

    const card = document.createElement("div");
    card.className="card";

    card.innerHTML = `
      <img src="${item.Logo}">
      <h3>${item.Nome}</h3>
      ${item.Usuario ? `<span class="lock">🔒</span>` : ""}
    `;

    card.onclick=()=>window.open(item.Link,"_blank");

    if(item.Usuario){
      card.querySelector(".lock").onclick = e =>{
        e.stopPropagation();
        abrirModal(item.Usuario,item.Senha);
      };
    }

    area.appendChild(card);
  });
}

document.getElementById("search").addEventListener("input",e=>{
  const v = e.target.value.toLowerCase();
  render(dados.filter(d => d.Nome.toLowerCase().includes(v)));
});

function abrirModal(user,pass){
  document.getElementById("user").textContent = user;
  document.getElementById("pass").textContent = pass;
  document.getElementById("modal").style.display="flex";
}

function fecharModal(){
  const modal = document.getElementById("modal");
  modal.style.opacity = "0";
  setTimeout(() => {
    modal.style.display = "none";
    modal.style.opacity = "1";
  }, 200);
}

document.getElementById("modal").addEventListener("click", e=>{
  if(e.target.id === "modal") fecharModal();
});
