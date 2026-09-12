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
import { getProviders } from '../api/providers';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import ProviderCard from '../components/ProviderCard';
import { colors } from '../theme';

export default function MyListingsScreen({ navigation }) {
  const { isLoggedIn } = useAuth();
  const [providerList, setProviderList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const loadMine = useCallback(async () => {
    if (!isLoggedIn) return;
    setIsLoading(true);
    setError('');
    try {
      const data = await getProviders({ mine: true });
      setProviderList(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [isLoggedIn]);

  useFocusEffect(
    useCallback(() => {
      loadMine();
    }, [loadMine])
  );

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.info}>Login to add or manage your listings.</Text>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Go to login</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My listings</Text>
        <Pressable
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddEditProvider')}
        >
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 30 }} color={colors.primary} />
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
            <Text style={styles.empty}>You have not added any providers yet.</Text>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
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
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  addBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addText: {
    color: '#fff',
    fontWeight: '600',
  },
  center: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  info: {
    textAlign: 'center',
    color: colors.muted,
    marginBottom: 16,
    fontSize: 15,
  },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  empty: {
    marginTop: 24,
    textAlign: 'center',
    color: colors.muted,
  },
  error: {
    marginTop: 20,
    color: colors.danger,
    textAlign: 'center',
  },
});
