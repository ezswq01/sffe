import { create } from "zustand";

export const useBreadcrumb = create((set, get) => ({
    activityLogType: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Activity Log Type"
        }
    ],
    activityLogTypeCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Activity Log Type",
            link: "/admin/activity-log-type",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    activityLogTypeEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Activity Log Type",
                link: "/admin/activity-log-type",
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
    category: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Category"
        }
    ],
    categoryCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Category",
            link: "/admin/category",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    categoryEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Category",
                link: "/admin/category",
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
    company: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Company"
        }
    ],
    companyCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Company",
            link: "/admin/company",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    companyEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Company",
                link: "/admin/company",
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
    segment: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Segment"
        }
    ],
    segmentCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Segment",
            link: "/admin/segment",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    segmentEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Segment",
                link: "/admin/segment",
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
    product: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Product"
        }
    ],
    productCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Product",
            link: "/admin/product",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    productEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Product",
                link: "/admin/product",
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
    region: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Region"
        }
    ],
    regionCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Region",
            link: "/admin/region",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    regionEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Region",
                link: "/admin/region",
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
    salesBudget: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Sales Budget"
        }
    ],
    salesBudgetEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Sales Budget",
                link: "/admin/sales-budget",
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
    disqualifiedReason: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Disqualified Reason"
        }
    ],
    disqualifiedReasonCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Disqualified Reason",
            link: "/admin/disqualified-reason",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    disqualifiedReasonEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Disqualified Reason",
                link: "/admin/disqualified-reason",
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
    subCompany: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Sub Company"
        }
    ],
    subCompanyCreate: [
        {
            label: "Dashboard",
            link: "/admin/dashboard",
            seperator: true
        },
        {
            label: "Sub Company",
            link: "/admin/sub-company",
            seperator: true
        },
        {
            label: "Create"
        }
    ],
    subCompanyEdit: (id) => {
        return [
            {
                label: "Dashboard",
                link: "/admin/dashboard",
                seperator: true
            },
            {
                label: "Sub Company",
                link: "/admin/sub-company",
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
