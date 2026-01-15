import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Image } from 'react-native';
import React from 'react';
import { Link, useNavigation } from '@react-navigation/native';
import { auth } from '../../FirebaseConfig';
import {singInWithEmailAndPassword} from 'firebase/auth'
import { signInWithEmailAndPassword } from 'firebase/auth/cordova';
export default function LoginScreen() {
  const [nombre, setNombre] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigation = useNavigation()


  const validarAcceso = async () => {
    if (!validarDatos())return
    try {
      const usuario = await signInWithEmailAndPassword(auth, nombre, password)
      navigation.navigate('Home')
    } catch(error){
      ToastAndroid.show("Error al iniciar sesion", ToastAndroid.SHORT);
      console.log("Error al inicir sesion", error)
    }
  }

  const validarDatos = () => {
      if(nombre.trim() === "" || password.trim() === ""){
        ToastAndroid.show("Todos los campos son obligatorios", ToastAndroid.SHORT);
        return false;
      }
  
      if(password.trim().length < 6){
        ToastAndroid.show("La contraseña debe tener al menos 6 caracteres", ToastAndroid.SHORT);
        return false;
      }
  
      return true;
    };

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/imagen.png")} style={styles.image} />
      <Text style={styles.title}>Login</Text>

      <View style={styles.inputContainer}>
        <Image source={require("../../assets/user.png")} style={{ width: 24, height: 24, marginRight: 10 }} />
        <TextInput
          placeholder="Usuario"
          onChangeText={setNombre}
          value={nombre}
          style={styles.input}
        />
      </View>

      <View style={styles.inputContainer}>
        <Image source={require("../../assets/candado.png")} style={{ width: 24, height: 24, marginRight: 10 }} />
        <TextInput
          placeholder="Contraseña"
          secureTextEntry
          onChangeText={setPassword}
          value={password}
          style={styles.input}
        />
      </View>

      <Button title="Entrar" onPress={validarAcceso} />
      <Text
        style={{ marginTop: 20, color: "blue", textDecorationLine: "underline" }}
        onPress={() => navigation.navigate('SingUp')}
      >
        Registrarse
      </Text>

      <StatusBar style="auto" />
    </View>
  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 90

  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 50,
    backgroundColor: "f1f1f1",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20
  }

});