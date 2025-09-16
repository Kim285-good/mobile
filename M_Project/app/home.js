import {Link, useRouter} from 'expo-router';
import {Pressable, Text, View} from 'react-native';

const HomePage = () => {
    const router = useRouter()
    const handleLogin = () =>{
        router.replace('/home')
    }

    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Pressable onPress={handleLogin}>
                <Text>Home Page</Text>
            </Pressable>
        </View>
    )
}

export default HomePage;