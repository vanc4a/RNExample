import {ActivityIndicator, View} from 'react-native';
import {useEffect} from "react";
import storage from "../utils/storage.ts";
import {CommonActions, useNavigation} from "@react-navigation/native";
import {AppScreen} from "../types/navigation.ts";

function LoadingScreen() {

    const navigation = useNavigation();

    const init = async () => {
        if(await storage.isInitial()) {
            navigation.dispatch(CommonActions.reset({
                index: 0,
                routes: [{name: AppScreen.Onboarding}]
            }))

            return;
        }

        if(await storage.isSubscribed()) {
            navigation.dispatch(CommonActions.reset({
                index: 0,
                routes: [{name: AppScreen.Main}]
            }))
        }
    }

    useEffect(() => {
        init()
    }, []);


    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large"  />
    </View>;
}

export default LoadingScreen;
