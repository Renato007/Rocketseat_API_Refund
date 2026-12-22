declare namespace Express{
    //interface você consegue estender um tipo de dado no Type não.
     export interface Request{
        user?:{
            id: string
            role: string
        }
     }
}