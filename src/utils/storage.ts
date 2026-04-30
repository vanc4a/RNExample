import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    isInitial: 'storage:isInitial',
    isSubscribed: 'storage:isSubscribed',
} as const;

class Storage {
    async isInitial(): Promise<boolean> {
        const value = await AsyncStorage.getItem(STORAGE_KEYS.isInitial);
        return value !== 'true';
    }

    async setIsInitial(isInitial: boolean): Promise<void> {
        await AsyncStorage.setItem(STORAGE_KEYS.isInitial, String(isInitial));
    }

    async isSubscribed(): Promise<boolean> {
        const value = await AsyncStorage.getItem(STORAGE_KEYS.isSubscribed);
        return value === 'true';
    }

    async setIsSubscribed(isSubscribed: boolean): Promise<void> {
        await AsyncStorage.setItem(STORAGE_KEYS.isSubscribed, String(isSubscribed));
    }
}

const storage = new Storage();

export {Storage};
export default storage;