import {
  Link,
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  redirect,
  useRouterState,
} from "@tanstack/react-router";
import AdminLayout from "@/components/layout/AdminLayout";
import AuthLayoutComponent from "@/features/auth/components/AuthLayout";
import NotFoundComponent from "./NotFoundPage";
import { getToken } from "@/lib/auth";

const LoginPage = lazyRouteComponent(
  () => import("@/features/auth/components/LoginPage"),
);
const RegisterPage = lazyRouteComponent(
  () => import("@/features/auth/components/RegisterPage"),
);
const DashboardOverviewPage = lazyRouteComponent(
  () => import("@/features/dashboard/components/DashboardPage"),
);
const DocumentPage = lazyRouteComponent(
  () => import("@/features/documents/components/DocumentsPage"),
);
const DocumentDetailsPage = lazyRouteComponent(
  () => import("@/features/documents/components/DocumentDetailsPage"),
);
const SettingsPage = lazyRouteComponent(
  () => import("@/features/settings/components/SettingsPage"),
);
const TagsPage = lazyRouteComponent(
  () => import("@/features/tags/components/TagsPage"),
);
const CategoriesPage = lazyRouteComponent(
  () => import("@/features/categories/components/CategoriesPage"),
);
const ActivityPage = lazyRouteComponent(
  () => import("@/features/activity/components/ActivityPage"),
);
const SearchPage = lazyRouteComponent(
  () => import("@/features/search/components/SearchPage"),
);
const UsersPage = lazyRouteComponent(
  () => import("@/features/users/components/UsersPage"),
);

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
export function Layout() {
  return (
    <>
      <AdminLayout>
        <Outlet />
      </AdminLayout>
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
  beforeLoad: () => {
    if (!getToken()) throw redirect({ to: "/login" });
  },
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
export const documentDetailsRoute = createRoute({
  path: "/documents/$id",
  getParentRoute: () => layoutRoute,
  component: DocumentDetailsPage,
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
  authLayoutRoute.addChildren([loginRoute, registerRoute]),
  layoutRoute.addChildren([
    dashboardRoute,
    documentsRoute,
    documentDetailsRoute,
    settingsRoute,
    tagsRoute,
    categoriesRoute,
    acitiviyRoute,
    searchRoute,
    usersRoute,
  ]),
]);

// Set up a Router instance
export const router = createRouter({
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
