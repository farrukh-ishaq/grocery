import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, TextInput, FlatList, ActivityIndicator, Keyboard, TouchableWithoutFeedback, Platform, KeyboardAvoidingView, Alert, Vibration,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '@/types/navigation';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

interface SearchScreenProps {}

interface SearchSuggestion {
  id: string;
  term: string;
}

const SearchScreen: React.FC<SearchScreenProps> = () => {
  const navigation = useNavigation<RootStackScreenProps<'Search'>['navigation']>();
  const [searchText, setSearchText] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]); // Replace 'any' with your product type
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [searchSuggestions, setSearchSuggestions] = useState<SearchSuggestion[]>([]);
  const insets = useSafeAreaInsets();

  const loadSearchHistory = useCallback(async () => {
    try {
      const history = await AsyncStorage.getItem('searchHistory');
      if (history) {
        setSearchHistory(JSON.parse(history));
      }
    } catch (error) {
      console.error('Failed to load search history', error);
    }
  }, []);

  const saveSearchHistory = async (history: string[]) => {
    try {
      await AsyncStorage.setItem('searchHistory', JSON.stringify(history));
    } catch (error) {
      console.error('Failed to save search history', error);
    }
  };

  useEffect(() => {
    loadSearchHistory();
  }, [loadSearchHistory]);

  const handleSearch = async () => {
    if (!searchText.trim()) {
      Alert.alert('Please enter a search term.');
      return;
    }

    setIsLoading(true);
    Keyboard.dismiss();

    // Simulate API call (replace with your actual API endpoint)
    setTimeout(() => {
      const fakeResults = Array.from({ length: 5 }, (_, i) => ({
        id: String(i),
        name: `Product ${i + 1} matching "${searchText}"`,
        description: 'This is a sample product description.',
        price: (Math.random() * 100).toFixed(2),
      }));

      setSearchResults(fakeResults);
      setIsLoading(false);

      // Update search history
      const newHistory = [searchText, ...searchHistory.filter((item) => item !== searchText)].slice(0, 5);
      setSearchHistory(newHistory);
      saveSearchHistory(newHistory);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }, 1500);
  };

  const handleSuggestionPress = (suggestion: string) => {
    setSearchText(suggestion);
    handleSearch();
  };

  const handleRecentSearchPress = (term: string) => {
    setSearchText(term);
    handleSearch();
  };

  const clearSearchHistory = async () => {
    Alert.alert(
      'Clear Search History',
      'Are you sure you want to clear your search history?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('searchHistory');
              setSearchHistory([]);
              Vibration.vibrate();
            } catch (error) {
              console.error('Failed to clear search history', error);
            }
          },
          style: 'destructive',
        },
      ],
      { cancelable: false }
    );
  };

  const renderSearchResultItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => {
        navigation.navigate('ProductDetails', { productId: item.id }); // Replace 'ProductDetails' with your actual route
      }}
    >
      <Text style={styles.resultTitle}>{item.name}</Text>
      <Text style={styles.resultDescription}>{item.description}</Text>
      <Text style={styles.resultPrice}>${item.price}</Text>
    </TouchableOpacity>
  );

  const handleTextChange = (text: string) => {
    setSearchText(text);

    // Simulate fetching search suggestions (replace with your actual API endpoint)
    const suggestions: SearchSuggestion[] = [
      { id: '1', term: text + ' shoes' },
      { id: '2', term: text + ' shirt' },
      { id: '3', term: text + ' accessories' },
    ].filter(s => s.term.includes(text) && text.length > 0);

    setSearchSuggestions(suggestions);
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
            <View style={styles.searchBarContainer}>
              <TextInput
                style={styles.searchBar}
                placeholder="Search for products"
                value={searchText}
                onChangeText={handleTextChange}
                returnKeyType="search"
                onSubmitEditing={handleSearch}
                clearButtonMode="while-editing"
              />
              <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
                <Ionicons name="search" size={24} color="white" />
              </TouchableOpacity>
            </View>

            {searchSuggestions.length > 0 && (
              <View style={styles.suggestionsContainer}>
                {searchSuggestions.map((suggestion) => (
                  <TouchableOpacity
                    key={suggestion.id}
                    style={styles.suggestionItem}
                    onPress={() => handleSuggestionPress(suggestion.term)}
                  >
                    <Text>{suggestion.term}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {isLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#007bff" />
                <Text>Searching...</Text>
              </View>
            ) : searchResults.length > 0 ? (
              <FlatList
                data={searchResults}
                renderItem={renderSearchResultItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.resultsList}
              />
            ) : (
              <ScrollView contentContainerStyle={styles.contentContainer}>
                {searchHistory.length > 0 && (
                  <View style={styles.historyContainer}>
                    <View style={styles.historyHeader}>
                      <Text style={styles.historyTitle}>Recent Searches</Text>
                      <TouchableOpacity onPress={clearSearchHistory}>
                        <Text style={styles.clearHistory}>Clear</Text>
                      </TouchableOpacity>
                    </View>
                    {searchHistory.map((term, index) => (
                      <TouchableOpacity
                        key={index}
                        style={styles.historyItem}
                        onPress={() => handleRecentSearchPress(term)}
                      >
                        <Text>{term}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
                <Text style={styles.emptyMessage}>No search results yet. Start searching!</Text>
              </ScrollView>
            )}
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    margin: 10,
    paddingHorizontal: 10,
  },
  searchBar: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultsList: {
    padding: 10,
  },
  resultItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  resultPrice: {
    fontSize: 16,
    color: '#007bff',
    marginTop: 5,
  },
  historyContainer: {
    width: '100%',
    padding: 10,
    marginTop: 20,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearHistory: {
    color: '#007bff',
  },
  historyItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  emptyMessage: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
  suggestionsContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  suggestionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default SearchScreen;
