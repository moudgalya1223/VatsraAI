import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { ScannedImage } from '../services/apiClient';
import type { ClarityStatus } from './useScanner';

interface ScannerModuleProps {
  title: string;
  selectedImage: ScannedImage | null;
  clarity?: ClarityStatus | null;
  onCaptureCamera: () => void;
  onPickGallery: () => void;
  onClear: () => void;
}

/**
 * Centralized reusable Scanner UI for both Merchant & Customer flows.
 */
export const ScannerModule: React.FC<ScannerModuleProps> = ({
  title,
  selectedImage,
  clarity,
  onCaptureCamera,
  onPickGallery,
  onClear,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      {selectedImage ? (
        <View style={styles.previewBox}>
          <Image source={{ uri: selectedImage.uri }} style={styles.preview} />
          {clarity && (
            <View
              style={[
                styles.clarityBadge,
                clarity.is_clear ? styles.clarityOk : styles.clarityWarn,
              ]}
            >
              <Text
                style={[
                  styles.clarityText,
                  clarity.is_clear ? styles.clarityOkText : styles.clarityWarnText,
                ]}
              >
                {clarity.is_clear
                  ? `✓ Image Clear (Sharpness: ${clarity.sharpness_score})`
                  : `⚠ ${clarity.reason ?? 'Image unclear — please retake'}`}
              </Text>
            </View>
          )}
          <TouchableOpacity style={styles.clearBtn} onPress={onClear}>
            <Text style={styles.clearText}>Retake / Clear Photo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.placeholder}>
          <View style={styles.iconRing}>
            <Text style={styles.placeholderIcon}>📸</Text>
          </View>
          <Text style={styles.placeholderTitle}>Tap Camera to Scan Shirt</Text>
          <Text style={styles.placeholderText}>
            Center the garment in good lighting for best visual matching
          </Text>
        </View>
      )}

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={onCaptureCamera} activeOpacity={0.85}>
          <Text style={styles.btnText}>📷  Open Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, styles.secondaryBtn]}
          onPress={onPickGallery}
          activeOpacity={0.85}
        >
          <Text style={styles.secondaryBtnText}>Gallery</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    borderRadius: 20,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
    elevation: 4,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  placeholder: {
    height: 300,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.65)',
    paddingHorizontal: 24,
    gap: 10,
  },
  iconRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: { fontSize: 30 },
  placeholderTitle: { fontSize: 16, fontWeight: '700', color: '#F1F5F9' },
  placeholderText: { fontSize: 13, color: '#94A3B8', textAlign: 'center' },
  previewBox: { alignItems: 'center', gap: 10 },
  preview: { width: '100%', height: 300, borderRadius: 16, resizeMode: 'cover' },
  clarityBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  clarityOk: { backgroundColor: 'rgba(16, 185, 129, 0.2)' },
  clarityWarn: { backgroundColor: 'rgba(239, 68, 68, 0.2)' },
  clarityText: { fontSize: 13, fontWeight: '600' },
  clarityOkText: { color: '#6EE7B7' },
  clarityWarnText: { color: '#FCA5A5' },
  clearBtn: { paddingVertical: 4, paddingHorizontal: 12 },
  clearText: { color: '#F87171', fontWeight: '600', fontSize: 13 },
  row: { flexDirection: 'row', gap: 10 },
  btn: {
    flex: 2,
    backgroundColor: '#38BDF8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.3)',
  },
  btnText: { color: '#070B14', fontWeight: '800', fontSize: 14 },
  secondaryBtnText: { color: '#E2E8F0', fontWeight: '700', fontSize: 14 },
});
