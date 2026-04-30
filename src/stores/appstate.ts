import {AppState, AppStateStatus} from 'react-native';
import {create} from 'zustand';
import {AppStateStore} from '../types/appstate';

const useAppState = create<AppStateStore>(set => ({
    appState: AppState.currentState,
    isInitial: true,
    isSubscribed: false,
    isBootstrapped: false,
    setAppState: (appState: AppStateStatus) => set({appState}),
    setInitial: async (isInitial: boolean) => {
        set({isInitial});
    },
    setSubscribed: async (isSubscribed: boolean) => {
        set({isSubscribed});
    },
}));

export default useAppState;