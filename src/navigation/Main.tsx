import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoadingScreen from '../screens/LoadingScreen';
import MainScreen from '../screens/MainScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import OnboardingSecondaryScreen from '../screens/OnboardingSecondaryScreen';
import PaywallScreen from '../screens/PaywallScreen';
import {AppScreen, RootStackParamList} from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

function Main() {
    return (
        <Stack.Navigator initialRouteName={AppScreen.Loading} screenOptions={{headerShown: false}}>
            <Stack.Screen name={AppScreen.Loading} component={LoadingScreen}/>
            <Stack.Screen name={AppScreen.Main} component={MainScreen}/>
            <Stack.Screen name={AppScreen.Onboarding} component={OnboardingScreen}/>
            <Stack.Screen name={AppScreen.OnboardingSecondary} component={OnboardingSecondaryScreen}/>
            <Stack.Screen name={AppScreen.Paywall} component={PaywallScreen}/>
        </Stack.Navigator>
    );
}

export default Main;