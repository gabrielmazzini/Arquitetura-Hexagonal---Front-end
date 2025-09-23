import Usuario from "@/core/usuario/model/Usuario";
import TerminalUtil from "../util/TerminalUtil";
import RegistrarUsuario from "@/core/usuario/service/RegistrarUsuario";
import SenhaCrypto from "@/adapter/auth/SenhaCrypto";
import RepositorioUsuarioPg from "@/adapter/db/RepositorioUsuarioPg";

export default async function registrarUsuario() {
    const {campoRequerido, titulo, sucesso, erro, enter} = TerminalUtil;
    titulo("Registrar Usuário");

    const name = await campoRequerido("Nome: ");
    const email = await campoRequerido("E-mail: ");
    const senha = await campoRequerido("Senha: ");

    try {
        const criptografarSenha = new SenhaCrypto();
        const repositorioUsuarioEmMemoria = new RepositorioUsuarioPg();
        const casoDeUso = new RegistrarUsuario(criptografarSenha, repositorioUsuarioEmMemoria);
        const usuario: Usuario = {name, email, senha};

        await casoDeUso.executar(usuario);
        await sucesso("Usuário registrado com sucesso!");
    } catch (error: any) {
        erro(error.message);
    } finally {
        await enter();
    }
}