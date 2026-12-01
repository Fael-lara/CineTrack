import Badge from "./Badge.jsx";
import Estrelas from "./Estrelas.jsx";

function CardFilme({ filme, aoEditar, aoRemover}) {
    return (
        <article className="card" data-id={filme.id}>
            <img src={filme.poster} alt={`Banner ${filme.titulo}`}/>
            <h2>{filme.titulo}</h2>
            <p>{filme.ano} - {filme.genero}</p>
            <Estrelas nota={filme.nota} />
            <Badge status={filme.status} />
            <div className="acoes">
                <button className="button btn-editar" onClick={() => aoEditar(filme)}>Editar</button>
                <button className="button btn-remover" onClick={() => aoRemover(filme.id)}>Remover</button>
            </div>
        </article>
    );
}

export default CardFilme;