import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type DoctorListing = {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  languages: string[];
  fee: number;
  avatar: string;
  availableSlots: { date: string, times: string[] }[];
};

export type Appointment = {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled" | "video_active";
  type: "video" | "in-person";
};

export interface MealSuggestion {
  meal: string;
  name: string;
  cal: string;
  protein: string;
  reason?: string;
}

export interface NutritionPlan {
  id: string;
  createdAt: string;
  status: "active" | "doctor_review_suggested";
  meals: MealSuggestion[];
  hydration: number;
  activityText: string;
}

export type Message = {
  id: string;
  role: "user" | "ai" | "doctor-validation";
  content: string;
  isImage?: boolean;
  structuredData?: any;
};

export interface ChatQuery {
  id: string;
  type: "medical" | "nutrition";
  userMessage: string;
  aiDraft: string;
  status: "Pending Review" | "Verified" | "Rejected" | "Further Review Needed";
  professionalNote?: string;
  timestamp: string;
  structuredData?: any;
}

export type Biomarker = {
  name: string;
  value: string;
  unit: string;
  range: string;
  status: "normal" | "low" | "high" | "critical";
};

export type Report = {
  id: string;
  date: string;
  title: string;
  doctor: string;
  approvalStatus: "Pending Doctor Verification" | "Verified by Doctor" | "Auto-verified" | "Not Approved" | "Further Review Needed";
  summary: string;
  biomarkers: Biomarker[];
  doctorNote?: string;
  auditTrail?: { date: string, action: string, actor: string }[];
};

interface GlobalState {
  // User Data
  user: { name: string; id: string } | null;
  setUser: (user: { name: string; id: string } | null) => void;

  // Authentication & Privacy
  isAuthenticated: boolean;
  authModalOpen: boolean;
  pendingAction: (() => void) | null;
  setAuthenticated: (status: boolean) => void;
  setAuthModalOpen: (open: boolean) => void;
  requireAuth: (action: () => void) => void;
  clearPendingAction: () => void;

  // Chat History & Asynchronous Queues
  chatMessages: Message[];
  nutritionMessages: Message[];
  chatQueries: ChatQuery[];
  isChatLoading: boolean;
  isNutritionLoading: boolean;
  addChatMessage: (msg: Message) => void;
  addNutritionMessage: (msg: Message) => void;
  addChatQuery: (query: ChatQuery) => void;
  verifyChatQuery: (id: string, status: "Verified" | "Rejected" | "Further Review Needed", note: string) => void;
  setChatLoading: (loading: boolean) => void;
  setNutritionLoading: (loading: boolean) => void;

  // Uploaded Reports
  reports: Report[];
  addReport: (report: Report) => void;
  updateReportStatus: (id: string, status: "Pending Doctor Verification" | "Verified by Doctor" | "Not Approved" | "Further Review Needed", note?: string) => void;

  // Health Metrics
  timeframe: "Today" | "Weekly" | "Monthly";
  setTimeframe: (tf: "Today" | "Weekly" | "Monthly") => void;

  // Doctor Validation Queue
  validationQueue: number;
  incrementValidationQueue: () => void;
  decrementValidationQueue: () => void;

  // Telemedicine Core
  doctors: DoctorListing[];
  appointments: Appointment[];
  bookAppointment: (appointment: Appointment) => void;
  updateAppointmentStatus: (id: string, status: "completed" | "cancelled" | "video_active") => void;
  setVideoState: (id: string, state: "upcoming" | "video_active" | "completed") => void;
  
  nutritionPlan: NutritionPlan | null;
  saveNutritionPlan: (plan: NutritionPlan) => void;
  
  language: "en" | "hi" | "kn";
  setLanguage: (lang: "en" | "hi" | "kn") => void;
}

