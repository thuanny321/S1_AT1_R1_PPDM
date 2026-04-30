import { View, Text, TouchableOpacity, Pressable } from "react-native"
import { stylesButton } from "../styles/stylesButton.js"

export default function ButtonComponent() {
    return (
        <View style={{ flexDirection: "row", gap: 5 }}>
            <TouchableOpacity style={[stylesButton.button, stylesButton.danger]} activeOpacity={0.6}>
                <Text>Danger</Text>
            </TouchableOpacity>
            <Pressable
                onPress={() => console.log("")} // quando toca no botão
                onLongPress={() => console.log("")} // quando mantem pressionado
                onPressIn={() => console.log("")} // quando começa o toque 
                onPressOut={() => console.log("")} // quando solta
                style={[stylesButton.button, stylesButton.success]}
            >
                <Text>Success</Text>
            </Pressable>
        </View>
    )
}

