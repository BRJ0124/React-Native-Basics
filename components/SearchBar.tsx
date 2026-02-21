import { StyleSheet, Text, View } from 'react-native';

export default function SearchBar() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Search Bar</Text>
        </View>
    )
}

const styles = StyleSheet.create ({
    container: {
        padding: 10,
        backgroundColor: '#eee',
        borderRadius: 5,
        margin: 10,
    },
    text: {
        fontSize: 16,
        color: '#333',
    },
})