import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image, FlatList, RefreshControl, TextInput, Dimensions, Platform, ActivityIndicator, HapticFeedback,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '@/types/navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome } from '@expo/vector-icons'; // Ensure you have expo-vector-icons installed
import { useFocusEffect } from '@react-navigation/native';

// Import assets (if needed)
import logo from '../../assets/images/logo.png'; // Example image import

// Define a product type (replace with your actual product type)
interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  description: string;
}

interface CategoryScreenProps {
  // route: { params: { categoryId: string } }; // If you're passing categoryId via route params
}

const numColumns = 2; // For grid view

export const CategoryScreen: React.FC<CategoryScreenProps> = () => {
  const navigation = useNavigation<RootStackScreenProps<'Category'>['navigation']>();
  const insets = useSafeAreaInsets();

  // State variables
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [isGridView, setIsGridView] = useState(true); // Toggle between grid and list view
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // Mock category ID (replace with actual category ID from route params)
  const categoryId = '123';

  // Function to fetch products (replace with your actual API call)
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay

      const mockProducts: Product[] = [
        { id: '1', name: 'Product A', imageUrl: 'https://via.placeholder.com/150', price: 20, description: 'Description A' },
        { id: '2', name: 'Product B', imageUrl: 'https://via.placeholder.com/150', price: 30, description: 'Description B' },
        { id: '3', name: 'Product C', imageUrl: 'https://via.placeholder.com/150', price: 15, description: 'Description C' },
        { id: '4', name: 'Product D', imageUrl: 'https://via.placeholder.com/150', price: 25, description: 'Description D' },
        { id: '5', name: 'Product E', imageUrl: 'https://via.placeholder.com/150', price: 40, description: 'Description E' },
        { id: '6', name: 'Product F', imageUrl: 'https://via.placeholder.com/150', price: 10, description: 'Description F' },
      ];

      setProducts(mockProducts);
      setFilteredProducts(mockProducts); // Initialize filtered products
    } catch (e: any) {
      setError(e.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // useEffect to fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Refresh control handler
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts().finally(() => setRefreshing(false));
  }, []);

  // Function to handle product selection
  const handleProductPress = (productId: string) => {
    HapticFeedback.trigger('impactLight', { enableVibrateFallback: true });
    navigation.navigate('ProductDetail', { productId });
  };

  // Function to toggle between grid and list view
  const toggleView = () => {
    HapticFeedback.trigger('impactLight', { enableVibrateFallback: true });
    setIsGridView(!isGridView);
  };

  // Function to handle sorting
  const handleSort = (sortOption: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc') => {
    HapticFeedback.trigger('impactLight', { enableVibrateFallback: true });
    setSortBy(sortOption);

    let sortedProducts = [...filteredProducts]; // Sort filtered products

    switch (sortOption) {
      case 'price_asc':
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name_asc':
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name_desc':
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    setFilteredProducts(sortedProducts);
  };

  // Function to handle search
  const handleSearch = (text: string) => {
    setSearchTerm(text);
    const searchText = text.toLowerCase();
    const newFilteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(searchText)
    );
    setFilteredProducts(newFilteredProducts);
  };

  // Render item for FlatList (Grid View)
  const renderGridItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={() => handleProductPress(item.id)}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.gridImage} />
      <Text style={styles.gridItemName}>{item.name}</Text>
      <Text style={styles.gridItemPrice}>${item.price.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  // Render item for FlatList (List View)
  const renderListItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => handleProductPress(item.id)}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.listImage} />
      <View style={styles.listItemDetails}>
        <Text style={styles.listItemName}>{item.name}</Text>
        <Text style={styles.listItemDescription}>{item.description}</Text>
        <Text style={styles.listItemPrice}>${item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Category</Text>
        <Image source={logo} style={styles.logo} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search products..."
          value={searchTerm}
          onChangeText={handleSearch}
        />
        <Ionicons name="search" size={20} color="gray" style={styles.searchIcon} />
      </View>

      {/* Filter and Sort Options */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.optionButton} onPress={toggleView}>
          <Ionicons name={isGridView ? "list" : "grid"} size={24} color="black" />
          <Text style={styles.optionText}>{isGridView ? 'List View' : 'Grid View'}</Text>
        </TouchableOpacity>

        <View style={styles.sortContainer}>
          <Text style={styles.sortLabel}>Sort by:</Text>
          <TouchableOpacity style={styles.sortButton} onPress={() => handleSort('price_asc')}>
            <Text style={styles.sortText}>Price (Low to High)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortButton} onPress={() => handleSort('price_desc')}>
            <Text style={styles.sortText}>Price (High to Low)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortButton} onPress={() => handleSort('name_asc')}>
            <Text style={styles.sortText}>Name (A-Z)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sortButton} onPress={() => handleSort('name_desc')}>
            <Text style={styles.sortText}>Name (Z-A)</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Product List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchProducts}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={isGridView ? renderGridItem : renderListItem}
          numColumns={isGridView ? numColumns : 1}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          key={isGridView ? 'grid' : 'list'} // Important for re-rendering when view changes
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  logo: {
    width: 30,
    height: 30,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  searchBar: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    marginLeft: 8,
  },
  listContainer: {
    paddingHorizontal: 8,
  },
  gridItem: {
    flex: 1,
    margin: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  gridImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  gridItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  gridItemPrice: {
    fontSize: 14,
    color: 'gray',
  },
  listItem: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 16,
  },
  listImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 16,
  },
  listItemDetails: {
    flex: 1,
  },
  listItemName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listItemDescription: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 4,
  },
  listItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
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
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
  },
  sortContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  sortLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  sortButton: {
    paddingVertical: 5,
  },
  sortText: {
    fontSize: 14,
    color: 'blue',
  },
});

export default CategoryScreen;
