import SearchBar from '@/components/SearchBar';
import React from 'react';
import { SectionList, Text, View } from 'react-native';

const orders = [
    { id: '1', name: 'Spicy Chicken Wings' },
    { id: '2', name: 'Fries' },
    { id: '3', name: 'McFloat' },
];

export default function Orders() {
    return (
        <View style={{ flex: 1, padding: 20 }}>
            <SearchBar />
            
            <Text style={{ fontSize: 24, marginBottom: 20 }}>My Orders</Text>
            
            <SectionList
                sections={[
                    {Text: 'Spicy Chicken Wings', data: orders.filter(order => order.name === 'Spicy Chicken Wings')},
                    {Text: 'Fries',data: orders.filter(order => order.name === 'Fries')},
                    {Text: 'McFloat',data: orders.filter(order => order.name === 'McFloat')},
                ]}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={{ 
                        padding: 4, 
                        borderBottomWidth: 1, 
                        borderBottomColor: '#ccc',
                        backgroundColor: '#f9f9f9'
                    }}>
                        <Text style={{ fontSize: 20 }}>{item.name}</Text>
                    </View>
                )}
                renderSectionHeader={({ section }) => (
                    <Text style={{ 
                        fontSize: 20, 
                        fontWeight: 'bold', 
                        backgroundColor: '#f0f0f0', 
                        padding: 5,
                        marginTop: 10
                    }}>
                        {section.Text}
                    </Text>
                )}
            />
        </View>
    ); 
}