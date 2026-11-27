
export default function StatusBadge(status) {
    const cores = {
        "ABERTA": "badge-aberta",
        "EM ANDAMENTO": "badge-andamento",
        "CONCLUÍDA": "badge-concluida"
    };

    const badge = document.createElement("span");

    badge.className = `status-badge ${cores[status] || ""}`;
    badge.textContent = status;

    return badge;
}
