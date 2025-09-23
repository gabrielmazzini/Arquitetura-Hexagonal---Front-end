import dip from "../fundamentos/dip";
import polimorfismo from "../fundamentos/Polimorfismo";
import TerminalUtil from "../util/TerminalUtil";

export default async function MenuFundamentos() {
   
    const [indice] = await TerminalUtil.menu([
        "1. - Polimorfismo",
        "2. - DIP",
        "Voltar"
    ])

    switch (indice) {
        case 0: await polimorfismo(); break
        case 1: await dip(); break
        default: return
    }

    await MenuFundamentos();
}