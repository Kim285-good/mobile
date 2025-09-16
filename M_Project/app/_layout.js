import { Stack, useRouter } from "expo-router";
import {Button} from "react-native";

const StackLayout = () => {
    const router = useRouter();
    return (
        <Stack>
            <Stack.Screen name="index"/>
            <Stack.Screen name="register" options={{
                headerTitle: '회원가입',
                headerRight: () => <Button title="register" onPress={() => router.push('/modal')}></Button>
            }}/>
        </Stack>
    )
}

export default StackLayout;