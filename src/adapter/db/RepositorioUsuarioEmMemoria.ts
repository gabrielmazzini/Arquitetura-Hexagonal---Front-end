import Usuario from "../../core/usuario/model/Usuario";

export default class RepositorioUsuarioEmMemoria {

    private static readonly itens: Usuario[] = [];

    async inserir(usuario: Usuario) {
        const usuarioExistente = await this.obterPorEmail(usuario.email);
        if (usuarioExistente) return 
        RepositorioUsuarioEmMemoria.itens.push(usuario);
    }

    async obterPorEmail(email: string): Promise<Usuario | null> {
        const usuario = RepositorioUsuarioEmMemoria.itens.find(u => u.email === email);
        return usuario ?? null;
    }
}