import Carro from "./Carro";

export default function corrida(carro: Carro, logger: (str: string) => void) {

    Array.from({length: 10}).forEach(() => {
        carro.acelerar();
        logger(`/nVelocidade Atual: ${carro.velocidadeAtual} Km/h`);
    });

    Array.from({length: 10}).forEach(() => {
        carro.frear();
        logger(`/nVelocidade Atual: ${carro.velocidadeAtual} Km/h`);
    });
}