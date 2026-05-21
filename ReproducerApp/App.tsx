import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const { fontScale } = useWindowDimensions();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ backgroundColor: 'white', flex: 1, gap: 12 }}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <Text allowFontScaling={false} style={{ fontSize: 24 }}>
          fontScale: {fontScale}
        </Text>
        <View style={styles.container}>
          <Text allowFontScaling={false} style={{ fontSize: 20 }}>
            Render maxFontSizeMultiplier 1 first
          </Text>

          <View style={{ backgroundColor: 'pink' }}>
            <Text maxFontSizeMultiplier={1}>Elephants</Text>
          </View>
          <View style={{ backgroundColor: 'orange' }}>
            <Text>Elephants</Text>
          </View>
        </View>
        <View style={styles.container}>
          <Text allowFontScaling={false} style={{ fontSize: 20 }}>
            Render maxFontSizeMultiplier undefined first
          </Text>

          <View style={{ backgroundColor: 'pink' }}>
            <Text>Leopards</Text>
          </View>
          <View style={{ backgroundColor: 'orange' }}>
            <Text maxFontSizeMultiplier={1}>Leopards</Text>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    gap: 8,
    borderColor: 'red',
    borderWidth: 1,
  },
});

export default App;
