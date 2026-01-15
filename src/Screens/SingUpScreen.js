import { StatusBar } from 'expo-status-bar'; 
import { StyleSheet, Text, View, TextInput, Image, ToastAndroid, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { auth } from '../../FirebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function SingUpScreen(){
  const [nombre, setNombre] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigation = useNavigation();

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

  const singUp = async () => {
    try{
      const user = await createUserWithEmailAndPassword(auth, nombre, password);
      console.log(user);
      navigation.navigate('Login');
    } 
    catch(error){
      console.log(error);
      ToastAndroid.show("Error al registrar el usuario", ToastAndroid.SHORT);
    }
  };

  const registrarUsuario = async () => {
    if(validarDatos()){
      await singUp();
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/imagen.png")} style={styles.image}/>
      <Text style={styles.title}>Sign Up</Text>

      <View style={styles.inputContainer}>
        <Image source={require("../../assets/user.png")} style={{width:24, height:24, marginRight:10}} />
        <TextInput
          placeholder="Correo"
          onChangeText={setNombre}
          value={nombre}
          style={styles.input}
        />
      </View>

      <View style={styles.inputContainer}>
        <Image source={require("../../assets/candado.png")} style={{width:24, height:24, marginRight:10}} />
        <TextInput
          placeholder="Contraseña"
          secureTextEntry
          onChangeText={setPassword}
          value={password}
          style={styles.input}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={registrarUsuario}
      >
        <Text style={{color:"white"}}>Registrarse</Text>
      </TouchableOpacity>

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
  image:{
    width:100, 
    height:100,
    marginBottom:90
  },
  title:{
    fontSize:30,
    fontWeight: "bold",
    marginBottom: 20
  },
  inputContainer:{
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    height: 50,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20
  },
  button: {
    borderRadius: 8,
    backgroundColor: '#1F4EEBFF',
    padding: 10,
    margin: 10,
    width: '50%',
    alignItems: 'center'
  }
});
