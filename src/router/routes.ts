import LoginPage from "@/pages/LoginPage.vue";
import IncomesPage from "@/pages/IncomesPage.vue";
import OrdersPage from "@/pages/OrdersPage.vue";
import SalesPage from "@/pages/SalesPage.vue";
import StocksPage from "@/pages/StocksPage.vue";

export const routes = [
    {
        path: "/",
        name: "Incomes",
        component: IncomesPage,
        meta: {
            layout: "AppLayout",

        },
    },
    {
        path: "/orders",
        name: "Orders",
        component: OrdersPage,
        meta: {
          layout: "AppLayout",
        },
    },
    {
        path: "/sales",
        name: "Sales",
        component: SalesPage,
        meta: {
          layout: "AppLayout",
        },
    },
    {
        path: "/stocks",
        name: "Stocks",
        component: StocksPage,
        meta: {
          layout: "AppLayout",
        },
    },
    {
        path: "/login",
        name: "Login",
        component: LoginPage,
        meta: {
          layout: "AppLayout",
        },
    },
  ];