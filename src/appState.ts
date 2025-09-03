import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {immer} from 'zustand/middleware/immer';
//import immer from 'immer';

interface MeetingSchedule {
    title: string;
    date: string; // ISO format recommended
    startTime: string; // e.g., "09:00"
    endTime: string;   // e.g., "10:00"
    location: string;
    participants: string[];
    description?: string;
    organizer: string;
    status: 'scheduled' | 'cancelled' | 'completed';
}

// Define the empty state type
export interface AppStateType {
    meetingSchedules: MeetingSchedule[];
    _isHydrated: boolean;
    setHasHydrated: (val: boolean) => void;
}

// Create the store with persist and immer
export const useAppState = create<AppStateType>()(
  persist(
    immer((set) => ({
      // Empty state, add properties as needed
        meetingSchedules: [],
        _isHydrated: false,
        setHasHydrated: (val : boolean) => set({_isHydrated: val}),
    })),
      {
          skipHydration: false,
          name: 'meeting-schedule-state',
          storage: createJSONStorage(() => localStorage),
          onRehydrateStorage: (state) => {
              return () => state.setHasHydrated(true);
          }
      }
));

