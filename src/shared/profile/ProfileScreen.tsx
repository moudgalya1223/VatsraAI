import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { API_CONFIG } from '../../config/api';
import { useTheme } from '../theme/ThemeContext';

interface ProfileScreenProps {
  role: 'customer' | 'merchant';
  onChangeRole: (role: 'customer' | 'merchant') => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ role, onChangeRole }) => {
  const { isDark, toggleTheme, colors } = useTheme();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.avatarRow}>
          <View style={[styles.avatar, { borderColor: colors.accent }]}>
            <Text style={styles.avatarIcon}>{role === 'customer' ? '🛍️' : '🏪'}</Text>
          </View>
          <View>
            <Text style={[styles.name, { color: colors.text }]}>
              {role === 'customer' ? 'Customer Account' : 'Merchant Storefront'}
            </Text>
            <Text style={[styles.sub, { color: colors.subtext }]}>
              VastraAI • Active Profile
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        <View style={styles.row}>
          <View>
            <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
            <Text style={[styles.sub, { color: colors.subtext }]}>
              {isDark ? 'Dark theme enabled' : 'Light theme enabled'}
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#CBD5E1', true: '#38BDF8' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Switch Profile</Text>
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[
              styles.roleBtn,
              {
                backgroundColor: role === 'customer' ? colors.accent : colors.pillBg,
                borderColor: colors.border,
              },
            ]}
            onPress={() => onChangeRole('customer')}
          >
            <Text
              style={[
                styles.roleText,
                { color: role === 'customer' ? colors.accentText : colors.text },
              ]}
            >
              Customer
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.roleBtn,
              {
                backgroundColor: role === 'merchant' ? colors.accent : colors.pillBg,
                borderColor: colors.border,
              },
            ]}
            onPress={() => onChangeRole('merchant')}
          >
            <Text
              style={[
                styles.roleText,
                { color: role === 'merchant' ? colors.accentText : colors.text },
              ]}
            >
              Merchant
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Backend API</Text>
        <Text style={[styles.sub, { color: colors.subtext }]}>{API_CONFIG.BASE_URL}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, gap: 14 },
  card: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    gap: 12,
  },
  avatarRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
  },
  avatarIcon: { fontSize: 24 },
  name: { fontSize: 17, fontWeight: '700' },
  sub: { fontSize: 13 },
  sectionTitle: { fontSize: 15, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 15, fontWeight: '600' },
  roleRow: { flexDirection: 'row', gap: 10 },
  roleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  roleText: { fontWeight: '700', fontSize: 14 },
});
