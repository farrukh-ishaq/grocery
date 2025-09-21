import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, TextInput, ActivityIndicator, Platform, KeyboardAvoidingView,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '@/types/navigation';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Placeholder for Stripe integration (replace with actual Stripe SDK)
const handlePayment = async () => {
  console.log('Simulating payment processing...');
  return new Promise((resolve) => setTimeout(() => resolve(true), 2000)); // Simulate async payment
};

interface CheckoutScreenProps {}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = () => {
  const navigation = useNavigation<RootStackScreenProps<'Checkout'>['navigation']>();
  const insets = useSafeAreaInsets();

  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Credit Card'); // Default
  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const [orderSummary, setOrderSummary] = useState({
    items: [
      { name: 'Product A', quantity: 1, price: 20 },
      { name: 'Product B', quantity: 2, price: 30 },
    ],
    shippingCost: 5,
    tax: 3,
  });

  const calculateTotal = () => {
    const itemsTotal = orderSummary.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    return itemsTotal + orderSummary.shippingCost + orderSummary.tax;
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep(step + 1);
  };

  const handlePrevious = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep(step - 1);
  };

  const confirmOrder = async () => {
    setIsPaymentProcessing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    const paymentSuccess = await handlePayment(); // Replace with actual Stripe call

    setIsPaymentProcessing(false);

    if (paymentSuccess) {
      Alert.alert('Order Confirmed!', 'Thank you for your order!', [
        { text: 'OK', onPress: () => navigation.navigate('Home') }, // Navigate to home or order confirmation screen
      ]);
    } else {
      Alert.alert('Payment Failed', 'Please try again.');
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.label}>Name:</Text>
            <TextInput
              style={styles.input}
              value={shippingAddress.name}
              onChangeText={(text) => setShippingAddress({ ...shippingAddress, name: text })}
              placeholder="Full Name"
            />
            <Text style={styles.label}>Address:</Text>
            <TextInput
              style={styles.input}
              value={shippingAddress.address}
              onChangeText={(text) => setShippingAddress({ ...shippingAddress, address: text })}
              placeholder="Street Address"
            />
            <Text style={styles.label}>City:</Text>
            <TextInput
              style={styles.input}
              value={shippingAddress.city}
              onChangeText={(text) => setShippingAddress({ ...shippingAddress, city: text })}
              placeholder="City"
            />
            <Text style={styles.label}>State:</Text>
            <TextInput
              style={styles.input}
              value={shippingAddress.state}
              onChangeText={(text) => setShippingAddress({ ...shippingAddress, state: text })}
              placeholder="State"
            />
            <Text style={styles.label}>Zip Code:</Text>
            <TextInput
              style={styles.input}
              value={shippingAddress.zip}
              onChangeText={(text) => setShippingAddress({ ...shippingAddress, zip: text })}
              placeholder="Zip Code"
              keyboardType="number-pad"
            />
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.label}>Payment Method:</Text>
            <TouchableOpacity
              style={[styles.paymentOption, paymentMethod === 'Credit Card' && styles.selectedPayment]}
              onPress={() => {
                Haptics.selectionAsync();
                setPaymentMethod('Credit Card');
              }}
            >
              <Text>Credit Card</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.paymentOption, paymentMethod === 'PayPal' && styles.selectedPayment]}
              onPress={() => {
                Haptics.selectionAsync();
                setPaymentMethod('PayPal');
              }}
            >
              <Text>PayPal</Text>
            </TouchableOpacity>
            {/* Add more payment options as needed */}
          </View>
        );
      case 3:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.sectionTitle}>Order Summary</Text>
            {orderSummary.items.map((item, index) => (
              <View key={index} style={styles.orderItem}>
                <Text>
                  {item.name} x {item.quantity}
                </Text>
                <Text>${item.price * item.quantity}</Text>
              </View>
            ))}
            <View style={styles.orderTotal}>
              <Text>Shipping:</Text>
              <Text>${orderSummary.shippingCost}</Text>
            </View>
            <View style={styles.orderTotal}>
              <Text>Tax:</Text>
              <Text>${orderSummary.tax}</Text>
            </View>
            <View style={styles.orderTotal}>
              <Text style={styles.totalText}>Total:</Text>
              <Text style={styles.totalText}>${calculateTotal()}</Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backButton}>&lt; Back</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Checkout</Text>
          </View>

          <View style={styles.stepIndicator}>
            <View style={[styles.step, step >= 1 && styles.activeStep]} />
            <View style={[styles.step, step >= 2 && styles.activeStep]} />
            <View style={[styles.step, step >= 3 && styles.activeStep]} />
          </View>

          {renderStepContent()}

          <View style={styles.buttonContainer}>
            {step > 1 && (
              <TouchableOpacity style={styles.button} onPress={handlePrevious}>
                <Text style={styles.buttonText}>Previous</Text>
              </TouchableOpacity>
            )}

            {step < 3 ? (
              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Next</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.button, styles.confirmButton]}
                onPress={confirmOrder}
                disabled={isPaymentProcessing}
              >
                {isPaymentProcessing ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Confirm Order</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backButton: {
    fontSize: 16,
    color: '#007bff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  step: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ddd',
  },
  activeStep: {
    backgroundColor: '#007bff',
  },
  stepContent: {
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    marginTop: 5,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  confirmButton: {
    backgroundColor: '#28a745',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paymentOption: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  selectedPayment: {
    borderColor: '#007bff',
    backgroundColor: '#e1f5fe',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  orderTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  totalText: {
    fontWeight: 'bold',
  },
});

export default CheckoutScreen;
