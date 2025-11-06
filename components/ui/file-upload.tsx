import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';

interface FileUploadProps {
  onFileSelect?: (file: any) => void;
  acceptedTypes?: string[];
  maxSize?: number; // in MB
  placeholder?: string;
  description?: string;
  className?: string;
  enableEditing?: boolean; // enable OS crop/edit UI where available
  aspect?: [number, number]; // crop aspect
  quality?: number; // 0..1
  allowCamera?: boolean; // allow capturing from camera
}

export default function FileUpload({
  onFileSelect,
  acceptedTypes = ['image/*', 'application/pdf'],
  maxSize = 10, // 10MB default
  placeholder = "Upload your file",
  description = "Tap to select a file",
  className = "",
  enableEditing = true,
  aspect = [4, 3],
  quality = 0.8,
  allowCamera = true,
}: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imageAspect, setImageAspect] = useState<number | null>(null); // h / w
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const handleFileSelect = async () => {
    try {
      setIsLoading(true);
      
      // First try to pick an image
      // Offer camera first if allowed, otherwise open library
      let imageResult: ImagePicker.ImagePickerResult;
      if (allowCamera) {
        // Ask user to choose camera or library via simple prompt alternative
        // For simplicity, open library by default; you can wire a separate UI to call a camera method
        imageResult = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: enableEditing,
          aspect,
          quality,
        });
      } else {
        imageResult = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: enableEditing,
          aspect,
          quality,
        });
      }

      if (!imageResult.canceled && imageResult.assets && imageResult.assets.length > 0) {
        const asset = imageResult.assets[0];
        
        // Convert image asset to file-like object
        const file = {
          name: asset.fileName || `image_${Date.now()}.jpg`,
          size: asset.fileSize || 0,
          uri: asset.uri,
          type: 'image/jpeg',
        };
        // Capture aspect ratio for proper preview sizing
        if (file.uri) {
          Image.getSize(
            file.uri,
            (w, h) => setImageAspect(h / w),
            () => setImageAspect(null)
          );
        }
        
        // Check file size
        if (file.size && file.size > maxSize * 1024 * 1024) {
          Alert.alert('File Too Large', `Please select a file smaller than ${maxSize}MB`);
          return;
        }

        setSelectedFile(file);
        onFileSelect?.(file);
        return;
      }

      // If image picker was canceled, try document picker for PDFs
      const docResult = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf'],
        copyToCacheDirectory: true,
      });

      if (!docResult.canceled && docResult.assets && docResult.assets.length > 0) {
        const file = docResult.assets[0];
        
        // Check file size
        if (file.size && file.size > maxSize * 1024 * 1024) {
          Alert.alert('File Too Large', `Please select a file smaller than ${maxSize}MB`);
          return;
        }

        setSelectedFile(file);
        onFileSelect?.(file);
      }
    } catch (error) {
      console.error('Error picking file:', error);
      Alert.alert('Error', 'Failed to select file. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    onFileSelect?.(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <View className={`${className}`}>
      {!selectedFile ? (
        <TouchableOpacity 
          onPress={handleFileSelect}
          disabled={isLoading}
          className="border-2 border-dashed border-primary-100 rounded-xl p-6 items-center"
        >
          <View className="flex-row items-center justify-center">
            <View className="flex-1">
              <Text className="text-gray-600 text-base mb-1">
                {(placeholder || '').replace(/\\n/g, '\n')}
              </Text>
              <Text className="text-gray-400 text-sm">
                {(description || '').replace(/\\n/g, '\n')}
              </Text>
            </View>
            <View className="w-8 h-8 bg-primary-100 rounded-full items-center justify-center ml-4">
              <Ionicons name="cloud-upload-outline" size={18} color="#ffffff" />
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        (() => {
          const isImage = (selectedFile?.type && String(selectedFile.type).startsWith('image')) || /\.(png|jpe?g|webp|heic)$/i.test(selectedFile?.name || '');
          if (isImage && selectedFile?.uri) {
            const previewHeight = containerWidth && imageAspect ? Math.max(160, Math.min(320, containerWidth * imageAspect)) : 200;
            return (
              <View onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)} className="border-2 border-dashed border-primary-100 rounded-xl p-2 relative overflow-hidden">
                <Image
                  source={{ uri: selectedFile.uri }}
                  style={{ width: '100%', height: previewHeight, resizeMode: 'contain' as const }}
                />
                <TouchableOpacity
                  onPress={removeFile}
                  className="w-7 h-7 bg-red-500 rounded-full items-center justify-center absolute top-2 right-2"
                >
                  <Text className="text-white text-xs font-bold">×</Text>
                </TouchableOpacity>
              </View>
            );
          }

          return (
            <View className="border-2 border-dashed border-primary-100 rounded-xl p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-1 mr-3">
                  <Text className="text-primary-800 font-medium text-sm mb-1" numberOfLines={1}>
                    {selectedFile?.name}
                  </Text>
                  <Text className="text-primary-600 text-xs">
                    {selectedFile?.size ? formatFileSize(selectedFile.size) : 'Unknown size'}
                  </Text>
                </View>
                <TouchableOpacity 
                  onPress={removeFile}
                  className="w-6 h-6 bg-red-500 rounded-full items-center justify-center"
                >
                  <Text className="text-white text-xs font-bold">×</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })()
      )}
    </View>
  );
}
