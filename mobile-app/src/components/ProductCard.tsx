// Converted React Native components file
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { HapticFeedback } from './HapticFeedback'; // Create this component
import { useNavigation } from '@react-navigation/native'; // Ensure react-navigation is installed
import { Shadow } from 'react-native-shadow-2'; // Ensure react-native-shadow-2 is installed

interface ProductCardProps {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  description?: string; // Optional description
}

export const ProductCard: React.FC<ProductCardProps> = ({ id, name, imageUrl, price, description }) => {
  const navigation = useNavigation();

  const handlePress = () => {
    HapticFeedback.trigger(); // Trigger haptic feedback
    navigation.navigate('ProductDetails', { productId: id }); // Navigate to product details screen
  };

  return (
    <Shadow distance={5} offset={[2, 2]} style={styles.shadowContainer}>
      <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.8}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
        <View style={styles.detailsContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>${price.toFixed(2)}</Text>
          {description && (
            <Text style={styles.description} numberOfLines={2} ellipsizeMode="tail">
              {description}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </Shadow>
  );
};

const styles = StyleSheet.create({
  shadowContainer: {
    width: '100%', // Adjust as needed
    marginBottom: 10,
  },
  container: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 10,
    ...Platform.select({
      ios: {
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
  },
  detailsContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  price: {
    fontSize: 14,
    color: 'green',
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: 'gray',
  },
});

// HapticFeedback.tsx (Create this file)
import { Platform, Vibration } from 'react-native';

export class HapticFeedback {
  static trigger() {
    if (Platform.OS === 'ios') {
      // Requires import { Vibration } from 'react-native';
      Vibration.vibrate(10); // Short vibration
    } else if (Platform.OS === 'android') {
      Vibration.vibrate(10); // Short vibration
    }
  }
}

export default ProductCard;