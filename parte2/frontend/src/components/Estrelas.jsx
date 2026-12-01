function Estrelas({ nota }) {
    let estrelas = "";

    for (let posicao = 1; posicao <= 5; posicao += 1) {
        estrelas += posicao <= nota ? "★" : "✩";
    }

    return <p>{estrelas}</p>;
}

export default Estrelas;
