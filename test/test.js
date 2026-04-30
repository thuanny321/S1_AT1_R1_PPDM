// import { useState } from 'react';
// import { StatusBar } from 'expo-status-bar';
// import { Text, View, Button, TouchableHighlight, TouchableWithoutFeedback } from 'react-native';
// import { stylesButton, stylesText } from "./src/styles/stylesButton.js"
// import ButtonComponent from './src/components/Buttons.js';
// import { TextInput } from 'react-native-web';


// export default function App() {
//     // Hook -> função especial, neste caso o useState é para utilizar o recurso de ESTADO.
//     // useState -> serve para armazenar um valor que pode ser alterado e atualizado na tela automaticamente
//     // useState é uma caixinha, que nesse momento esta armazenado 0.
//     // count é o valor, é o valor que tem dentro da caixainha
//     // setCount é a forma de trocar o valor, é a função que iremos utilizar para alterar o valor do "count"
//     const [count, setCount] = useState(0);
//     const [nome, setNome] = useState("");


//     const btn = () => {
//         alert("Você chamou a função!")
//     }

//     const limiteContador = () => {
//         if (count => 28) {
//             alert("Você atingiu o limite")
//         } else {
//             setCount(count + 1)
//         }
//     }

//     return (
//         <View style={stylesButton.container}>

//             <Text>{count}</Text>
//             <Button title="Aumentar Contador" color="#367ff1" onPress={limiteContador}></Button>
//             <Text>{nome}</Text>
//             <TextInput placeholder='Digite o seu nome' value={nome} onChangeText={(value) => setNome(value)}></TextInput>



//             <Text>Open up App.js to start working on your app!</Text>
//             <Button title="Click" color="#f194ff" onPress={() => alert("Você apertou o botão!")} />
//             <Button title="Click" color="#367ff1" onPress={btn} />
//             <TouchableWithoutFeedback style={stylesButton.button} onPress={() => alert("Você pressionou o botão Touchable")}>
//                 <Text>Salvar</Text>
//             </TouchableWithoutFeedback>
//             <TouchableHighlight style={stylesButton.button} underlayColor="red">
//                 <Text>Info</Text>
//             </TouchableHighlight>
//             <ButtonComponent />
//             <StatusBar style="auto" />
//         </View>
//     );
// }

//---------------------------------------------------------------------------------------------


// import React, { useState } from 'react';
// import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
// import { ImageBackground } from 'react-native-web';

// export default function App() {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');

//     const handleLogin = () => {

//         if (!email || !password) {
//             Alert.alert("Erro", "Por favor, preencha todos os campos.");
//         } else if (email === 'admin' && password === '1234') {
//             Alert.alert("Sucesso", "Login realizado com sucesso!");
//         } else {
//             Alert.alert("Erro", "Usuário ou senha inválidos.");
//         }
//     };

//     return (
//         <View style={styles.container}>
//             <ImageBackground source={require("./src/img/85d9acb63d0f16e326fc7636df389a33.jpg")} style={styles.img}>
//                 <View style={styles.card}>
//                     <Text style={styles.title}>Bem-vindo!</Text>

//                     <Text style={styles.label}>E-mail ou Usuário</Text>
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Digite seu e-mail"
//                         value={email}
//                         onChangeText={setEmail}
//                     />

//                     <Text style={styles.label}>Senha</Text>
//                     <TextInput
//                         style={styles.input}
//                         placeholder="Digite sua senha"
//                         secureTextEntry={true}
//                         value={password}
//                         onChangeText={setPassword}
//                     />

//                     <TouchableOpacity style={styles.button} onPress={handleLogin}>
//                         <Text style={styles.buttonText}>Entrar</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity>
//                         <Text style={styles.linkText}>Esqueceu a senha?</Text>
//                     </TouchableOpacity>
//                 </View>
//             </ImageBackground>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#6C63FF',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },

//     img: {
//         height: 100,
//         while: 100,
//     },

//     card: {
//         width: '85%',
//         //backgroundColor: "#F3F3F3fff",
//         backgroundColor: 'rgba(120, 82, 147, 0.57)',
//         borderRadius: 20,
//         padding: 30,
//         elevation: 5,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.2,
//         shadowRadius: 4,
//     },
//     title: {
//         fontSize: 26,
//         fontWeight: 'bold',
//         color: '#333',
//         marginBottom: 20,
//         textAlign: 'center',
//     },
//     label: {
//         fontSize: 14,
//         color: '#666',
//         marginBottom: 5,
//     },
//     input: {
//         backgroundColor: '#F3F3F3',
//         borderRadius: 10,
//         padding: 15,
//         marginBottom: 15,
//         fontSize: 16,
//     },
//     button: {
//         backgroundColor: '#FF6584',
//         borderRadius: 10,
//         padding: 15,
//         alignItems: 'center',
//         marginTop: 10,
//     },
//     buttonText: {
//         color: '#FFF',
//         fontSize: 18,
//         fontWeight: 'bold',
//     },
//     linkText: {
//         color: '#6C63FF',
//         textAlign: 'center',
//         marginTop: 20,
//         fontSize: 14,
//     },
// });
