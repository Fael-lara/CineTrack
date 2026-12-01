import { STATUS } from "../data/status.js";

function Filtros({ ativo, aoMudar}) {
    return (
        <nav aria-label="Filtros de status">
        {STATUS.map((s) => (
            <button key={s.valor}
            className={ ativo === s.valor ? "ativo": ""}
            onClick={() => aoMudar(s.valor)}>
                {s.rotulo}
            </button>
        ))}
        </nav>
    );
}

export default Filtros;