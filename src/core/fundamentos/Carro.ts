export default interface Carro {
    readonly velocidadeAtual: number;
    readonly velocidadeMaxima: number;
    acelerar(): void;
    frear(): void;
}