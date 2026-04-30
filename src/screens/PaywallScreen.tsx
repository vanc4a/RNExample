import {useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {MOCK_SUBSCRIPTIONS} from '../constants/subscriptions';
import {AppScreen, RootStackParamList} from '../types/navigation';
import storage from '../utils/storage';
import useAppState from '../stores/appstate';

function PaywallScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [selectedPlanId, setSelectedPlanId] = useState(MOCK_SUBSCRIPTIONS[1]?.id ?? MOCK_SUBSCRIPTIONS[0]?.id ?? '');
    const {setSubscribed} = useAppState();

    const selectedPlan = useMemo(() => {
        return MOCK_SUBSCRIPTIONS.find(plan => plan.id === selectedPlanId) ?? MOCK_SUBSCRIPTIONS[0];
    }, [selectedPlanId]);

    const handleBackPress = () => {
        navigation.replace(AppScreen.Main);
    };

    const handlePurchasePress = async () => {
        if (!selectedPlan) {
            return;
        }

        await storage.setIsSubscribed(true);
        setSubscribed(true);
        navigation.replace(AppScreen.Main);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.glowTop}/>
            <View style={styles.glowBottom}/>

            <View style={styles.card}>
                <Pressable onPress={handleBackPress}
                           style={({pressed}) => [styles.backButton, pressed && styles.buttonPressed]}>
                    <Text style={styles.backButtonText}>Not now</Text>
                </Pressable>

                <View style={styles.badge}>
                    <Text style={styles.badgeText}>PREMIUM</Text>
                </View>

                <Text style={styles.title}>Unlock Full Access</Text>
                <Text style={styles.description}>Choose a plan and keep your streak with personalized insights every
                    day.</Text>

                <View style={styles.plansList}>
                    {MOCK_SUBSCRIPTIONS.map(plan => {
                        const isActive = plan.id === selectedPlanId;

                        return (
                            <Pressable key={plan.id} onPress={() => setSelectedPlanId(plan.id)}
                                       style={[styles.planCard, isActive && styles.planCardActive]}>
                                <View>
                                    <Text style={styles.planTitle}>{plan.title}</Text>
                                    <Text style={styles.planDescription}>{plan.description}</Text>
                                </View>

                                <View style={styles.planPriceWrapper}>
                                    <Text style={styles.planPrice}>{plan.price}</Text>
                                    <Text style={styles.planPeriod}>{plan.periodLabel}</Text>
                                </View>

                                {plan.badge ? <Text style={styles.planBadge}>{plan.badge}</Text> : null}
                            </Pressable>
                        );
                    })}
                </View>

                <Pressable onPress={handlePurchasePress}
                           style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
                    <Text style={styles.buttonText}>{`Continue with ${selectedPlan.title}`}</Text>
                </Pressable>

                <Text style={styles.footnote}>Auto-renewable. Cancel anytime in your App Store settings.</Text>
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
        marginHorizontal: 16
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
    backButton: {
        alignSelf: 'flex-end',
        paddingVertical: 6,
        paddingHorizontal: 4,
        marginBottom: 8,
    },
    backButtonText: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '600',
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
        marginBottom: 18,
    },
    plansList: {
        gap: 12,
        marginBottom: 18,
    },
    planCard: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E7ECFD',
        backgroundColor: '#F9FBFF',
        padding: 14,
        position: 'relative',
    },
    planCardActive: {
        borderColor: '#2F6BFF',
        backgroundColor: '#F1F6FF',
    },
    planTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 3,
    },
    planDescription: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 18,
        marginRight: 82,
    },
    planPriceWrapper: {
        position: 'absolute',
        right: 14,
        top: 14,
        alignItems: 'flex-end',
    },
    planPrice: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    planPeriod: {
        fontSize: 12,
        color: '#64748B',
    },
    planBadge: {
        position: 'absolute',
        right: 14,
        bottom: 10,
        fontSize: 11,
        fontWeight: '700',
        color: '#2F6BFF',
        backgroundColor: '#E8F0FF',
        paddingVertical: 2,
        paddingHorizontal: 8,
        borderRadius: 999,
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
    footnote: {
        marginTop: 12,
        textAlign: 'center',
        color: '#64748B',
        fontSize: 12,
        lineHeight: 16,
    },
});

export default PaywallScreen;
