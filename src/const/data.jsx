import { Coins, Home } from "lucide-react";

export const menu = [
    {
        title: "Dashboard",
        link: "/admin/dashboard",
        icon: <Home className="h-4 w-4" />,
        permission: ["admin"]
    },
    {
        title: "Leads",
        link: "/admin/lead",
        icon: <Coins className="h-4 w-4" />,
        permission: ["admin"]
    }
];

export const chartMonth = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const dashboardBar = [
    {
        name: "Jan",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Feb",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Mar",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Apr",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "May",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Jun",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Jul",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Aug",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Sep",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Oct",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Nov",
        total: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Dec",
        total: Math.floor(Math.random() * 5000) + 1000
    }
];

export const dummyLead = [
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
    }
];

export const dashboardLine = [
    {
        name: "Page A",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Page B",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Page C",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Page D",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Page E",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Page F",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    },
    {
        name: "Page G",
        uv: Math.floor(Math.random() * 5000) + 1000,
        pv: Math.floor(Math.random() * 5000) + 1000,
        amt: Math.floor(Math.random() * 5000) + 1000
    }
];
