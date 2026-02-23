class NaveEspacial {
    #estaVoando;

    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }
    voar() {
        this.#estaVoando = true;
        return `${this.nome} está voando pelo espaço`;
    }
    pousar() {
        this.#estaVoando = false;
    }

    receberInfo() {
        return this.#estaVoando ? 'Sim' : 'Não';
    }
}

const minhaNave = new NaveEspacial('Millenium Vulcon');

console.log(minhaNave);
console.log(minhaNave.voar);
console.log(
    `Está voando? ${minhaNave.receberInfo() === 'Sim' ? 'Decolagem autorizada' : 'Em Solo'}`,
);
