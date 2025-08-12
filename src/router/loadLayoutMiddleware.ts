import type { RouteLocationNormalized } from 'vue-router'


const layoutModules = {
  AppLayout: () => import('@/layouts/AppLayout.vue'),

}

export async function loadLayoutMiddleware(route: RouteLocationNormalized) {
  try {
    const layoutName = route.meta.layout || "AppLayout";

    if (layoutName as string in layoutModules) {
      const layoutModule = await layoutModules[layoutName as keyof typeof layoutModules]();
      route.meta.layoutComponent = layoutModule.default;
    } else {
      throw new Error(`Layout "${layoutName}" not found`);
    }
  } catch (e) {
    console.error("Error occurred in processing of layouts: ", e);
    console.log("Mounted AppLayout as fallback");
 
    const layoutModule = await layoutModules.AppLayout();
    route.meta.layoutComponent = layoutModule.default;
  }
}