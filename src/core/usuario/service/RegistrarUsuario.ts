import CasoDeUso from "@/core/shared/CasoDeUso";
import Usuario from "../model/Usuario";
import Id from "@/core/shared/Id";
import Erros from "@/core/shared/Erros"
import ProvedorCriptografia from "./ProvedorCriptografia";
import RepositorioUsuario from "./RepositorioUsuario";

export default class RegistrarUsuario implements CasoDeUso<Usuario, void> {
    constructor(
        private readonly criptografarSenha: ProvedorCriptografia,
        private readonly repositorioUsuario: RepositorioUsuario
    ) {}

    async executar(entrada: Usuario): Promise<void> {


        const senhaCripto = this.criptografarSenha.criptografar(entrada.senha);
        const usuarioExiste = await this.repositorioUsuario.obterPorEmail(entrada.email);

        if (usuarioExiste) throw new Error(Erros.USUARIO_JA_EXISTE);

        const usuario: Usuario = {
            id: Id.gerarHash(),
            name: entrada.name,
            email: entrada.email,
            senha: senhaCripto
        }

        console.log(JSON.stringify(usuario));

        await this.repositorioUsuario.inserir(usuario);
    }
}