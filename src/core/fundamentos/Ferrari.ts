import Carro from "./Carro";

export default class Ferrari implements Carro {
    constructor(
        private _velocidadeAtual: number = 0,
        readonly velocidadeMaxima: number = 320,
    ) {}

    acelerar(): void {
        this._velocidadeAtual = Math.min(this._velocidadeAtual + 20, this.velocidadeMaxima);
    }

    frear(): void {
        this._velocidadeAtual = Math.max(this._velocidadeAtual - 20, 0);
    }

    get velocidadeAtual(): number {
        return this._velocidadeAtual;
    }
}