import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import useAppState from '../stores/appstate';
import {AppScreen, RootStackParamList} from '../types/navigation';

function MainScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const {isSubscribed} = useAppState();

    const handleOpenPaywall = () => {
        navigation.replace(AppScreen.Paywall);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.glowTop}/>
            <View style={styles.glowBottom}/>

            <View style={styles.card}>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>HOME</Text>
                </View>

                <Text style={styles.title}>Main Screen</Text>
                <Text style={styles.description}>
                    Your daily progress, habits and insights will appear here. Upgrade to premium for advanced analytics
                    and personalized tips.
                </Text>

                {!isSubscribed ? (
                    <Pressable onPress={handleOpenPaywall}
                               style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
                        <Text style={styles.buttonText}>Open Paywall</Text>
                    </Pressable>
                ) : (
                    <Text style={styles.subscribedHint}>Premium is active</Text>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F2F5FF',
        padding: 24,
        marginHorizontal: 12
    },
    glowTop: {
        position: 'absolute',
        top: -80,
        right: -60,
        width: 220,
        height: 220,
        borderRadius: 110,
        backgroundColor: '#C8D8FF',
        opacity: 0.6,
    },
    glowBottom: {
        position: 'absolute',
        bottom: -110,
        left: -70,
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: '#D9E5FF',
        opacity: 0.7,
    },
    card: {
        width: '100%',
        maxWidth: 420,
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        padding: 24,
        borderWidth: 1,
        borderColor: '#E8EDFF',
        shadowColor: '#90A4D4',
        shadowOpacity: 0.2,
        shadowRadius: 22,
        shadowOffset: {width: 0, height: 10},
        elevation: 5,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: '#EEF3FF',
        borderRadius: 999,
        paddingVertical: 6,
        paddingHorizontal: 10,
        marginBottom: 16,
    },
    badgeText: {
        color: '#5A6FA7',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    title: {
        fontSize: 34,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 8,
    },
    description: {
        fontSize: 17,
        lineHeight: 24,
        color: '#334155',
        marginBottom: 22,
    },
    button: {
        borderRadius: 14,
        backgroundColor: '#2F6BFF',
        height: 52,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonPressed: {
        opacity: 0.85,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    subscribedHint: {
        textAlign: 'center',
        color: '#16A34A',
        fontSize: 15,
        fontWeight: '600',
    },
});

export default MainScreen;
