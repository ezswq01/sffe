import { Button } from "@/components/ui/button";
import { is } from "@/helpers/h";
import { useAuth } from "@/store/login";
import { Building, Calculator, Coins, File, Home, LogOut, Server, User, Wrench } from "lucide-react";

export const menu = [
    {
        title: "Dashboard",
        link: "/admin/dashboard",
        icon: <Home className="h-4 w-4" />,
        isShow: true
    },
    {
        title: "Leads",
        link: "/admin/lead",
        icon: <Coins className="h-4 w-4" />,
        isShow: true
    },
    {
        title: "Staging Leads",
        link: "/admin/lead-report",
        icon: <File className="h-4 w-4" />,
        isShow: true
    },
    {
        title: "Calculator",
        icon: <Calculator className="h-4 w-4" />,
        isShow: true,
        children: [
            {
                title: "CDM",
                link: "/admin/calculator-1",
                isShow: true
            },
            {
                title: "CIT",
                link: "/admin/calculator-2",
                isShow: true
            },
            {
                title: "CPC-CIT",
                link: "/admin/calculator-3",
                isShow: true
            }
        ],
    },
    {
        title: "Masterdata",
        icon: <Server className="h-4 w-4" />,
        isShow: true,
        children: [
            {
                title: "Branch",
                link: "/admin/branch",
                isShow: is("admin")
            },
            {
                title: "Activity Log Type",
                link: "/admin/activity-log-type",
                isShow: is("admin")
            },
            {
                title: "Disqualified Reason",
                link: "/admin/disqualified-reason",
                isShow: is("admin")
            },
            {
                title: "Region",
                link: "/admin/region",
                isShow: is("admin")
            },
            {
                title: "Product",
                link: "/admin/product",
                isShow: is("admin")
            },
            {
                title: "Segment",
                link: "/admin/segment",
                isShow: is("admin")
            },
            {
                title: "All User",
                link: "/admin/user",
                isShow: is("admin")
            },
            {
                title: "Sales Budget",
                link: "/admin/sales-budget",
                isShow: is("admin")
            },
            {
                title: "Category",
                link: "/admin/category",
                isShow: is("admin")
            },
            {
                title: "Company",
                link: "/admin/company",
                isShow: true
            },
            {
                title: "Sub Company",
                link: "/admin/sub-company",
                isShow: true
            },
        ],
    },
    {
        title: "Setting",
        icon: <Wrench className="h-4 w-4" />,
        isShow: true,
        children: [
            {
                title: "Setting",
                link: "/admin/setting",
                isShow: is("admin")
            },
            {
                title: "Change Password",
                link: "/admin/change-password",
                isShow: true
            }
        ],
    },
    {
        title: "Logout",
        icon: <LogOut className="h-4 w-4" />,
        element: () => {
            return (
                <Button
                    variant="destructive"
                    onClick={() => {
                        if (!confirm(
                            "Are you sure you want to logout?"
                        )) return;
                        useAuth().logout();
                    }}
                >
                    Logout
                </Button>
            )
        },
        isShow: true,
    }
];

export const dummySetting = {
    app_name: "SALES FORCE",
    app_image: "https://logoipsum.com/artwork/321",
}

export const winProbability = [
    {
        id: 1,
        name: "20%",
        value: 20
    },
    {
        id: 2,
        name: "40%",
        value: 40
    },
    {
        id: 3,
        name: "60%",
        value: 60
    },
    {
        id: 4,
        name: "80%",
        value: 80
    },
    {
        id: 5,
        name: "100%",
        value: 100
    }
];

export const chartMonth = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const dashboardBar = [
    {
        name: "STC",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "COS",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "ATM",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "CDM",
        total: Math.floor(Math.random() * 5000) + 1000
    }
];

export const dummyShowLead = {
    id: "1",
    name: "Bank ATM Center Security System",
    status_id: "1"
};

export const dummyLeadStatusWithLeads = [
    {
        id: "1",
        name: "New",
        leads: [
            {
                id: "1",
                name: "Bank ATM Center Security System",
                status_id: "1"
            },
            {
                id: "2",
                name: "Design and Build a New Website",
                status_id: "1"
            },
            {
                id: "3",
                name: "Football Club Sponsorship",
                status_id: "1"
            }
        ]
    },
    {
        id: "2",
        name: "Prospect",
        leads: [
            {
                id: "4",
                name: "Loan Application System",
                status_id: "2"
            },
            {
                id: "5",
                name: "Florist Website Design",
                status_id: "2"
            },
            {
                id: "6",
                name: "CRM System for a Small Business",
                status_id: "2"
            }
        ]
    },
    {
        id: "3",
        name: "Hot-Prospect",
        leads: []
    },
    {
        id: "4",
        name: "Disqualified",
        leads: []
    },
    {
        id: "5",
        name: "Account",
        leads: []
    }
];

export const dashboardLine = [
    {
        name: "Week 1",
        value: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Week 2",
        value: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Week 3",
        value: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Week 4",
        value: Math.floor(Math.random() * 5000) + 1000
    }
];

export const dummyUser = [
    {
        id: 1,
        name: "Giofadhil"
    },
    {
        id: 2,
        name: "Dafa"
    },
    {
        id: 3,
        name: "Mr. Elan"
    }
];

export const dummyContentType = [
    {
        id: 1,
        name: "Blog"
    },
    {
        id: 2,
        name: "News"
    },
    {
        id: 3,
        name: "Event"
    }
];

