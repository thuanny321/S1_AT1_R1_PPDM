import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ImageBackground } from "react-native";

export default function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {

        if (!email || !password) {
            Alert.alert("Erro, Por favor precha todos os campos.");
        } else if (email === 'Thuanny@b' && password === '1234') {
            Alert.alert("Login realizado com sucesso!");
        } else {
            Alert.alert("Usuaio ou senha inválidos!");
        }
    };

    return (
        <View style={styles.container}>
            <ImageBackground source={require("./src/img/85d9acb63d0f16e326fc7636df389a33.jpg")} style={styles.img}>
                <Text style={styles.title}>Bem-Vindos</Text>
                <View style={styles.card}>

                    <Text styles={styles.label}>E-mail ou Usuário</Text>
                    <TextInput style={styles.input}
                        placeholder="E-mail"
                        value={email}
                        onChangeText={setEmail} />

                    <Text styles={styles.label}>Senha</Text>
                    <TextInput style={styles.input}
                        placeholder="Senha"
                        secureTextEntry={true}
                        value={password}
                        onChangeText={setPassword} />

                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.linkText}>Esqueceu a senha?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.buttonText}>Sign in</Text>
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 4,
        backgroundColor: 'rgba(101, 110, 212, 0.21)',
    },


    card: {
        width: '75%',
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'rgba(88, 6, 146, 0.39)',
        borderRadius: 45,
        padding: 54,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.9,
        shadowRadius: 10,
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: '#000',
        marginBottom: 5,
        textAlign: 'center',
        marginBottom: 30
    },

    label: {
        fontSize: 10,
        color: '#666',
        marginBottom: 5,
    },

    img: {
        height: 750,
        width: 400,
        justifyContent: "center",
        alignItems: "center"
    },


    input: {
        backgroundColor: "blue",
        borderRadius: 10,
        padding: 16,
        marginBottom: 5,
        fontSize: 15,
    },

    button: {
        backgroundColor: '#FF6584',
        borderRadius: 50,
        padding: 13,
        alignItems: 'center',
        marginTop: 14,

    },

    buttonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },

    linkText: {
        color: '#6C63FF',
        textAlign: 'center',
        marginTop: 0,
        fontSize: 12,
    },



})