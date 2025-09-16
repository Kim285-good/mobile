import {Link, useRouter} from 'expo-router';
import {Pressable, Text, View} from 'react-native';

const LoginPage = () => {
    const router = useRouter()
    const handleLogin = () =>{
        router.replace('/home')
    }

    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Pressable onPress={handleLogin}>
                <Text>Login Page</Text>
            </Pressable>

            <Link href="/register" asChild>
              <Text style={{marginTop: 20, color: 'blue'}}>회원가입</Text>
            </Link>
            <Link href="/test">Unstyled Link</Link>
        </View>
    )
}

export default LoginPage;