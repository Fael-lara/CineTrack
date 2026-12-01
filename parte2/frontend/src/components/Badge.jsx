const ROTULOS = {
    assistido: "Assistido",
    assistindo: "Assistindo",
    quero: "Quero assistir",
};

function Badge({ status }) {
    const statusTexto = String(status ?? "");
    const rotulo = Object.hasOwn(ROTULOS, statusTexto) ? ROTULOS[statusTexto] : statusTexto;

    return <span className={`badge ${statusTexto}`}>{rotulo}</span>;
}

export default Badge;
