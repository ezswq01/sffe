import axios from "axios";
import Cookies from "js-cookie";
import { CircleAlert, CircleCheck } from "lucide-react";
import toast from "react-hot-toast";
import _ from "lodash";
import { subDays } from "date-fns";
import moment from "moment";

export const serverDomain = () => {
    return `${import.meta.env.VITE_BASE_URL}`;
};

export const apiDomain = () => {
    return `${import.meta.env.VITE_BASE_URL}/api`;
};

export const userToken = () => {
    return Cookies.get("user") ? JSON.parse(Cookies.get("user")).token : "";
};

export const fetchApi = async ({
    data = {},
    url = "",
    method = "GET",
    accept = "application/json",
    contentType = "application/json",
    cancelToken = null
}) => {
    try {
        const res = await axios({
            url: apiDomain() + url,
            cancelToken: cancelToken,
            method: method,
            data: data,
            headers: {
                "Accept": accept,
                "Content-Type": contentType,
                "Authorization": `Bearer ${userToken()}`
            }
        });
        if (method == "GET") return res;
        toast((t) => {
            return (
                <div className="flex items-start gap-3">
                    <CircleCheck
                        strokeWidth="2"
                        className="text-green-500 mt-[1px]"
                    />
                    <div className="mt-[2px] min-w-[250px] max-w-[500px] line-clamp-3">{res.data.messages}</div>
                </div>
            );
        });
        return res;
    } catch (error) {
        console.log(error);

        // if canceled
        if (axios.isCancel(error)) return;

        // custom validation
        if (error.response?.status == 400) {
            toast(
                (t) => {
                    return (
                        <div className="flex items-start gap-3">
                            <CircleAlert
                                strokeWidth="2"
                                className="text-red-500 w-4 min-w-4 aspect-square"
                            />
                            <div className="min-w-[250px] max-w-[500px]  line-clamp-3">
                                {error.response.data.messages.at(0) || "Server Error"}
                            </div>
                        </div>
                    );
                },
                {
                    duration: 10000,
                    position: "top-right",
                }
            );
            return;
        }

        // validation
        if (error.response?.status == 422 && error.response.data.messages) {
            for (let key in error.response.data.messages) {
                Object.values(error.response.data.messages[key]).map((m) => {
                    toast(
                        (t) => {
                            return (
                                <div className="flex items-start gap-3">
                                    <CircleAlert
                                        strokeWidth="2"
                                        className="text-red-500 w-4 min-w-4 aspect-square"
                                    />
                                    <div className="mt-[2px] min-w-[250px] max-w-[500px] line-clamp-3">{m[0]}</div>
                                </div>
                            );
                        },
                        {
                            duration: 10000,
                            position: "top-right"
                        }
                    );
                });
            }
            return;
        }

        // validation
        if (error.response?.status == 422 && error.response.data.error) {
            Object.values(error.response.data.error).map((m) => {
                toast(
                    <div className="flex items-start gap-12 capitalize">
                        <CircleAlert
                            size="18"
                            strokeWidth="2"
                            className="text-red-500 mt-[1px]"
                        />
                        <div className="min-w-250 max-w-250">{m[0]}</div>
                    </div>,
                    {
                        position: "top-right",
                    }
                );
            });
            return;
        }

        // server error
        toast(
            (t) => {
                return (
                    <div className="flex items-start gap-3">
                        <CircleAlert
                            strokeWidth="2"
                            className="text-red-500 w-4 min-w-4 aspect-square"
                        />
                        <div className="mt-[2px] min-w-[250px] max-w-[500px] line-clamp-3">
                            {error.response?.data.message || "Server Error"}
                        </div>
                    </div>
                );
            },
            {
                duration: 10000,
                position: "top-right"
            }
        );
    }
};

export const accKey = (data, key) => {
    return _.get(data, key);
}

export const nFormatter = (num, digits) => {
    const lookup = [
        {value: 1, symbol: ""},
        {value: 1e3, symbol: "k"},
        {value: 1e6, symbol: "M"},
        {value: 1e9, symbol: "G"},
        {value: 1e12, symbol: "T"},
        {value: 1e15, symbol: "P"},
        {value: 1e18, symbol: "E"}
    ];
    const regexp = /\.0+$|(?<=\.[0-9]*[1-9])0+$/;
    const item = lookup.findLast((item) => num >= item.value);
    return item ? (num / item.value).toFixed(digits).replace(regexp, "").concat(item.symbol) : "0";
};

export const priceType = [
    {
        value: "adhoc",
        label: "Adhoc"
    },
    {
        value: "reguler",
        label: "Reguler"
    }
];

export const roleOption = () => {
    return [
        {
            value: "admin", 
            label: "Admin"
        },
        {
            value: "sales", 
            label: "Sales"
        },
        {
            value: "business_development_and_commercial_director", 
            label: "Business Development and Commercial Director"
        },
        {
            value: "head_of_business_development", 
            label: "Head of Business Development"
        },
        {
            value: "business_development_manager", 
            label: "Business Development Manager"
        },
        {
            value: "business_development_executive", 
            label: "Business Development Executive"
        }
    ];
}

export function is(role) {
    return Cookies.get("user") && JSON.parse(Cookies.get("user")).user?.role === role;
}

export function defaultDate() {
    return {
        from: subDays(new Date(), 90),
        to: new Date()
    };
}

export function paramDateFormatter(
    from = subDays(new Date(), 90),
    to = new Date()
) {
    return {
        start_date: moment(from).format("DD-MM-YYYY"),
        end_date: moment(to).format("DD-MM-YYYY")
    }
}

export function paramsFilterFormatter(data) {
    return {
        ...data,
        ...paramDateFormatter(data.from, data.to)
    }
}

export function reportingOption() {
    return [
        {value: "all_leads", label: "Leads Detail"},
        {value: "monthly_summary", label: "Monthly Summary"},
        {value: "monthly_detail", label: "Monthly Detail"},
        {value: "users", label: "Individual Summary"},
        {value: "user_detail", label: "Individual Detail"},
    ];
}

export const pieChartListColors = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AF19FF",
    "#FF19FF",
    "#19FFC9",
    "#FF1919",
    "#19FFAF",
    "#1919FF",
    "#FFAF19",
    "#19FF19",
    "#FF19AF",
    "#FF1919",
    "#19FFAF",
    "#1919FF",
    "#FFAF19",
    "#19FF19",
    "#FF19AF",
    "#FF1919",
    "#19FFAF",
    "#1919FF",
    "#FFAF19",
    "#19FF19",
    "#FF19AF"
];

export const monthlyOptions = [
    {
        "name": "January",
        "value": "01"
    },
        {
        "name": "February",
        "value": "02"
    },
    {
        "name": "March",
        "value": "03"
    },
    {
        "name": "April",
        "value": "04"
    },
    {
        "name": "May",
        "value": "05"
    },
    {
        "name": "June",
        "value": "06"
    },
    {
        "name": "July",
        "value": "07"
    },
    {
        "name": "August",
        "value": "08"
    },
    {
        "name": "September",
        "value": "09"
    },
    {
        "name": "October",
        "value": "10"
    },
    {
        "name": "November",
        "value": "11"
    },
    {
        "name": "December",
        "value": "12"
    }
];