import { useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { PaperProvider, Text, Button, Surface, IconButton, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STRINGS = ['1弦', '2弦', '3弦', '4弦', '5弦', '6弦'];
const NOTES = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ'];
const FINGERS = ['人差し指', '中指', '薬指', '小指'];
const STORAGE_KEY = 'favorites';

type Pattern = { string: string; note: string; finger: string };

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generatePattern(): Pattern {
  return {
    string: randomItem(STRINGS),
    note: randomItem(NOTES),
    finger: randomItem(FINGERS),
  };
}

function patternKey(p: Pattern) {
  return `${p.string}-${p.note}-${p.finger}`;
}

export default function App() {
  const [pattern, setPattern] = useState(generatePattern);
  const [favorites, setFavorites] = useState<Pattern[]>([]);
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((val) => {
      if (val) setFavorites(JSON.parse(val));
    });
  }, []);

  const saveFavorites = useCallback(async (next: Pattern[]) => {
    setFavorites(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const isFavorited = favorites.some((f) => patternKey(f) === patternKey(pattern));

  const toggleFavorite = useCallback(() => {
    if (isFavorited) {
      saveFavorites(favorites.filter((f) => patternKey(f) !== patternKey(pattern)));
    } else {
      saveFavorites([...favorites, pattern]);
    }
  }, [pattern, favorites, isFavorited, saveFavorites]);

  const removeFavorite = useCallback((p: Pattern) => {
    saveFavorites(favorites.filter((f) => patternKey(f) !== patternKey(p)));
  }, [favorites, saveFavorites]);

  const handleRefresh = useCallback(() => {
    setPattern(generatePattern());
  }, []);

  return (
    <PaperProvider theme={MD3LightTheme}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar style="auto" />
          <ScrollView contentContainerStyle={styles.scroll}>

            <Text variant={isTablet ? 'displaySmall' : 'headlineMedium'} style={styles.title}>
              Guitar Scale Trainer
            </Text>

            {/* メインカード */}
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

            {/* ボタン行 */}
            <View style={styles.buttonRow}>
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
              <IconButton
                icon={isFavorited ? 'star' : 'star-outline'}
                iconColor={isFavorited ? '#FFC107' : '#9E9E9E'}
                size={isTablet ? 40 : 32}
                onPress={toggleFavorite}
                style={styles.heartButton}
              />
            </View>

            {/* お気に入り一覧 */}
            {favorites.length > 0 && (
              <View style={[styles.favSection, isTablet && styles.favSectionTablet]}>
                <Text variant="titleMedium" style={styles.favTitle}>お気に入り</Text>
                {favorites.map((fav) => (
                  <TouchableOpacity
                    key={patternKey(fav)}
                    onPress={() => setPattern(fav)}
                  >
                    <Surface style={styles.favItem} elevation={1}>
                      <Text style={styles.favText}>
                        {fav.string}　{fav.note}　{fav.finger}
                      </Text>
                      <IconButton
                        icon="close"
                        size={16}
                        iconColor="#9E9E9E"
                        onPress={() => removeFavorite(fav)}
                        style={styles.favClose}
                      />
                    </Surface>
                  </TouchableOpacity>
                ))}
              </View>
            )}

          </ScrollView>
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
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
    gap: 24,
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
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  heartButton: {
    margin: 0,
  },
  favSection: {
    width: '50%',
    alignSelf: 'center',
    gap: 8,
  },
  favSectionTablet: {
    width: '50%',
  },
  favTitle: {
    color: '#4A0080',
    fontWeight: 'bold',
  },
  favItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 4,
    paddingLeft: 16,
    backgroundColor: '#FFFFFF',
  },
  favText: {
    color: '#4A0080',
    fontSize: 16,
  },
  favClose: {
    margin: 0,
  },
});
