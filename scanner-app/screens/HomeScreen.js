import React, { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
} from 'react-native';

export default function HomeScreen() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
const [company, setCompany] = useState('');  // selected company

useEffect(() => {
  fetch(`http://192.168.10.106:5000/api/inventory${company ? `?company=${company}` : ''}`)
    .then(res => res.json())
    .then(data => setItems(data))
    .catch(error => console.error('Error fetching items:', error));
}, [company]); // re-fetch whenever company changes


  const filteredItems = items.filter(item =>
    item.item_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.barcode?.includes(searchTerm)
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemName}>{item.item_name}</Text>
      <Text>Barcode: {item.barcode}</Text>
      <Text>Type: {item.asset_type}</Text>
      <Text>Condition: {item.item_condition}</Text>
      <Text>Status: {item.status}</Text>
      {item.location && <Text>Location: {item.location}</Text>}
      {item.value && <Text>Value: ${item.value}</Text>}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventory</Text>
      <Picker
  selectedValue={company}
  onValueChange={(value) => setCompany(value)}
  style={styles.picker}
>
  <Picker.Item label="All Companies" value="" />
  <Picker.Item label="SpiritTech" value="SpiritTech" />
  <Picker.Item label="Experience" value="Experience" />
</Picker>

      <TextInput
        style={styles.input}
        placeholder="Search by name or barcode"
        placeholderTextColor="#ccc"
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  picker: {
  color: 'white',
  marginBottom: 15,
  backgroundColor: '#2c2c2c'
},

  container: {
    padding: 20,
    backgroundColor: '#1a1a1a',
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 10,
    color: 'white'
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
    color: 'white'
  },
  card: {
    backgroundColor: '#2c2c2c',
    padding: 12,
    marginBottom: 10,
    borderRadius: 6
  },
  itemName: {
    fontSize: 18,
    fontWeight: '500',
    color: 'white'
  }
});
