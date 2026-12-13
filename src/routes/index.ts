import { Router } from "express";

import { userRoutes } from "./users-routes";

const routes = Router()

// Rotas públicas
routes.use("/users", userRoutes)

export{routes}