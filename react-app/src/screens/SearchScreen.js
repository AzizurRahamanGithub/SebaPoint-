import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getCategories, getProviders } from '../api/providers';
import { getErrorMessage } from '../api/client';
import CategoryChips from '../components/CategoryChips';
import ProviderCard from '../components/ProviderCard';
import { colors } from '../theme';

export default function SearchScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [area, setArea] = useState('');
  const [search, setSearch] = useState('');
  const [providerList, setProviderList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getCategories()
        .then(setCategories)
        .catch((err) => setError(getErrorMessage(err)));
    }, [])
  );

  async function handleSearch() {
    setIsLoading(true);
    setError('');
    setHasSearched(true);
    try {
      const data = await getProviders({
        category: selectedCategory || undefined,
        area: area.trim() || undefined,
        search: search.trim() || undefined,
      });
      setProviderList(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Search providers</Text>
      <TextInput
        style={styles.input}
        placeholder="Area, e.g. Dhanmondi"
        value={area}
        onChangeText={setArea}
      />
      <TextInput
        style={styles.input}
        placeholder="Name (optional)"
        value={search}
        onChangeText={setSearch}
      />
      <CategoryChips
        categories={categories}
        selectedId={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <Pressable style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>

      {isLoading ? (
        <ActivityIndicator style={styles.loader} color={colors.primary} />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={providerList}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <ProviderCard
              provider={item}
              onPress={() => navigation.navigate('ProviderDetail', { id: item.id })}
            />
          )}
          ListEmptyComponent={
            hasSearched ? (
              <Text style={styles.empty}>No providers match those filters.</Text>
            ) : (
              <Text style={styles.empty}>Pick a category or area, then search.</Text>
            )
          }
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 15,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  loader: {
    marginTop: 30,
  },
  error: {
    marginTop: 20,
    color: colors.danger,
    textAlign: 'center',
  },
  empty: {
    marginTop: 24,
    textAlign: 'center',
    color: colors.muted,
  },
  list: {
    paddingBottom: 24,
  },
});
