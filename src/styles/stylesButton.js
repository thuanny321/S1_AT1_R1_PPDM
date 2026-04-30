import { StyleSheet } from "react-native";

export const stylesButton = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    button: {
        justifyContent: "center",
        alignItems: "center",
        width: 200,
        height: 60,
        borderRadius: 30,
        borderWidth: 0.2,
        borderColor: "#eee",
        borderBottomWidth: 8,
        marginVertical: 10, // marginTop e marginBottom
        shadowOffset: { width: 0, height: 3 }, // deslocamento width: direia ou esquerda, heigth: cima ou baixo
        shadowOpacity: 0.5, // tranparencia 
        shadowRadius: 3, // desfoque da sombra
        elevation: 5 // sombra no android
    },

    danger: {
        backgroundColor: "#f44336",
        borderColor: "#c4211d",
        shadowColor: "#1c5da6"
    },

    info: {
        backgroundColor: "#2196f3",
        borderColor: "#0e3860",
        shadowColor: "#000"
    },

    success: {
        backgroundColor: "#4caf50",
        borderColor: "#2c6e3c",
        shadowColor: "2c6e3c"
    }
});