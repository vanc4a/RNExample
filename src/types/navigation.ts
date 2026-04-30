export enum AppScreen {
    Loading = 'LoadingScreen',
    Main = 'MainScreen',
    Onboarding = 'OnboardingScreen',
    OnboardingSecondary = 'OnboardingSecondaryScreen',
    Paywall = 'PaywallScreen',
}

export type RootStackParamList = {
    [AppScreen.Loading]: undefined;
    [AppScreen.Main]: undefined;
    [AppScreen.Onboarding]: undefined;
    [AppScreen.OnboardingSecondary]: undefined;
    [AppScreen.Paywall]: undefined;
};
