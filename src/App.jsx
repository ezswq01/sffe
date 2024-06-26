import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";

// AUTH
import { Login } from "./pages/Login";
import { Auth } from "./layouts/Auth";

// TEMPLATE
import { LayoutWithNavbar } from "./layouts/Layout";
import { ErrorElement } from "./pages/ErrorElement";
import { Toaster } from "react-hot-toast";

// ADMIN
import { AdminLayout } from "./layouts/AdminLayout";
import { Dashboard } from "./pages/admin/Dashboard";
import { ChangePassword } from "./pages/admin/ChangePassword";
import { Lead } from "./pages/admin/Lead";
import { Modal } from "./components/ui/modal";
import { LeadShow } from "./pages/admin/LeadShow";
import { LeadReport } from "./pages/admin/LeadReport";
import { LeadCreate } from "./pages/admin/LeadCreate";
import { Setting } from "./pages/admin/Setting";
import { Calculator } from "./pages/admin/Calculator";

const router = createBrowserRouter([
    {
        errorElement: <ErrorElement />,
        children: [
            {
                path: "/",
                element: <Navigate to="/auth/login" replace={true} />
            },
            {
                element: <LayoutWithNavbar />,
                children: [
                    {
                        path: "admin",
                        element: <AdminLayout />,
                        children: [
                            {
                                path: "dashboard",
                                element: <Dashboard />
                            },
                            {
                                path: "change-password",
                                element: <ChangePassword />
                            },
                            {
                                path: "lead",
                                children: [
                                    {
                                        path: "",
                                        element: <Lead />
                                    },
                                    {
                                        path: ":id",
                                        element: <LeadShow />
                                    },
                                    {
                                        path: "create",
                                        element: <LeadCreate />
                                    }
                                ]
                            },
                            {
                                path: "lead-report",
                                children: [
                                    {
                                        path: "",
                                        element: <LeadReport />
                                    }
                                ]
                            },
                            {
                                path: "calculator",
                                children: [
                                    {
                                        path: "",
                                        element: <Calculator />
                                    }
                                ]
                            },
                            {
                                path: "setting",
                                children: [
                                    {
                                        path: "",
                                        element: <Setting />
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            {
                path: "/auth",
                element: <Auth />,
                children: [
                    {
                        path: "login",
                        element: <Login />
                    }
                ]
            }
        ]
    }
]);

function App() {
    return (
        <>
            <Toaster />
            <Modal />
            <RouterProvider router={router} />
        </>
    );
}

export default App;
