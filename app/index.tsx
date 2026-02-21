import SearchBar from '@/components/SearchBar';
import { useRouter } from 'expo-router';
import { Button, Image, Text, View } from 'react-native';

export default function HomeScreen() {
    const router = useRouter();

    return (
            <View style={{flex:1, padding:20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#858d8a'}}>
            <SearchBar />
            <Text> -- Hello, this is my HomeScreen -- </Text>
            <Text> -- Welcome to React Native! --</Text>

            <Button 
            title="Go to Orders" onPress={() => {
                    router.push('/orders');
            }} />

            <Image style={{width: 500, height: 100, marginTop: 30}}
            source={{uri: 'https://static.webdatarocks.com/uploads/2024/11/27123109/React-Native-0.76-update-article-1536x864.png'}} 
            />

        </View>
        
    );
}