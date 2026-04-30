import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from "react-native";

const Stack = createNativeStackNavigator();

function Main() {

    return (<Stack.Navigator initialRouteName={"LoadingScreen"} screenOptions={{headerShown: false}}>
        <Stack.Screen name={'LoadingScreen'} component={LoadingScreen} />
    </Stack.Navigator>)
}

function LoadingScreen() {

    return (<View style={{ flex: 1 }}>

    </View>)
}

function MainScreen() {

    return (<View style={{ flex: 1 }}>

    </View>)
}

function OnboardingScreen() {

    return (<View style={{ flex: 1 }}>

    </View>)
}

function OnboardingSecondaryScreen() {

    return (<View style={{ flex: 1 }}>

    </View>)
}

function PaywallScreen() {

    return (<View style={{ flex: 1 }}>

    </View>)
}

export default Main;