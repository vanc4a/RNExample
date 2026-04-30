import {AppStateStatus} from 'react-native';

export type AppStateStore = {
    appState: AppStateStatus;
    isInitial: boolean;
    isSubscribed: boolean;
    isBootstrapped: boolean;
    setAppState: (appState: AppStateStatus) => void;
    setInitial: (isInitial: boolean) => Promise<void>;
    setSubscribed: (isSubscribed: boolean) => Promise<void>;
};
