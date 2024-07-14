import { create } from "zustand";

export const useBreadcrumb = create((set, get) => ({
    dashboard: [
        {
            label: "Dashboard"
        }
    ],
    changePassword: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Change Password"
        }
    ],
    lead: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Lead"
        }
    ],
    leadShow: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Lead",
                link: "/admin/lead",
                seperator: true
            },
            {
                label: id
            }
        ];
    },
    leadCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Lead",
            link: "/admin/lead",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    leadReport: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Lead",
            link: "/admin/lead",
            seperator: true
        },
        {
            label: "Report"
        }
    ],
    setting: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Setting"
        }
    ],
    user: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "User"
        }
    ],
    userCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "User",
            link: "/admin/user",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    userEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "User",
                link: "/admin/user",
                seperator: true
            },
            {
                label: id,
                seperator: true
            },
            {
                label: "Edit"
            }
        ];
    },
    branch: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Branch"
        }
    ],
    branchCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Branch",
            link: "/admin/branch",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    branchEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Branch",
                link: "/admin/branch",
                seperator: true
            },
            {
                label: id,
                seperator: true
            },
            {
                label: "Edit"
            }
        ];
    },
    calculatorOne: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Calculator"
        }
    ],
    calculatorTwo: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Calculator Two"
        }
    ],
    calculatorThree: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Calculator Three"
        }
    ],
    calculatorFour: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Calculator Four"
        }
    ]
}));
