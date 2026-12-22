import { Router } from "express";

import { userRoutes } from "./users-routes";
import { sessionsRoutes } from "./sessions-routes";
import { refundsRoutes } from "./refunds-routes";

const routes = Router();

// Rotas públicas
routes.use("/users", userRoutes);
routes.use("/sessions", sessionsRoutes)

//rotas privadas
routes.use("/refunds", refundsRoutes)

export { routes };
