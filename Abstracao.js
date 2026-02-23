class Abstracao {
    // Atributos
    nome;
    estaVoando;

    //métodos
    constructor(nome, estaVoando) {
        this.nome = nome;
        this.estaVoando = false;
    }

    voar() {
        this.estaVoando = true;
        return `${this.nome} está voando pelo espaço`;
    }

    pousar() {
        this.estaVoando = false;
    }
}

// Criando uma instância da classe NaveEspacial - objeto
const minhaNave = new NaveEspacial("Millennium Falcon");

console.log(minhaNave);

console.log("----------");
console.log(minhaNave.voar());
console.log(`Está voando? ${minhaNave.estaVoando ? `sim` : `Não`}`);

console.log('----------');
console.log(minhaNave.pousar());
console.log(`Está voando? ${minhaNave.estaVoando ? `sim` : `Não`}`);
