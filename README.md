# RNExample

React Native app with an iOS-style onboarding/paywall flow, global state via `zustand`, and persistence via `AsyncStorage`.

## Current project structure

```text
src/
  components/
    OnboardingCard.tsx
  constants/
    subscriptions.ts
  navigation/
    Main.tsx
  screens/
    LoadingScreen.tsx
    MainScreen.tsx
    OnboardingScreen.tsx
    OnboardingSecondaryScreen.tsx
    PaywallScreen.tsx
  stores/
    appstate.ts
  types/
    appstate.ts
    navigation.ts
  utils/
    storage.ts
```

## Navigation

Routes and navigation types are defined in `src/types/navigation.ts`:
- `LoadingScreen`
- `MainScreen`
- `OnboardingScreen`
- `OnboardingSecondaryScreen`
- `PaywallScreen`

Stack configuration is in `src/navigation/Main.tsx`.

## App startup flow

`src/screens/LoadingScreen.tsx`:
- reads `isInitial` and `isSubscribed` from `src/utils/storage.ts`;
- writes those values into global `useAppState` via `useAppState.setState(...)`;
- redirects:
  - `isInitial === true` -> `OnboardingScreen`
  - `isSubscribed === true` -> `MainScreen`
  - otherwise -> `PaywallScreen`

## Global state

`src/stores/appstate.ts` (`zustand`) stores:
- `appState`
- `isInitial`
- `isSubscribed`
- `isBootstrapped`

Methods:
- `setAppState(appState)`
- `setInitial(isInitial)`
- `setSubscribed(isSubscribed)`

Store types: `src/types/appstate.ts`.

## Local storage

`src/utils/storage.ts` uses `AsyncStorage` and provides:
- `isInitial()`
- `setIsInitial(isInitial)`
- `isSubscribed()`
- `setIsSubscribed(isSubscribed)`

Keys:
- `storage:isInitial`
- `storage:isSubscribed`

## Screens

- `OnboardingScreen` -> first onboarding step.
- `OnboardingSecondaryScreen` -> second step, sets `isInitial=true` and navigates to `Main` or `Paywall` based on subscription state.
- `PaywallScreen` -> subscription plan selection (mock data from `src/constants/subscriptions.ts`), mock purchase sets `isSubscribed=true`.
- `MainScreen` -> main screen; paywall button is shown only when `isSubscribed === false`.

## Run the project

```sh
npm install
npm start
```

In separate terminal tabs/windows:

```sh
npm run ios
npm run android
```

If iOS dependencies were updated:

```sh
cd ios && pod install
```
