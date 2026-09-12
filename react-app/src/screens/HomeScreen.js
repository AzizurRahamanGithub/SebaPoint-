import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getCategories, getProviders } from '../api/providers';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import CategoryChips from '../components/CategoryChips';
import ProviderCard from '../components/ProviderCard';
import { colors } from '../theme';

export default function HomeScreen({ navigation }) {
  const { isLoggedIn, user, handleLogout } = useAuth();
  const [providerList, setProviderList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async (categoryId) => {
    setIsLoading(true);
    setError('');
    try {
      const [categoryData, providerData] = await Promise.all([
        getCategories(),
        getProviders({ category: categoryId || undefined }),
      ]);
      setCategories(categoryData);
      setProviderList(providerData);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData(selectedCategory);
    }, [loadData, selectedCategory])
  );

  function handleSelectCategory(categoryId) {
    setSelectedCategory(categoryId);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>SebaPoint</Text>
          <Text style={styles.subtitle}>
            {isLoggedIn ? `Hi, ${user?.full_name || user?.email}` : 'Find local help nearby'}
          </Text>
        </View>
        {isLoggedIn ? (
          <Pressable onPress={handleLogout}>
            <Text style={styles.headerLink}>Logout</Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => navigation.navigate('Login')}>
            <Text style={styles.headerLink}>Login</Text>
          </Pressable>
        )}
      </View>

      <CategoryChips
        categories={categories}
        selectedId={selectedCategory}
        onSelect={handleSelectCategory}
      />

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
            <Text style={styles.empty}>No service providers found in this category.</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
    color: colors.muted,
  },
  headerLink: {
    color: colors.primary,
    fontWeight: '600',
  },
  loader: {
    marginTop: 40,
  },
  error: {
    marginTop: 24,
    color: colors.danger,
    textAlign: 'center',
  },
  empty: {
    marginTop: 24,
    textAlign: 'center',
    color: colors.muted,
  },
  list: {
    paddingTop: 8,
    paddingBottom: 24,
  },
});
