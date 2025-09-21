import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image, TextInput, FlatList, RefreshControl, Dimensions, ActivityIndicator, Platform,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '@/types/navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

// Import assets
import logo from '../../assets/images/logo.png'; // Example logo import
import placeholderImage from '../../assets/images/placeholder.png'; // Example placeholder image

// Define types for data (replace with your actual data types)
interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
}

interface Category {
  id: string;
  name: string;
  imageUrl: string;
}

const numColumns = 2;
const windowWidth = Dimensions.get('window').width;
const itemWidth = (windowWidth - 40) / numColumns; // Adjust 40 for padding/margin

interface HomeScreenProps {}

export const HomeScreen: React.FC<HomeScreenProps> = () => {
  const navigation = useNavigation<RootStackScreenProps<'Home'>['navigation']>();
  const insets = useSafeAreaInsets();

  // State variables
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Data fetching (replace with your actual API calls)
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Replace with your actual API calls
      const fetchedProducts: Product[] = [
        { id: '1', name: 'Product 1', imageUrl: 'https://via.placeholder.com/150', price: 25.99 },
        { id: '2', name: 'Product 2', imageUrl: 'https://via.placeholder.com/150', price: 49.50 },
        { id: '3', name: 'Product 3', imageUrl: 'https://via.placeholder.com/150', price: 19.99 },
        { id: '4', name: 'Product 4', imageUrl: 'https://via.placeholder.com/150', price: 75.00 },
        { id: '5', name: 'Product 5', imageUrl: 'https://via.placeholder.com/150', price: 32.50 },
        { id: '6', name: 'Product 6', imageUrl: 'https://via.placeholder.com/150', price: 55.00 },
      ];
      const fetchedCategories: Category[] = [
        { id: '1', name: 'Category 1', imageUrl: 'https://via.placeholder.com/50' },
        { id: '2', name: 'Category 2', imageUrl: 'https://via.placeholder.com/50' },
        { id: '3', name: 'Category 3', imageUrl: 'https://via.placeholder.com/50' },
      ];

      setProducts(fetchedProducts);
      setCategories(fetchedCategories);
    } catch (e: any) {
      setError('Failed to load data.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchData();
    setIsRefreshing(false);
  }, [fetchData]);

  // Event handlers
  const handleProductPress = (productId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('ProductDetails', { productId });
  };

  const handleCategoryPress = (categoryId: string) => {
    Haptics.selectionAsync();
    // Navigate to category screen or filter products
    Alert.alert(`Category ${categoryId} pressed`);
  };

  const handleSearch = (text: string) => {
    setSearchTerm(text);
    // Implement search filtering logic here
  };

  const renderProductItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={[styles.productItem, { width: itemWidth }]}
      onPress={() => handleProductPress(item.id)}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.productImage}
        resizeMode="cover"
      />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <TouchableOpacity style={styles.categoryItem} onPress={() => handleCategoryPress(item.id)}>
      <Image source={{ uri: item.imageUrl }} style={styles.categoryImage} />
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  // Render loading state
  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </SafeAreaView>
    );
  }

  // Render error state
  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchData}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Image source={logo} style={styles.logo} resizeMode="contain" />
          <TouchableOpacity onPress={() => Alert.alert('Profile pressed')}>
            <Image source={placeholderImage} style={styles.profileIcon} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <TextInput
            style={styles.searchBar}
            placeholder="Search products..."
            value={searchTerm}
            onChangeText={handleSearch}
            placeholderTextColor="#888"
          />
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Featured Products */}
        <View style={styles.productsSection}>
          <Text style={styles.sectionTitle}>Featured Products</Text>
          <FlatList
            data={products}
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id}
            numColumns={numColumns}
            contentContainerStyle={styles.productList}
          />
        </View>

        {/* Promotions (Example) */}
        <View style={styles.promotionsSection}>
          <Text style={styles.sectionTitle}>Promotions</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.promotionItem}>
              <Image source={placeholderImage} style={styles.promotionImage} />
              <Text style={styles.promotionText}>Special Offer!</Text>
            </View>
            <View style={styles.promotionItem}>
              <Image source={placeholderImage} style={styles.promotionImage} />
              <Text style={styles.promotionText}>Limited Time Deal</Text>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  logo: {
    width: 120,
    height: 40,
  },
  profileIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  searchBarContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchBar: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  categoriesSection: {
    paddingBottom: 24,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryItem: {
    marginRight: 16,
    alignItems: 'center',
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 14,
    color: '#333',
  },
  productsSection: {
    paddingBottom: 24,
  },
  productList: {
    paddingHorizontal: 8,
  },
  productItem: {
    flex: 1,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
  },
  promotionsSection: {
    paddingBottom: 24,
  },
  promotionItem: {
    marginRight: 16,
  },
  promotionImage: {
    width: 200,
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  promotionText: {
    fontSize: 16,
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
