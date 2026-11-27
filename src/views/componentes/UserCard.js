
export default function UserCard(usuario) {
    const card = document.createElement("div");

    card.className = "user-card";

    const nome = document.createElement("h3");
    nome.textContent = usuario.nome;

    const tipo = document.createElement("p");
    tipo.textContent = usuario.tipo;

    const email = document.createElement("span");
    email.textContent = usuario.email;

    card.appendChild(nome);
    card.appendChild(tipo);
    card.appendChild(email);

    return card;
}
