import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {SafeAreaView, StyleSheet} from 'react-native';
import OnboardingCard from '../components/OnboardingCard';
import {AppScreen, RootStackParamList} from '../types/navigation';
import storage from '../utils/storage';
import useAppState from '../stores/appstate';

function OnboardingSecondaryScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const {setInitial} = useAppState();

    const handlePress = async () => {
        await storage.setIsInitial(true);
        const isSubscribed = await storage.isSubscribed();
        setInitial(true);

        if (isSubscribed) {
            navigation.replace(AppScreen.Main);
            return;
        }

        navigation.replace(AppScreen.Paywall);
    };

    return (
        <SafeAreaView style={styles.container}>
            <OnboardingCard
                text={'Track streaks, stay motivated, and unlock premium guidance when you are ready.'}
                onPress={handlePress}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default OnboardingSecondaryScreen;
