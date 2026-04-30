import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {SafeAreaView, StyleSheet} from 'react-native';
import OnboardingCard from '../components/OnboardingCard';
import {AppScreen, RootStackParamList} from '../types/navigation';

function OnboardingScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <SafeAreaView style={styles.container}>
            <OnboardingCard
                text={'Build healthy habits with tiny daily steps and clear progress.'}
                onPress={() => navigation.replace(AppScreen.OnboardingSecondary)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default OnboardingScreen;
