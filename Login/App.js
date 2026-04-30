
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { ImageBackground } from 'react-native-web';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {

    if (!email || !password) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
    } else if (email === 'admin' && password === '1234') {
      Alert.alert("Sucesso", "Login realizado com sucesso!");
    } else {
      Alert.alert("Erro", "Usuário ou senha inválidos.");
    }
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={require("./src/img/85d9acb63d0f16e326fc7636df389a33.jpg")} style={styles.img}>
        <View style={styles.card}>
          <Text style={styles.title}>Bem-vindo!</Text>

          <Text style={styles.label}>E-mail ou Usuário</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.linkText}>Esqueceu a senha?</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  img: {
    height: 100,
    while: 100,
  },

  card: {
    width: '85%',
    //backgroundColor: "#F3F3F3fff",
    backgroundColor: 'rgba(120, 82, 147, 0.57)',
    borderRadius: 20,
    padding: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },

  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },

  input: {
    backgroundColor: '#F3F3F3',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#FF6584',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  linkText: {
    color: '#6C63FF',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 14,
  },
});
