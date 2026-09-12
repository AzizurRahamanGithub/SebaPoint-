import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { createProvider, getCategories, updateProvider } from '../api/providers';
import { getErrorMessage } from '../api/client';
import CategoryChips from '../components/CategoryChips';
import { colors } from '../theme';

export default function AddEditProviderScreen({ route, navigation }) {
  const existing = route.params?.provider;
  const isEdit = !!existing;

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState(existing?.name || '');
  const [category, setCategory] = useState(existing?.category || null);
  const [phone, setPhone] = useState(existing?.phone || '');
  const [whatsappNumber, setWhatsappNumber] = useState(existing?.whatsapp_number || '');
  const [area, setArea] = useState(existing?.area || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => Alert.alert('Error', getErrorMessage(err)));
  }, []);

  async function handleSubmit() {
    if (!name.trim() || !category || !phone.trim() || !area.trim()) {
      Alert.alert('Missing info', 'Name, category, phone and area are required.');
      return;
    }

    const payload = {
      name: name.trim(),
      category,
      phone: phone.trim(),
      whatsapp_number: whatsappNumber.trim() || phone.trim(),
      area: area.trim(),
      description: description.trim(),
    };

    setIsLoading(true);
    try {
      if (isEdit) {
        await updateProvider(existing.id, payload);
      } else {
        await createProvider(payload);
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert('Save failed', getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{isEdit ? 'Edit provider' : 'Add provider'}</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Category</Text>
      <CategoryChips
        categories={categories}
        selectedId={category}
        onSelect={setCategory}
        showAll={false}
      />

      <Text style={styles.label}>Phone</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>WhatsApp number</Text>
      <TextInput
        style={styles.input}
        value={whatsappNumber}
        onChangeText={setWhatsappNumber}
        keyboardType="phone-pad"
        placeholder="Same as phone if empty"
      />

      <Text style={styles.label}>Area</Text>
      <TextInput style={styles.input} value={area} onChangeText={setArea} />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Pressable style={styles.button} onPress={handleSubmit} disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{isEdit ? 'Save changes' : 'Create listing'}</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  label: {
    marginTop: 10,
    marginBottom: 6,
    fontSize: 13,
    color: colors.muted,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  textarea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 20,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
