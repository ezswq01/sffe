import { defaultDate } from "@/helpers/h";
import { create } from "zustand";

export const useDataStore = create((set, get) => ({

    salesBudget: false,
    setSalesBudget: (data) => set({ salesBudget: data }),

    branch: false,
    setBranch : (data) => set({ branch: data }), 

    contentType: false,
    setContentType: (data) => set({ contentType: data }),

    user: false,
    setUser: (data) => set({ user: data }),

    segment: false,
    setSegment: (data) => set({ segment: data }),


    product: false,
    setProduct: (data) => set({ product: data }),


    lead: false,
    setLead: (data) => set({ lead: data }),

    triggerLead: false,
    setTriggerLead: (data) => set({ 
        triggerLead: data 
    }),

    setting: false,
    setSetting: (data) => set({ setting: data }),
    
    leadStatus: false,
    setLeadStatus: (data) => set({ leadStatus: data }),

    category: false,
    setCategory: (data) => set({ category: data }),

    triggerDashboard: 0,
    setTriggerDashboard: (data) => set({ 
        triggerDashboard: get().triggerDashboard + 1 
    }),

    reportingDataFilter: {
        ...defaultDate(),
        display_type: "all_leads"
    },
    setReportingDataFilter: (data) => set({ reportingDataFilter: data }),
    rt: 0,
    reportingTriggers: () => set({ rt: get().rt + 1 }),

    dashboardDateFilter: {
        ...defaultDate()
    },
    setDashboardDateFilter: (data) => set({ dashboardDateFilter: data }),
    dt: 0,
    dashboardTriggers: () => set({ dt: get().dt + 1 }),

    dashboardValueMonth: false,
    setDashboardValueMonth: (data) => set({ dashboardValueMonth: data }),

    dashboardLead: false,
    setDashboardLead: (data) => set({ dashboardLead: data }),

    dashboardProductQuantity: false,
    setDashboardProductQuantity: (data) => set({ dashboardProductQuantity: data }),
}))