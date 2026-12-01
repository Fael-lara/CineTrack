export function mediaNotas(lista) {
    if (lista.length === 0) {
        return 0;
    }

    const soma = lista.reduce((total, filme) => total + filme.nota, 0);
    const media = soma / lista.length;
    return Math.round(media * 10) / 10;
}

export function contagemPorStatus(lista) {
    return lista.reduce((contagem, filme) => {
        if (Object.hasOwn(contagem, filme.status)) {
            contagem[filme.status] += 1;
        }

        return contagem;
    }, { assistido: 0, assistindo: 0, quero: 0 });
}

export function ordenarPorNota(lista) {
    return [...lista].sort((primeiro, segundo) => segundo.nota - primeiro.nota);
}
