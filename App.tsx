import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { CustomerScanScreen } from './src/customer/screens/CustomerScanScreen';
import { MerchantScanScreen } from './src/merchant/screens/MerchantScanScreen';

type ProfileRole = 'customer' | 'merchant';

export default function App() {
  const [role, setRole] = useState<ProfileRole>('customer');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoIcon}>👕</Text>
          </View>
          <View>
            <Text style={styles.brand}>VastraAI</Text>
            <Text style={styles.subtitle}>In-Store Visual Search & Try-On</Text>
          </View>
        </View>

        <View style={styles.pillContainer}>
          <TouchableOpacity
            style={[styles.pill, role === 'customer' && styles.activePill]}
            onPress={() => setRole('customer')}
            activeOpacity={0.85}
          >
            <Text style={[styles.pillText, role === 'customer' && styles.activePillText]}>
              Customer
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.pill, role === 'merchant' && styles.activePill]}
            onPress={() => setRole('merchant')}
            activeOpacity={0.85}
          >
            <Text style={[styles.pillText, role === 'merchant' && styles.activePillText]}>
              Merchant
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {role === 'customer' ? <CustomerScanScreen /> : <MerchantScanScreen />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#070B14',
    paddingTop: Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 24) + 8 : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(148, 163, 184, 0.16)',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  logoBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: { fontSize: 20 },
  brand: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12,
    color: '#94A3B8',
  },
  pillContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  pill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
  },
  activePill: {
    backgroundColor: '#38BDF8',
  },
  pillText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#94A3B8',
  },
  activePillText: {
    color: '#070B14',
  },
});
