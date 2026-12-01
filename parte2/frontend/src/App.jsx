import Header from "./components/Header.jsx"
import Filtros from "./components/Filtros.jsx"
import ListaFilmes from "./components/ListaFilmes.jsx"
import { useEffect, useState } from "react";
import ModalFilme from "./components/ModalFilme.jsx";
import { atualizar, criar, listar, remover } from "./api.js";
import { STATUS } from "./data/status.js";

const CHAVE_FILTROS = "cinetrack:filtros";
const FILTROS_PADRAO = { busca: "", status: "todos" };

function carregarFiltros() {
  try {
    const { busca, status } = JSON.parse(localStorage.getItem(CHAVE_FILTROS)) ?? {};

    return {
      busca: typeof busca === "string" ? busca : FILTROS_PADRAO.busca,
      status: STATUS.some((opcao) => opcao.valor === status) ? status : FILTROS_PADRAO.status,
    };
  } catch {
    return FILTROS_PADRAO;
  }
}

function App() {
  const [editando, setEditando] = useState(null);
  const [status, setStatus] = useState(() => carregarFiltros().status);
  const [busca, setBusca] = useState(() => carregarFiltros().busca);
  const [filmes, setFilmes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const visiveis = filmes
  .filter(
    (filme) =>
      status === "todos" ||
      filme.status === status
  )
  .filter(
    (filme) =>
      filme.titulo.toLocaleLowerCase()
      .includes(busca.toLocaleLowerCase())
  );

async function salvar(filme) {
  if (filme.id) {
    const at = await atualizar(filme.id, filme);
    setFilmes(fs => fs.map(f => f.id === at.id ? at : f));
  } else {
    const novo = await criar(filme);
    setFilmes(fs => [...fs, novo]);
  }
  setEditando(null);
}

async function removerFilme(id) {
  await remover(id);
  setFilmes(fs => fs.filter(f => f.id !== id));
}

  useEffect(() => {
    listar()
    .then(setFilmes)
    .catch((erro) => setErro(erro.message))
    .finally(() => setCarregando(false));
  }, []);

  useEffect(() => {
    document.title = `CineTrack (${filmes.length})`;
  }, [filmes.length]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_FILTROS, JSON.stringify({ busca, status }));
    } catch {
      // O navegador pode bloquear o acesso ao armazenamento.
    }
  }, [busca, status]);

  let conteudo;
  if (carregando) {
    conteudo = <p>Carregando...</p>;
  } else if (erro) {
    conteudo = (
      <p className="erro">Erro: {erro}</p>
  );
  } else {
    conteudo = (
      <>
        <p className="contador-resultados" role="status">
          Exibindo {visiveis.length} de {filmes.length} filmes
        </p>
        <ListaFilmes
          filmes={visiveis}
          aoEditar={setEditando}
          aoRemover={removerFilme}
        />
      </>
    );
  }
  return (
    <>
      <Header
        busca={busca}
        aoBuscar={setBusca}
        aoAdicionar={() => setEditando({})}
      />
      <Filtros
        ativo={status}
        aoMudar={setStatus}
      />
      <main>{conteudo}</main>
    
      {editando !== null && (
        <ModalFilme
          filme={editando}
          aoSalvar={salvar}
          aoFechar={() => setEditando(null)}
        />
      )}
    </>
  );
}

export default App;