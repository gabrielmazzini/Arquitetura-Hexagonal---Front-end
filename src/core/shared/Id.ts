import crypto from "node:crypto";

export default class Id {
    static gerarHash(): string {
        return crypto.randomUUID();
    }
}