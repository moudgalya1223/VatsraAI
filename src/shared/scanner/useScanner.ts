import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { checkImageClarity, type ScannedImage } from '../services/apiClient';

export interface ClarityStatus {
  is_clear: boolean;
  sharpness_score: number;
  reason: string | null;
}

/**
 * Centralized scanner hook shared by both Merchant and Customer profiles (Expo Go).
 */
export function useScanner() {
  const [selectedImage, setSelectedImage] = useState<ScannedImage | null>(null);
  const [clarity, setClarity] = useState<ClarityStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectedAsset = async (asset: ImagePicker.ImagePickerAsset) => {
    const img: ScannedImage = {
      uri: asset.uri,
      base64: asset.base64,
      fileName: asset.fileName ?? 'scan.jpg',
      type: asset.mimeType ?? 'image/jpeg',
    };
    setSelectedImage(img);
    setClarity(null);

    if (asset.width && asset.height && (asset.width < 200 || asset.height < 200)) {
      setClarity({
        is_clear: false,
        sharpness_score: 0,
        reason: 'Image resolution is too low.',
      });
      return;
    }

    try {
      const res = await checkImageClarity(img);
      setClarity(res);
    } catch {
      // Backend may be offline during UI-only testing; skip remote clarity check
    }
  };

  const captureFromCamera = async () => {
    setError(null);
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      setError('Camera permission is required.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      base64: true,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset?.uri) {
      await handleSelectedAsset(asset);
    }
  };

  const pickFromGallery = async () => {
    setError(null);
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      setError('Gallery permission is required.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      base64: true,
    });
    const asset = result.assets?.[0];
    if (!result.canceled && asset?.uri) {
      await handleSelectedAsset(asset);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setClarity(null);
    setError(null);
  };

  return {
    selectedImage,
    clarity,
    loading,
    setLoading,
    error,
    setError,
    captureFromCamera,
    pickFromGallery,
    clearImage,
  };
}
