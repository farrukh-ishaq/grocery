import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image, Alert, Dimensions, ActivityIndicator, RefreshControl, FlatList, Platform,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '@/types/navigation';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import assets (if needed)
// import { images } from '../../assets';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  reviews: Review[];
  relatedProducts: string[]; // Array of product IDs
}

interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
}

interface ProductDetailsScreenProps {
  route?: {
    params?: {
      productId: string;
    };
  };
}

const { width } = Dimensions.get('window');

const ProductDetailsScreen: React.FC<ProductDetailsScreenProps> = ({ route }) => {
  const navigation = useNavigation<RootStackScreenProps<'ProductDetails'>['navigation']>();
  const { productId } = route?.params || { productId: '1' }; // Default to '1' if no ID is passed
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [scale, setScale] = useState(1);
  const insets = useSafeAreaInsets();

  // Mock Data (Replace with API call)
  const mockProducts: { [key: string]: Product } = {
    '1': {
      id: '1',
      name: 'Awesome T-Shirt',
      description: 'This is an awesome t-shirt.  It is made of 100% cotton and is very comfortable to wear.  It is also very stylish and will make you look great.',
      price: 25.99,
      imageUrl: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
      reviews: [
        { id: 'r1', author: 'John Doe', rating: 5, comment: 'Great product!' },
        { id: 'r2', author: 'Jane Smith', rating: 4, comment: 'Good quality.' },
      ],
      relatedProducts: ['2', '3'],
    },
    '2': {
      id: '2',
      name: 'Cool Jeans',
      description: 'These are cool jeans.',
      price: 59.99,
      imageUrl: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg',
      reviews: [],
      relatedProducts: ['1', '3'],
    },
    '3': {
      id: '3',
      name: 'Stylish Hat',
      description: 'This is a stylish hat.',
      price: 19.99,
      imageUrl: 'https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2.jpg',
      reviews: [],
      relatedProducts: ['1', '2'],
    },
  };

  const fetchProduct = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
      const fetchedProduct = mockProducts[productId];
      if (fetchedProduct) {
        setProduct(fetchedProduct);
      } else {
        setError('Product not found.');
      }
    } catch (e: any) {
      setError(e.message || 'Failed to fetch product.');
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProduct().finally(() => setRefreshing(false));
  }, [fetchProduct]);

  const handleAddToCart = () => {
    // Implement add to cart logic here
    Alert.alert('Added to Cart', 'This product has been added to your cart.');
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } else {
      Haptics.vibrateAsync();
    }
  };

  const renderReview = ({ item }: { item: Review }) => (
    <View style={styles.reviewContainer}>
      <Text style={styles.reviewAuthor}>{item.author}</Text>
      <View style={styles.ratingContainer}>
        {Array(item.rating)
          .fill(null)
          .map((_, i) => (
            <Text key={i} style={styles.star}>
              ★
            </Text>
          ))}
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
    </View>
  );

  const renderRelatedProduct = ({ item }: { item: string }) => {
    const relatedProduct = mockProducts[item];
    if (!relatedProduct) return null;

    return (
      <TouchableOpacity
        style={styles.relatedProductItem}
        onPress={() => navigation.push('ProductDetails', { productId: relatedProduct.id })}
      >
        <Image source={{ uri: relatedProduct.imageUrl }} style={styles.relatedProductImage} />
        <Text style={styles.relatedProductName}>{relatedProduct.name}</Text>
      </TouchableOpacity>
    );
  };

  const handlePinch = useCallback((event: any) => {
    if (event.nativeEvent.state === State.ACTIVE) {
      setScale(event.nativeEvent.scale);
    }
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Loading product details...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchProduct}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <GestureHandlerRootView>
          <PinchGestureHandler onGestureEvent={handlePinch} onHandlerStateChange={handlePinch}>
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: product.imageUrl }}
                style={[styles.image, { transform: [{ scale }] }]}
                resizeMode="contain"
              />
            </View>
          </PinchGestureHandler>
        </GestureHandlerRootView>

        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
            <Text style={styles.addToCartButtonText}>Add to Cart</Text>
          </TouchableOpacity>

          {product.reviews.length > 0 && (
            <View style={styles.reviewsSection}>
              <Text style={styles.sectionTitle}>Reviews</Text>
              <FlatList
                data={product.reviews}
                renderItem={renderReview}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text>No reviews yet.</Text>}
              />
            </View>
          )}

          {product.relatedProducts.length > 0 && (
            <View style={styles.relatedProductsSection}>
              <Text style={styles.sectionTitle}>Related Products</Text>
              <FlatList
                horizontal
                data={product.relatedProducts}
                renderItem={renderRelatedProduct}
                keyExtractor={(item) => item}
                ListEmptyComponent={<Text>No related products.</Text>}
                showsHorizontalScrollIndicator={false}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imageContainer: {
    height: 300,
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    color: '#007bff',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  addToCartButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  addToCartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reviewsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  reviewContainer: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
  },
  reviewAuthor: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  star: {
    fontSize: 16,
    color: 'gold',
  },
  reviewComment: {
    fontSize: 14,
    lineHeight: 20,
  },
  relatedProductsSection: {
    marginBottom: 20,
  },
  relatedProductItem: {
    width: 150,
    marginRight: 10,
    alignItems: 'center',
  },
  relatedProductImage: {
    width: 120,
    height: 120,
    borderRadius: 5,
    marginBottom: 5,
  },
  relatedProductName: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export default ProductDetailsScreen;
