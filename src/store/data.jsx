import { create } from "zustand";



export const useDataStore = create((set, get) => ({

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
    setTriggerLead: (data) => set({ triggerLead: data }),
    leadShow: false,
    setLeadShow: (data) => set({ leadShow: data }),
    triggerShowLead: false,
    setTriggerShowLead: (data) => set({ triggerShowLead: data }),

    setting: false,
    setSetting: (data) => set({ setting: data }),
    
    leadStatus: false,
    setLeadStatus: (data) => set({ leadStatus: data }),
}))