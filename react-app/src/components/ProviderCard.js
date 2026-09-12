import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function ProviderCard({ provider, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.topRow}>
        <Text style={styles.name}>{provider.name}</Text>
        <Text style={styles.badge}>{provider.category_name}</Text>
      </View>
      <Text style={styles.area}>{provider.area}</Text>
      {provider.description ? (
        <Text style={styles.desc} numberOfLines={2}>
          {provider.description}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  badge: {
    fontSize: 12,
    color: colors.primary,
    backgroundColor: '#E8F6EC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  area: {
    marginTop: 6,
    fontSize: 13,
    color: colors.muted,
  },
  desc: {
    marginTop: 6,
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
  },
});
