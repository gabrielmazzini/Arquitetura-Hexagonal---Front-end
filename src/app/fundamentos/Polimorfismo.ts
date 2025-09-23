import Carro from "@/core/fundamentos/Carro";
import TerminalUtil from "../util/TerminalUtil";
import Ferrari from "@/core/fundamentos/Ferrari";
import Fusca from "@/core/fundamentos/Fusca";

export default async function polimorfismo() {
    TerminalUtil.titulo("Polimorfismo");

    const [tipoCarro] = await TerminalUtil.selecao("Tipo do Carro", ["Ferrari", "Fusca"]);
    const carro: Carro = tipoCarro === 0 ? new Ferrari() : new Fusca();

    while (true) {
        TerminalUtil.limpar();
        TerminalUtil.exibirChaveValor("Velocidade Máxima: ", `${carro.velocidadeMaxima} Km/h`);
        TerminalUtil.exibirChaveValor("Velocidade Atual: ", `${carro.velocidadeAtual} Km/h`);

        const [opcoes] = await TerminalUtil.selecao("Qual opção?", ["Acelerar", "Frear"]);
        opcoes === 0 ? carro.acelerar() : carro.frear();
        
        const resposta = await TerminalUtil.continar("Deseja Continuar?");
        if (!resposta) return;
    }
}