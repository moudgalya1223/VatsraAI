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
import { ProfileScreen } from './src/shared/profile/ProfileScreen';
import { ThemeProvider, useTheme } from './src/shared/theme/ThemeContext';

type ProfileRole = 'customer' | 'merchant';
type ActiveTab = 'scan' | 'profile';

function MainApp() {
  const [role, setRole] = useState<ProfileRole>('customer');
  const [tab, setTab] = useState<ActiveTab>('scan');
  const [resetKey, setResetKey] = useState(0);
  const { isDark, colors } = useTheme();

  const handleResetAll = () => {
    setTab('scan');
    setResetKey((k) => k + 1);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      <View
        style={[
          styles.header,
          { backgroundColor: colors.surface, borderBottomColor: colors.border },
        ]}
      >
        <TouchableOpacity
          style={styles.brandRow}
          onPress={handleResetAll}
          activeOpacity={0.75}
        >
          <View style={styles.logoBadge}>
            <Text style={styles.logoIcon}>👕</Text>
          </View>
          <View>
            <Text style={[styles.brand, { color: colors.text }]}>VastraAI</Text>
            <Text style={[styles.subtitle, { color: colors.subtext }]}>
              {role === 'customer' ? 'Customer Mode' : 'Merchant Mode'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {tab === 'profile' ? (
          <ProfileScreen role={role} onChangeRole={setRole} />
        ) : role === 'customer' ? (
          <CustomerScanScreen key={`customer-${resetKey}`} />
        ) : (
          <MerchantScanScreen key={`merchant-${resetKey}`} />
        )}
      </View>

      <View
        style={[
          styles.tabBar,
          { backgroundColor: colors.surface, borderTopColor: colors.border },
        ]}
      >
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setTab('scan')}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>📸</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: tab === 'scan' ? colors.accent : colors.subtext },
            ]}
          >
            Scan
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setTab('profile')}
          activeOpacity={0.8}
        >
          <Text style={styles.tabIcon}>👤</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: tab === 'profile' ? colors.accent : colors.subtext },
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 24) + 8 : 0,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: { fontSize: 19 },
  brand: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 12 },
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'android' ? 14 : 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  tabIcon: { fontSize: 20 },
  tabLabel: { fontSize: 12, fontWeight: '700' },
});
