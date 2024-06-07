import {Coins, File, Home} from "lucide-react";

export const menu = [
    {
        title: "Dashboard",
        link: "/admin/dashboard",
        icon: <Home className="h-4 w-4" />,
        permission: ["admin"]
    },
    {
        title: "Lead's List",
        link: "/admin/lead",
        icon: <Coins className="h-4 w-4" />,
        permission: ["admin"]
    },
    {
        title: "Lead's Report",
        link: "/admin/lead-report",
        icon: <File className="h-4 w-4" />,
        permission: ["admin"]
    }
];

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
]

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
