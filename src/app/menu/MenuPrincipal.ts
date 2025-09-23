import TerminalUtil from "@/app/util/TerminalUtil";
import MenuFundamentos from "./MenuFundamentos";
import MenuUsuario from "./MenuUsuario";

export default async function MenuPrincipal() {
    TerminalUtil.titulo("Menu Principal");

   const [resposta] = await TerminalUtil.menu([
        "1. - Fundamentos",
        "2. - Usuário",
        "3. - Sair",
    ])

    switch (resposta) {
        case 0: await MenuFundamentos(); break;
        case 1: await MenuUsuario(); break;
        default: process.exit(0);
    }

    MenuPrincipal();
}