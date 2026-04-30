import {Pressable, StyleSheet, Text, View} from 'react-native';

type OnboardingCardProps = {
    text: string;
    onPress: () => void;
};

function OnboardingCard({text, onPress}: OnboardingCardProps) {
    return (
        <View style={styles.container}>
            <View style={styles.glowTop}/>
            <View style={styles.glowBottom}/>

            <View style={styles.card}>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>APP</Text>
                </View>

                <Text style={styles.title}>Welcome</Text>
                <Text style={styles.description}>{text}</Text>

                <Pressable onPress={onPress} style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
                    <Text style={styles.buttonText}>Continue</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F2F5FF',
        padding: 24,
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
});

export default OnboardingCard;
