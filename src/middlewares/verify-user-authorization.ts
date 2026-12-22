import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/AppError";

//["perfil x", "perfil y",...] diferentes perfis que podem acessar o recurso da API
function verifyUserAuthorization(role: string[]) {
  return (request: Request, response: Response, next: NextFunction) => {
    //Verificar se usuário está logado ou se ele está na lista de permissões
    if (!request.user || !role.includes(request.user.role)) {
      throw new AppError("Unauthorized", 401);
    }

    return next();
  };
}

export { verifyUserAuthorization };