export const dummySegments = [
    {
        id: 1,
        name: "Corporate"
    },
    {
        id: 2,
        name: "Automotive"
    },
    {
        id: 3,
        name: "Telecommunication"
    }
]

export const dummyProducts = [
    {
        id: 1,
        name: "STC"
    },
    {
        id: 2,
        name: "QOS"
    },
    {
        id: 3,
        name: "ATM"
    },
    {
        id: 4,
        name: "CDM"
    }
];

export const dummyLead = [
    {
        id: 1,
        product_id: 1,
        adhoc: 10000000,
        reguler: 50000000,
        qty: 100,
        client: "PT. Bank Rakyat Indonesia",
        sales_budget: 45000000,
        deployment_date: "2022-12-31",
        win_probability: 100,
        loss_probability: 0,
        est_margin: 0,
        segment: "Corporate",
        remarks: "Lorem ipsum dolor sit amet"
    },
    {
        id: 2,
        product_id: 3,
        adhoc: 7500000,
        reguler: 30000000,
        qty: 80,
        client: "PT. Toyota Motor Manufacturing Indonesia",
        sales_budget: 28000000,
        deployment_date: "2023-05-15",
        win_probability: 80,
        loss_probability: 20,
        est_margin: 15000000,
        segment: "Automotive",
        remarks: "Sed vehicula dolor nec lacus fermentum, non aliquam sapien gravida"
    },
    {
        id: 3,
        product_id: 2,
        adhoc: 5000000,
        reguler: 45000000,
        qty: 120,
        client: "PT. Telkom Indonesia",
        sales_budget: 50000000,
        deployment_date: "2023-07-20",
        win_probability: 90,
        loss_probability: 10,
        est_margin: 25000000,
        segment: "Telecommunication",
        remarks: "Nullam convallis risus vel mi molestie fringilla"
    },
    {
        id: 4,
        product_id: 4,
        adhoc: 20000000,
        reguler: 60000000,
        qty: 150,
        client: "PT. Garuda Indonesia",
        sales_budget: 55000000,
        deployment_date: "2023-09-10",
        win_probability: 70,
        loss_probability: 30,
        est_margin: 30000000,
        segment: "Aviation",
        remarks: "Praesent pharetra libero eu nulla fermentum faucibus"
    },
    {
        id: 5,
        product_id: 1,
        adhoc: 12000000,
        reguler: 48000000,
        qty: 90,
        client: "PT. Unilever Indonesia",
        sales_budget: 45000000,
        deployment_date: "2023-10-25",
        win_probability: 95,
        loss_probability: 5,
        est_margin: 20000000,
        segment: "Consumer Goods",
        remarks: "Vestibulum euismod justo et metus sagittis, sit amet vehicula ex convallis"
    },
    {
        id: 6,
        product_id: 3,
        adhoc: 10000000,
        reguler: 40000000,
        qty: 100,
        client: "PT. Indofood Sukses Makmur",
        sales_budget: 38000000,
        deployment_date: "2024-01-05",
        win_probability: 85,
        loss_probability: 15,
        est_margin: 18000000,
        segment: "Food & Beverage",
        remarks: "Cras eget nisl at urna tristique venenatis"
    },
    {
        id: 7,
        product_id: 2,
        adhoc: 8000000,
        reguler: 35000000,
        qty: 70,
        client: "PT. Samsung Electronics Indonesia",
        sales_budget: 32000000,
        deployment_date: "2024-03-18",
        win_probability: 75,
        loss_probability: 25,
        est_margin: 13000000,
        segment: "Electronics",
        remarks: "Morbi id est vel mi varius pellentesque"
    },
    {
        id: 8,
        product_id: 4,
        adhoc: 15000000,
        reguler: 55000000,
        qty: 130,
        client: "PT. Astra International",
        sales_budget: 60000000,
        deployment_date: "2024-05-02",
        win_probability: 60,
        loss_probability: 40,
        est_margin: 25000000,
        segment: "Automotive",
        remarks: "Duis eu mi non lorem efficitur eleifend"
    },
    {
        id: 9,
        product_id: 1,
        adhoc: 9000000,
        reguler: 42000000,
        qty: 110,
        client: "PT. Matahari Department Store",
        sales_budget: 40000000,
        deployment_date: "2024-06-20",
        win_probability: 92,
        loss_probability: 8,
        est_margin: 22000000,
        segment: "Retail",
        remarks: "Fusce eget dolor sed orci dictum vehicula"
    },
    {
        id: 10,
        product_id: 2,
        adhoc: 6000000,
        reguler: 50000000,
        qty: 95,
        client: "PT. Honda Prospect Motor",
        sales_budget: 48000000,
        deployment_date: "2024-08-11",
        win_probability: 88,
        loss_probability: 12,
        est_margin: 19000000,
        segment: "Automotive",
        remarks: "Integer bibendum enim vel leo placerat fringilla"
    },
    {
        id: 11,
        product_id: 3,
        adhoc: 11000000,
        reguler: 38000000,
        qty: 85,
        client: "PT. XL Axiata Tbk",
        sales_budget: 36000000,
        deployment_date: "2024-10-30",
        win_probability: 82,
        loss_probability: 18,
        est_margin: 17000000,
        segment: "Telecommunication",
        remarks: "Aliquam erat volutpat. Curabitur ullamcorper interdum nibh in pulvinar"
    }
];
