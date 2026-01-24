import { TextInput, View } from "react-native";

export function AdminPanel(){
    return(
        <>
            <View
                style={{
                    position: 'absolute',
                    paddingRight: '550%',
                    transform: 'translateX(5%)',
                    top: 300
                }}
            >
                Enter admin password
                <TextInput
                    style={{
                        borderWidth: 2,
                        borderColor: 'black',
                    }}
                />
            </View>
        </>
    );
}