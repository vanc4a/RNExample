import {useEffect} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import useAppState from '../stores/appstate';
import {AppScreen, RootStackParamList} from '../types/navigation';
import storage from '../utils/storage';

function LoadingScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const init = async () => {
        const [isInitial, isSubscribed] = await Promise.all([storage.isInitial(), storage.isSubscribed()]);
        useAppState.setState({
            isInitial,
            isSubscribed,
            isBootstrapped: true,
        });

        if (isInitial) {
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{name: AppScreen.Onboarding}],
                }),
            );
            return;
        }

        if (isSubscribed) {
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{name: AppScreen.Main}],
                }),
            );
            return;
        }

        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{name: AppScreen.Paywall}],
            }),
        );
    };

    useEffect(() => {
        init();
    }, []);

    return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size="large"/>
        </View>
    );
}

export default LoadingScreen;