export const useAppStore = create<GlobalState>()(
  persist(
    (set, get) => ({
  user: { name: "Nikhil Gowda", id: "pat_88192A" },
  setUser: (user) => set({ user }),

  isAuthenticated: true, // TEMPORARY UNLOCK FOR OWNER TESTING
  authModalOpen: false,
  pendingAction: null,
  setAuthenticated: (status) => set({ isAuthenticated: status }),
  setAuthModalOpen: (open) => set({ authModalOpen: open }),
  requireAuth: (action) => {
    if (get().isAuthenticated) {
      action();
    } else {
      set({ pendingAction: action, authModalOpen: true });
    }
  },
  clearPendingAction: () => set({ pendingAction: null }),

  chatMessages: [],
  nutritionMessages: [
    { id: "1", role: "ai", content: "Hi! I'm your AI Dietitian. You can ask me about food interactions, log your meals, or upload a photo of your food for instant macro analysis." }
  ],
  chatQueries: [],
  isChatLoading: false,
  isNutritionLoading: false,
  
  addChatMessage: (msg) => set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
  addNutritionMessage: (msg) => set((state) => ({ nutritionMessages: [...state.nutritionMessages, msg] })),
  
  addChatQuery: (query) => set((state) => ({ chatQueries: [...state.chatQueries, query] })),
  verifyChatQuery: (id, status, note) => set((state) => {
    const query = state.chatQueries.find(q => q.id === id);
    if (!query) return state;
    
    // Pipe the verified output cleanly into the chat stream
    if (status === "Verified") {
      const responseMsg: Message = {
        id: Date.now().toString(),
        role: "ai",
        content: query.aiDraft,
        structuredData: query.structuredData
      };
      
      const noteMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "doctor-validation",
        content: note || "Verified by Clinical Team"
      };

      if (query.type === "medical") {
        return {
          chatQueries: state.chatQueries.map(q => q.id === id ? { ...q, status, professionalNote: note } : q),
          chatMessages: [...state.chatMessages, responseMsg, noteMsg],
          validationQueue: Math.max(0, state.validationQueue - 1)
        };
      } else {
        return {
          chatQueries: state.chatQueries.map(q => q.id === id ? { ...q, status, professionalNote: note } : q),
          nutritionMessages: [...state.nutritionMessages, responseMsg, noteMsg],
          validationQueue: Math.max(0, state.validationQueue - 1)
        };
      }
    }
    
    return {
       chatQueries: state.chatQueries.map(q => q.id === id ? { ...q, status, professionalNote: note } : q)
    };
  }),

  setChatLoading: (loading) => set({ isChatLoading: loading }),
  setNutritionLoading: (loading) => set({ isNutritionLoading: loading }),

  reports: [
    { 
      id: "rpt_baseline_01", 
      date: "Oct 22, 2026", 
      title: "Comprehensive Metabolic Panel", 
      doctor: "Dr. Priya Sharma",
      approvalStatus: "Verified by Doctor",
      summary: "Patient shows elevated fasting glucose and HbA1c levels indicative of early-stage metabolic syndrome. Lifestyle intervention and dietary shifts are strongly advised.",
      biomarkers: [
        { name: "HbA1c", value: "6.4", unit: "%", range: "4.0 - 5.6", status: "high" },
        { name: "Fasting Glucose", value: "115", unit: "mg/dL", range: "70 - 99", status: "high" },
        { name: "Vitamin D3", value: "18", unit: "ng/mL", range: "20 - 50", status: "low" }
      ],
      doctorNote: "Nikhil, please schedule a follow-up consultation this week to discuss starting a localized metabolic nutrition plan.",
      auditTrail: [
        { date: "2026-10-22T08:30:00Z", action: "Report Uploaded & AI Draft Generated", actor: "Ayush AI Engine" },
        { date: "2026-10-22T10:15:00Z", action: "Status updated to Verified by Doctor with note attached", actor: "Dr. Priya Sharma" }
      ]
    }
  ],
  addReport: (report) => set((state) => ({ 
    reports: [{...report, auditTrail: [{ date: new Date().toISOString(), action: "Report Uploaded & AI Draft Generated", actor: "Ayush AI Engine" }]}, ...state.reports] 
  })),
  updateReportStatus: (id, status, note) => set((state) => ({
    reports: state.reports.map(r => r.id === id ? { 
      ...r, 
      approvalStatus: status,
      doctorNote: note || r.doctorNote,
      auditTrail: [...(r.auditTrail || []), { date: new Date().toISOString(), action: `Status updated to ${status}` + (note ? ` with note attached` : ''), actor: "Dr. Sarah Jenkins" }]
    } : r)
  })),

  timeframe: "Today",
  setTimeframe: (tf) => set({ timeframe: tf }),

  validationQueue: 0,
  incrementValidationQueue: () => set((state) => ({ validationQueue: state.validationQueue + 1 })),
  decrementValidationQueue: () => set((state) => ({ validationQueue: Math.max(0, state.validationQueue - 1) })),

  doctors: [
    {
      id: "doc_1",
      name: "Dr. Sarah Jenkins",
      specialty: "Cardiology",
      hospital: "AIIMS Delhi",
      languages: ["English", "Hindi"],
      fee: 899,
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80",
      availableSlots: [
        { date: "Tomorrow, Oct 25", times: ["09:00 AM", "11:30 AM", "02:15 PM"] },
        { date: "Thursday, Oct 26", times: ["10:00 AM", "04:00 PM"] }
      ]
    },
    {
      id: "doc_2",
      name: "Dr. Rajesh Kumar",
      specialty: "Neurology",
      hospital: "Apollo Hospital",
      languages: ["English", "Hindi", "Kannada"],
      fee: 1200,
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80",
      availableSlots: [
        { date: "Tomorrow, Oct 25", times: ["01:00 PM", "03:30 PM", "06:15 PM"] },
        { date: "Thursday, Oct 26", times: ["09:30 AM", "02:00 PM"] }
      ]
    },
    {
      id: "doc_3",
      name: "Dr. Priya Sharma",
      specialty: "Endocrinology",
      hospital: "Manipal Hospital",
      languages: ["English", "Tamil", "Telegu", "Hindi"],
      fee: 650,
      avatar: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80",
      availableSlots: [
        { date: "Today", times: ["04:00 PM", "07:30 PM"] },
        { date: "Tomorrow, Oct 25", times: ["11:00 AM", "01:30 PM", "05:00 PM"] }
      ]
    }
  ],
  appointments: [
    {
      id: "apt_01",
      doctorId: "doc_3",
      doctorName: "Dr. Priya Sharma",
      date: "Tomorrow, Oct 25",
      time: "11:00 AM",
      status: "upcoming",
      type: "video"
    }
  ],
  bookAppointment: (appointment) => set((state) => ({ appointments: [...state.appointments, appointment] })),
  updateAppointmentStatus: (id, status) => set((state) => ({ 
    appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a) 
  })),
  setVideoState: (id, newStatus) => set((state) => ({
    appointments: state.appointments.map(a =>
      a.id === id ? { ...a, status: newStatus } : a
    )
  })),

  nutritionPlan: {
    id: "nutri_01",
    createdAt: new Date().toISOString(),
    status: "active",
    meals: [
      { meal: "Breakfast", name: "High-Fiber Poha with Sprouts", cal: "320", protein: "12g", reason: "Balances morning glucose spikes based on HbA1c." },
      { meal: "Lunch", name: "Millet (Ragi) Roti with Palak Dal", cal: "450", protein: "18g", reason: "Low glycemic index native grain variant." },
      { meal: "Dinner", name: "Grilled Paneer & Roasted Vegetables", cal: "380", protein: "22g", reason: "Light, protein-dense metabolic recovery." }
    ],
    hydration: 2500,
    activityText: "Low Vitamin D3 detected in Vault. Recommended 20 mins of morning sunlight exposure (before 9 AM)."
  },
  saveNutritionPlan: (plan) => set({ nutritionPlan: plan }),
  
  language: "en",
  setLanguage: (lang) => set({ language: lang }),
}),
{
  name: "app-storage", // unique name
  partialize: (state) => ({ language: state.language }), // only persist language
})
);

