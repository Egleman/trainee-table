import { createRouter, createWebHistory } from "vue-router";
import { loadLayoutMiddleware } from "./loadLayoutMiddleware";
import { routes } from "./routes";

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(loadLayoutMiddleware);

export default router;