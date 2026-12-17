import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { ScannedImage } from '../services/apiClient';
import { useTheme } from '../theme/ThemeContext';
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
 * Tapping the preview area directly opens the camera.
 */
export const ScannerModule: React.FC<ScannerModuleProps> = ({
  title,
  selectedImage,
  clarity,
  onCaptureCamera,
  onPickGallery,
  onClear,
}) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

      {selectedImage ? (
        <View style={styles.previewBox}>
          <TouchableOpacity
            style={styles.previewTouch}
            onPress={onCaptureCamera}
            activeOpacity={0.9}
          >
            <Image source={{ uri: selectedImage.uri }} style={styles.preview} />
            <View style={styles.retakeOverlay}>
              <Text style={styles.retakeOverlayText}>Tap to Retake</Text>
            </View>
          </TouchableOpacity>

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
                  : `⚠ ${clarity.reason ?? 'Image unclear — tap photo to retake'}`}
              </Text>
            </View>
          )}

          <View style={styles.footerRow}>
            <TouchableOpacity onPress={onPickGallery}>
              <Text style={styles.galleryLink}>Choose from Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClear}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.previewBox}>
          <TouchableOpacity
            style={styles.placeholder}
            onPress={onCaptureCamera}
            activeOpacity={0.85}
          >
            <View style={styles.iconRing}>
              <Text style={styles.placeholderIcon}>📸</Text>
            </View>
            <Text style={styles.placeholderTitle}>Tap to Open Camera</Text>
            <Text style={styles.placeholderText}>
              Center the shirt in good lighting
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onPickGallery} style={styles.galleryBtn}>
            <Text style={styles.galleryLink}>Or choose from Gallery</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    borderRadius: 20,
    padding: 16,
    gap: 12,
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
    width: '100%',
    height: 350,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.65)',
    paddingHorizontal: 24,
    gap: 10,
  },
  iconRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderIcon: { fontSize: 32 },
  placeholderTitle: { fontSize: 16, fontWeight: '700', color: '#F1F5F9' },
  placeholderText: { fontSize: 13, color: '#94A3B8', textAlign: 'center' },
  previewBox: { alignItems: 'center', gap: 10, width: '100%' },
  previewTouch: { width: '100%', position: 'relative' },
  preview: { width: '100%', height: 350, borderRadius: 16, resizeMode: 'cover' },
  retakeOverlay: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  retakeOverlayText: { color: '#E2E8F0', fontSize: 12, fontWeight: '600' },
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
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    paddingHorizontal: 4,
  },
  galleryBtn: { paddingVertical: 4 },
  galleryLink: { color: '#38BDF8', fontWeight: '600', fontSize: 13 },
  clearText: { color: '#F87171', fontWeight: '600', fontSize: 13 },
});