// Reusable Hooks (Destructured properly to avoid infinite loops)
export const useChat = () => {
  const messages = useAppStore((state) => state.chatMessages);
  const addMessage = useAppStore((state) => state.addChatMessage);
  return { messages, addMessage };
};

export const useNutritionChat = () => {
  const messages = useAppStore((state) => state.nutritionMessages);
  const addMessage = useAppStore((state) => state.addNutritionMessage);
  return { messages, addMessage };
};

export const useReports = () => {
  const reports = useAppStore((state) => state.reports);
  const addReport = useAppStore((state) => state.addReport);
  const updateReportStatus = useAppStore((state) => state.updateReportStatus);
  return { reports, addReport, updateReportStatus };
};

export const useDoctorValidation = () => {
  const reports = useAppStore((state) => state.reports);
  const queries = useAppStore((state) => state.chatQueries);
  
  const pendingCount = reports.filter(r => r.approvalStatus === "Pending Doctor Verification").length + 
                       queries.filter(q => q.status === "Pending Review").length;
                       
  return { queueDepth: pendingCount };
};

export const useHealthData = () => {
  const timeframe = useAppStore((state) => state.timeframe);
  const setTimeframe = useAppStore((state) => state.setTimeframe);
  return { timeframe, setTimeframe };
};

export const useAuth = () => {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const authModalOpen = useAppStore((state) => state.authModalOpen);
  const pendingAction = useAppStore((state) => state.pendingAction);
  const setAuthenticated = useAppStore((state) => state.setAuthenticated);
  const setAuthModalOpen = useAppStore((state) => state.setAuthModalOpen);
  const requireAuth = useAppStore((state) => state.requireAuth);
  const clearPendingAction = useAppStore((state) => state.clearPendingAction);
  return { isAuthenticated, authModalOpen, pendingAction, setAuthenticated, setAuthModalOpen, requireAuth, clearPendingAction };
};

export const useAppointments = () => {
  const doctors = useAppStore(state => state.doctors);
  const appointments = useAppStore(state => state.appointments);
  const bookAppointment = useAppStore(state => state.bookAppointment);
  const updateAppointmentStatus = useAppStore(state => state.updateAppointmentStatus);
  const setVideoState = useAppStore(state => state.setVideoState);
  
  return { doctors, appointments, bookAppointment, updateAppointmentStatus, setVideoState };
};

export const useNutrition = () => {
  const nutritionPlan = useAppStore(state => state.nutritionPlan);
  const saveNutritionPlan = useAppStore(state => state.saveNutritionPlan);
  
  return { nutritionPlan, saveNutritionPlan };
};
