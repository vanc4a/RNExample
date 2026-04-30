import { StatusBar, useColorScheme} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {NavigationContainer} from "@react-navigation/native";
import Main from "./src/navigation/Main.tsx";

function App() {

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={'dark-content'} />
      <NavigationContainer>
        <Main />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
