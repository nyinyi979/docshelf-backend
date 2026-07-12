import ReactDOM from "react-dom/client";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
  useRouterState,
} from "@tanstack/react-router";
import "./index.css";
import LayoutComponent from "./components/Layout";
import AuthLayoutComponent from "./components/AuthLayout";
import LoginPage from "./components/login/LoginPage";
import RegisterPage from "./components/register/RegisterPage";
import DashboardOverviewPage from "./components/dashboard/HomePage";
import DocumentPage from "./components/documents/DocumentsPage";
import SettingsPage from "./components/settings/SettingPage";
import TagsPage from "./components/tags/TagsPage";
import NotFoundComponent from "./components/NotFoundComponent";
import CategoriesPage from "./components/categories/CategoriesPage";
import ActivityPage from "./components/activity/ActivityPage";
import SearchPage from "./components/search/SearchPage";
import UsersPage from "./components/users/UsersPage";

export const authItems = [
  {
    title: "Login",
    to: "/login",
    subtitle: "Sign in to docshelf your account",
  },
  {
    title: "Register",
    to: "/register",
    subtitle: "Sign up to docshelf your account",
  },
];

export function RootComponent() {
  return (
    <div>
      <h1>Home</h1>
      <Outlet />
    </div>
  );
}
export const rootRoute = createRootRoute({
  component: () => <Outlet />,

  notFoundComponent: NotFoundComponent,
});
export const indexRoute = createRoute({
  path: "/",
  getParentRoute: () => rootRoute,
  beforeLoad: () => {
    throw redirect({
      to: "/",
    });
  },
});

export function Layout() {
  return (
    <>
      <LayoutComponent>
        <Outlet />
      </LayoutComponent>
    </>
  );
}

export function AuthLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const auth = authItems.find((item) => item.to === pathname);
  return (
    <>
      <AuthLayoutComponent
        title={auth?.title || ""}
        subtitle={auth?.subtitle || ""}
      >
        <Outlet />
      </AuthLayoutComponent>
    </>
  );
}

export const layoutRoute = createRoute({
  id: "user",
  getParentRoute: () => rootRoute,
  component: Layout,
});
export const authLayoutRoute = createRoute({
  id: "auth",
  getParentRoute: () => rootRoute,
  component: AuthLayout,
});
export const loginRoute = createRoute({
  path: "/login",
  getParentRoute: () => authLayoutRoute,
  component: LoginPage,
});
export const registerRoute = createRoute({
  path: "/register",
  getParentRoute: () => authLayoutRoute,
  component: RegisterPage,
});
export const dashboardRoute = createRoute({
  path: "/",
  getParentRoute: () => layoutRoute,
  component: DashboardOverviewPage,
});
export const documentsRoute = createRoute({
  path: "/documents",
  getParentRoute: () => layoutRoute,
  component: DocumentPage,
});
export const settingsRoute = createRoute({
  path: "/settings",
  getParentRoute: () => layoutRoute,
  component: SettingsPage,
});
export const tagsRoute = createRoute({
  path: "/tags",
  getParentRoute: () => layoutRoute,
  component: TagsPage,
});
export const categoriesRoute = createRoute({
  path: "/categories",
  getParentRoute: () => layoutRoute,
  component: CategoriesPage,
});
export const acitiviyRoute = createRoute({
  path: "/activity",
  getParentRoute: () => layoutRoute,
  component: ActivityPage,
});
export const searchRoute = createRoute({
  path: "/search",
  getParentRoute: () => layoutRoute,
  component: SearchPage,
});
export const usersRoute = createRoute({
  path: "/users",
  getParentRoute: () => layoutRoute,
  component: UsersPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  authLayoutRoute.addChildren([loginRoute, registerRoute]),
  layoutRoute.addChildren([
    dashboardRoute,
    documentsRoute,
    settingsRoute,
    tagsRoute,
    categoriesRoute,
    acitiviyRoute,
    searchRoute,
    usersRoute,
  ]),
]);

// Set up a Router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultStaleTime: 5000,
  scrollRestoration: true,
});

// Register things for typesafety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root")!;

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);

  root.render(<RouterProvider router={router} />);
}
