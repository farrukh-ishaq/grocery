import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { HapticFeedback } from './HapticFeedback'; // Create this component

interface QuantitySelectorProps {
  initialQuantity?: number;
  minQuantity?: number;
  maxQuantity?: number;
  onQuantityChange: (quantity: number) => void;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  initialQuantity = 1,
  minQuantity = 1,
  maxQuantity = 10,
  onQuantityChange,
}) => {
  const [quantity, setQuantity] = useState<number>(initialQuantity);

  const incrementQuantity = useCallback(() => {
    if (quantity < maxQuantity) {
      HapticFeedback.trigger('impactLight', {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: true,
      });
      const newQuantity = quantity + 1;
      setQuantity(newQuantity);
      onQuantityChange(newQuantity);
    }
  }, [quantity, maxQuantity, onQuantityChange]);

  const decrementQuantity = useCallback(() => {
    if (quantity > minQuantity) {
      HapticFeedback.trigger('impactLight', {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: true,
      });
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange(newQuantity);
    }
  }, [quantity, minQuantity, onQuantityChange]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, quantity <= minQuantity ? styles.disabledButton : {}]}
        onPress={decrementQuantity}
        disabled={quantity <= minQuantity}
      >
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>

      <Text style={styles.quantityText}>{quantity}</Text>

      <TouchableOpacity
        style={[styles.button, quantity >= maxQuantity ? styles.disabledButton : {}]}
        onPress={incrementQuantity}
        disabled={quantity >= maxQuantity}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 'auto',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    backgroundColor: '#f0f0f0',
  },
  button: {
    backgroundColor: '#ddd',
    borderRadius: 20,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: '#eee',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  quantityText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    minWidth: 30,
    textAlign: 'center',
  },
});

// HapticFeedback.tsx
import * as Haptics from 'expo-haptics';

export class HapticFeedback {
  static trigger(type: Haptics.HapticFeedbackType, options?: Haptics.HapticOptions) {
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(type);
    } else if (Platform.OS === 'android') {
      Haptics.impactAsync(type); // Android haptics are less customizable
    }
  }
}

export default QuantitySelector;