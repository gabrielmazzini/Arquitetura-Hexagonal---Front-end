
create extesion if not exists "uuid-ossp";

create table usuarios(
    id primary key,
    nome varchar(100) not null,
    email varchar(100) not null,
    senha varchar(100) not null
);