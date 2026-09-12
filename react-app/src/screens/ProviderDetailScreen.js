import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { deleteProvider, getProvider } from '../api/providers';
import { getErrorMessage } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme';

function getWhatsAppLink(number) {
  const cleaned = String(number || '').replace(/[^0-9]/g, '');
  return `https://wa.me/${cleaned}`;
}

export default function ProviderDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { user, isLoggedIn } = useAuth();
  const [provider, setProvider] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProvider = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await getProvider(id);
      setProvider(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadProvider();
    }, [loadProvider])
  );

  const isOwner =
    isLoggedIn && provider && Number(user?.user_id) === Number(provider.created_by);

  async function handleCall() {
    const url = `tel:${provider.phone}`;
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      Alert.alert('Call not available', 'This device cannot place phone calls.');
      return;
    }
    Linking.openURL(url);
  }

  async function handleWhatsApp() {
    const number = provider.whatsapp_number || provider.phone;
    const url = getWhatsAppLink(number);
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      Alert.alert('WhatsApp not available', 'Could not open WhatsApp.');
      return;
    }
    Linking.openURL(url);
  }

  function handleDelete() {
    Alert.alert('Delete listing', 'Remove this service provider?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteProvider(provider.id);
            navigation.goBack();
          } catch (err) {
            Alert.alert('Delete failed', getErrorMessage(err));
          }
        },
      },
    ]);
  }

  if (isLoading) {
    return <ActivityIndicator style={styles.loader} color={colors.primary} />;
  }

  if (error || !provider) {
    return <Text style={styles.error}>{error || 'Provider not found'}</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{provider.name}</Text>
      <Text style={styles.meta}>
        {provider.category_name} in {provider.area}
      </Text>
      {provider.description ? (
        <Text style={styles.description}>{provider.description}</Text>
      ) : null}
      <Text style={styles.phone}>Phone: {provider.phone}</Text>
      <Text style={styles.phone}>
        WhatsApp: {provider.whatsapp_number || provider.phone}
      </Text>

      <Pressable style={styles.callBtn} onPress={handleCall}>
        <Text style={styles.btnText}>Call now</Text>
      </Pressable>
      <Pressable style={styles.waBtn} onPress={handleWhatsApp}>
        <Text style={styles.btnText}>WhatsApp</Text>
      </Pressable>

      {isOwner ? (
        <View style={styles.ownerRow}>
          <Pressable
            style={styles.editBtn}
            onPress={() => navigation.navigate('AddEditProvider', { provider })}
          >
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
          <Pressable style={styles.deleteBtn} onPress={handleDelete}>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 16,
  },
  loader: {
    flex: 1,
    marginTop: 40,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 14,
  },
  description: {
    marginTop: 16,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  phone: {
    marginTop: 12,
    fontSize: 15,
    color: colors.text,
  },
  callBtn: {
    marginTop: 24,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  waBtn: {
    marginTop: 10,
    backgroundColor: colors.whatsapp,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  ownerRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  editBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  editText: {
    color: colors.primary,
    fontWeight: '600',
  },
  deleteBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteText: {
    color: colors.danger,
    fontWeight: '600',
  },
  error: {
    marginTop: 40,
    textAlign: 'center',
    color: colors.danger,
  },
});
