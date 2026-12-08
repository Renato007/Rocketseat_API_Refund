import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
    //Detalhes de consulta.
    log: ["query"]
})

//Este arquivo serve para consumir o banco de dados dentro da nossa aplicação.