import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScannerModule } from '../../shared/scanner/ScannerModule';
import { useScanner } from '../../shared/scanner/useScanner';
import { uploadUserScan } from '../../shared/services/apiClient';

interface RankedMatch {
  tag_id: string;
  name?: string;
  price?: number;
  score: number;
  attributes?: {
    dominant_color?: string;
    category?: string;
  };
}

export const CustomerScanScreen: React.FC = () => {
  const scanner = useScanner();
  const [matches, setMatches] = useState<RankedMatch[]>([]);

  const handleSearch = async () => {
    if (!scanner.selectedImage) {
      scanner.setError('Please take or select a shirt photo first.');
      return;
    }
    try {
      scanner.setLoading(true);
      scanner.setError(null);
      const data = await uploadUserScan({
        userId: 'customer_1',
        topK: 5,
        image: scanner.selectedImage,
      });
      setMatches(data.ranked_matches ?? []);
    } catch (err) {
      scanner.setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      scanner.setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ScannerModule
        title="Customer: Scan Shirt & Find Matches"
        selectedImage={scanner.selectedImage}
        clarity={scanner.clarity}
        onCaptureCamera={scanner.captureFromCamera}
        onPickGallery={scanner.pickFromGallery}
        onClear={() => {
          scanner.clearImage();
          setMatches([]);
        }}
      />

      <TouchableOpacity
        style={styles.searchBtn}
        onPress={handleSearch}
        disabled={scanner.loading}
      >
        {scanner.loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.searchText}>Search Nearest Shirts</Text>
        )}
      </TouchableOpacity>

      {scanner.error && <Text style={styles.error}>{scanner.error}</Text>}

      {matches.length > 0 && (
        <View style={styles.results}>
          <Text style={styles.resultsHeader}>Ranked Matches</Text>
          {matches.map((item) => (
            <View key={item.tag_id} style={styles.card}>
              <View style={styles.cardRow}>
                <Text style={styles.tagId}>{item.tag_id}</Text>
                <Text style={styles.score}>{Math.round(item.score * 100)}% match</Text>
              </View>
              {item.name && <Text style={styles.name}>{item.name}</Text>}
              <Text style={styles.meta}>
                Color: {item.attributes?.dominant_color ?? 'N/A'} •{' '}
                {item.price != null ? `$${item.price}` : 'Price N/A'}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  searchBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  searchText: { color: '#FFFFFF', fontWeight: '700' },
  error: { color: '#DC2626', fontWeight: '600' },
  results: { gap: 10 },
  resultsHeader: { fontSize: 16, fontWeight: '700', color: '#111827' },
  card: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 4,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  tagId: { fontWeight: '700', color: '#111827' },
  score: { fontWeight: '700', color: '#059669' },
  name: { fontSize: 15, color: '#374151' },
  meta: { fontSize: 13, color: '#6B7280' },
});
