import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";

// AUTH
import { Login } from "./pages/Login";
import { Auth } from "./layouts/Auth";

// TEMPLATE
import { LayoutWithNavbar } from "./layouts/Layout";
import { ErrorElement } from "./pages/ErrorElement";
import { Toaster } from "react-hot-toast";

// ADMIN
import { useModal } from "./store/modal";
import { AnimatePresence } from "framer-motion";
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
import { User } from "./pages/admin/User";
import { UserCreate } from "./pages/admin/UserCreate";
import { UserEdit } from "./pages/admin/UserEdit";
import { CalculatorOne } from "./pages/admin/CalculatorOne";
import { CalculatorFour } from "./pages/admin/CalculatorFour";
import { CalculatorThree } from "./pages/admin/CalculatorThree";
import { CalculatorTwo } from "./pages/admin/CalculatorTwo";
import { BranchCreate } from "./pages/admin/BranchCreate";
import { BranchEdit } from "./pages/admin/BranchEdit";
import { Branch } from "./pages/admin/Branch";
import { SalesBudget } from "./pages/admin/SalesBudget";
import { SalesBudgetEdit } from "./pages/admin/SalesBudgetEdit";
import { DisqualifiedReason } from "./pages/admin/DisqualifiedReason";
import { DisqualifiedReasonCreate } from "./pages/admin/DisqualifiedReasonCreate";
import { DisqualifiedReasonEdit } from "./pages/admin/DisqualifiedReasonEdit";
import { Region } from "./pages/admin/Region";
import { RegionCreate } from "./pages/admin/RegionCreate";
import { RegionEdit } from "./pages/admin/RegionEdit";
import { Product } from "./pages/admin/Product";
import { ProductCreate } from "./pages/admin/ProductCreate";
import { ProductEdit } from "./pages/admin/ProductEdit";
import { Segment } from "./pages/admin/Segment";
import { SegmentCreate } from "./pages/admin/SegmentCreate";
import { SegmentEdit } from "./pages/admin/SegmentEdit";
import { Category } from "./pages/admin/Category";
import { CategoryCreate } from "./pages/admin/CategoryCreate";
import { CategoryEdit } from "./pages/admin/CategoryEdit";
import { ActivityLogTypeCreate } from "./pages/admin/ActivityLogTypeCreate";
import { ActivityLogTypeEdit } from "./pages/admin/ActivityLogTypeEdit";
import { ActivityLogType } from "./pages/admin/ActivityLogType";
import { Company } from "./pages/admin/Company";
import { CompanyCreate } from "./pages/admin/CompanyCreate";
import { CompanyEdit } from "./pages/admin/CompanyEdit";
import { SubCompany } from "./pages/admin/SubCompany";
import { SubCompanyCreate } from "./pages/admin/SubCompanyCreate";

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
                                path: "calculator-1",
                                children: [
                                    {
                                        path: "",
                                        element: <CalculatorOne />
                                    }
                                ]
                            },
                            {
                                path: "calculator-2",
                                children: [
                                    {
                                        path: "",
                                        element: <CalculatorTwo />
                                    }
                                ]
                            },
                            {
                                path: "calculator-3",
                                children: [
                                    {
                                        path: "",
                                        element: <CalculatorThree />
                                    }
                                ]
                            },
                            {
                                path: "calculator-4",
                                children: [
                                    {
                                        path: "",
                                        element: <CalculatorFour />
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
                            },
                            {
                                path: "user",
                                children: [
                                    {
                                        path: "",
                                        element: <User />
                                    },
                                    {
                                        path: "create",
                                        element: <UserCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <UserEdit />
                                    },
                                ]
                            },
                            {
                                path: "product",
                                children: [
                                    {
                                        path: "",
                                        element: <Product />
                                    },
                                    {
                                        path: "create",
                                        element: <ProductCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <ProductEdit/>
                                    },
                                ]
                            },
                            {
                                path: "segment",
                                children: [
                                    {
                                        path: "",
                                        element: <Segment />
                                    },
                                    {
                                        path: "create",
                                        element: <SegmentCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <SegmentEdit/>
                                    },
                                ]
                            },
                            {
                                path: "company",
                                children: [
                                    {
                                        path: "",
                                        element: <Company />
                                    },
                                    {
                                        path: "create",
                                        element: <CompanyCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <CompanyEdit/>
                                    },
                                ]
                            },
                            {
                                path: "sub-company",
                                children: [
                                    {
                                        path: "",
                                        element: <SubCompany />
                                    },
                                    {
                                        path: "create",
                                        element: <SubCompanyCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <CompanyEdit/>
                                    },
                                ]
                            },
                            {
                                path: "category",
                                children: [
                                    {
                                        path: "",
                                        element: <Category />
                                    },
                                    {
                                        path: "create",
                                        element: <CategoryCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <CategoryEdit/>
                                    },
                                ]
                            },
                            {
                                path: "region",
                                children: [
                                    {
                                        path: "",
                                        element: <Region />
                                    },
                                    {
                                        path: "create",
                                        element: <RegionCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <RegionEdit />
                                    },
                                ]
                            },
                            {
                                path: "branch",
                                children: [
                                    {
                                        path: "",
                                        element: <Branch />
                                    },
                                    {
                                        path: "create",
                                        element: <BranchCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <BranchEdit />
                                    },
                                ]
                            },
                            {
                                path: "activity-log-type",
                                children: [
                                    {
                                        path: "",
                                        element: <ActivityLogType />
                                    },
                                    {
                                        path: "create",
                                        element: <ActivityLogTypeCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <ActivityLogTypeEdit />
                                    },
                                ]
                            },
                            {
                                path: "disqualified-reason",
                                children: [
                                    {
                                        path: "",
                                        element: <DisqualifiedReason />
                                    },
                                    {
                                        path: "create",
                                        element: <DisqualifiedReasonCreate />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <DisqualifiedReasonEdit />
                                    },
                                ]
                            },
                            {
                                path: "sales-budget",
                                children: [
                                    {
                                        path: "",
                                        element: <SalesBudget />
                                    },
                                    {
                                        path: ":id/edit",
                                        element: <SalesBudgetEdit />
                                    },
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
    const { content } = useModal();
    return (
        <>
            <Toaster />
            <AnimatePresence>
                {content?.state && <Modal />}
            </AnimatePresence>
            <RouterProvider router={router} />
        </>
    );
}

export default App;
