import React from 'react';
import { StyleSheet, Text, View, Image , FlatList } from 'react-native';
import Cards from '../data/Cards.json';
import CardItems from './CardItems';
import { TextInput } from 'react-native';
import { useState } from 'react';

export default function ListItems() {

    const [SearchInput , setSearchInput] = useState('');

    const renderItem = ({item}) => (
        <CardItems
            title={item.title}
            description={item.description}
            image={item.image}
        />
    );

    const filteredCards = Cards.filter(item => 
        item.title.toLowerCase().includes(SearchInput.toLowerCase())
    )

    return (
        <View style={styles.container}>
                <Text style={{ fontSize: 24, fontWeight: 'bold' }}>List of Cards</Text>
                <TextInput 
                    placeholder="Search..." 
                    style={{ height: 30, borderColor: 'gray', borderWidth: 1, marginTop: 5, paddingHorizontal: 10, width: '90%' }}
                    onChangeText={setSearchInput} 
                />
            
            <FlatList
                data={filteredCards}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 16 }}
                showsVerticalScrollIndicator={false}
                />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#222',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 10,
    paddingHorizontal: 10,
    width: '90%',
    backgroundColor: '#fff',
  },
  listContent: {
    padding: 16,
    width: '100%',
  },
});