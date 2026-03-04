import { useState, useCallback } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { PaperProvider, Text, Button, Surface, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const STRINGS = ['1弦', '2弦', '3弦', '4弦', '5弦', '6弦'];
const NOTES = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ'];
const FINGERS = ['人差し指', '中指', '薬指', '小指'];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePattern() {
  return {
    string: randomItem(STRINGS),
    note: randomItem(NOTES),
    finger: randomItem(FINGERS),
  };
}

export default function App() {
  const [pattern, setPattern] = useState(generatePattern);
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const handleRefresh = useCallback(() => {
    setPattern(generatePattern());
  }, []);

  return (
    <PaperProvider theme={MD3LightTheme}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar style="auto" />
          <View style={styles.container}>
            <Text variant={isTablet ? 'displaySmall' : 'headlineMedium'} style={styles.title}>
              Guitar Scale Trainer
            </Text>

            <Surface style={[styles.card, isTablet && styles.cardTablet]} elevation={3}>
              <View style={styles.row}>
                <Text variant="labelLarge" style={styles.label}>弦</Text>
                <Text variant={isTablet ? 'displayMedium' : 'displaySmall'} style={styles.value}>
                  {pattern.string}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text variant="labelLarge" style={styles.label}>音</Text>
                <Text variant={isTablet ? 'displayMedium' : 'displaySmall'} style={styles.value}>
                  {pattern.note}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text variant="labelLarge" style={styles.label}>指</Text>
                <Text variant={isTablet ? 'displayMedium' : 'displaySmall'} style={styles.value}>
                  {pattern.finger}
                </Text>
              </View>
            </Surface>

            <Button
              mode="contained"
              onPress={handleRefresh}
              style={[styles.button, isTablet && styles.buttonTablet]}
              contentStyle={[styles.buttonContent, isTablet && styles.buttonContentTablet]}
              labelStyle={isTablet ? styles.buttonLabelTablet : undefined}
              icon="refresh"
            >
              更新
            </Button>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F2FF',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 32,
  },
  title: {
    color: '#4A0080',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  card: {
    width: '50%',
    alignSelf: 'center',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 32,
    backgroundColor: '#FFFFFF',
  },
  cardTablet: {
    paddingVertical: 32,
    paddingHorizontal: 64,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  label: {
    color: '#9E9E9E',
    minWidth: 40,
  },
  value: {
    color: '#4A0080',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDE7F6',
  },
  button: {
    borderRadius: 50,
  },
  buttonTablet: {
    minWidth: 240,
  },
  buttonContent: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  buttonContentTablet: {
    paddingHorizontal: 40,
    paddingVertical: 16,
  },
  buttonLabelTablet: {
    fontSize: 20,
  },
});
