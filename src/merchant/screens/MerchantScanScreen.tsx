import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScannerModule } from '../../shared/scanner/ScannerModule';
import { useScanner } from '../../shared/scanner/useScanner';
import { uploadMerchantScan } from '../../shared/services/apiClient';

export const MerchantScanScreen: React.FC = () => {
  const scanner = useScanner();
  const [tagId, setTagId] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [resultJson, setResultJson] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!scanner.selectedImage || !tagId.trim()) {
      scanner.setError('Please select an image and enter a Tag ID.');
      return;
    }
    try {
      scanner.setLoading(true);
      scanner.setError(null);
      const data = await uploadMerchantScan({
        tagId: tagId.trim(),
        name: name.trim() || undefined,
        price: price.trim() || undefined,
        image: scanner.selectedImage,
      });
      setResultJson(JSON.stringify(data, null, 2));
    } catch (err) {
      scanner.setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      scanner.setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ScannerModule
        title="Merchant: Scan & Store Product"
        selectedImage={scanner.selectedImage}
        clarity={scanner.clarity}
        onCaptureCamera={scanner.captureFromCamera}
        onPickGallery={scanner.pickFromGallery}
        onClear={scanner.clearImage}
      />

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Tag ID (e.g. TAG-101) *"
          value={tagId}
          onChangeText={setTagId}
        />
        <TextInput
          style={styles.input}
          placeholder="Product Name (optional)"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Price (optional)"
          keyboardType="decimal-pad"
          value={price}
          onChangeText={setPrice}
        />

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleUpload}
          disabled={scanner.loading}
        >
          {scanner.loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.submitText}>Save Product & Get JSON</Text>
          )}
        </TouchableOpacity>
      </View>

      {scanner.error && <Text style={styles.error}>{scanner.error}</Text>}

      {resultJson && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Stored Product JSON</Text>
          <Text style={styles.jsonText}>{resultJson}</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  form: { gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  submitBtn: {
    backgroundColor: '#059669',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitText: { color: '#FFFFFF', fontWeight: '700' },
  error: { color: '#DC2626', fontWeight: '600' },
  resultBox: {
    backgroundColor: '#111827',
    padding: 12,
    borderRadius: 10,
    gap: 6,
  },
  resultTitle: { color: '#10B981', fontWeight: '700' },
  jsonText: { color: '#F9FAFB', fontFamily: 'monospace', fontSize: 12 },
});
