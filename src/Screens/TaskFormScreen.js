import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { ref, set} from 'firebase/database';
import {database} from '../../FirebaseConfig';
export default function TaskDForm(){
    const [task, setTask] = React.useState({id: '', titulo: '', descripcion: '', fechaEntrega: ''});

    const handlChangText = (name, value)=>{
        setTask({...task, [name]: value});
    }

    const handleSaveTask = async()=>{
      try{
        await set(ref(database, 'task/'+ task.id),task);
        console.log("Task saved sucessfully");
      } catch (error){
        console.error("Error saving task: ", error)
      }
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Nueva tarea</Text>
            <View style={styles.inputContainer}>
                <Text style={styles.text}>Id:</Text>
                <TextInput
                          onChangeText={value=>handlChangText('id', value)}
                          style={styles.input}
                />
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.text}>Titulo:</Text>
                <TextInput
                          onChangeText={value=>handlChangText('titulo', value)}
                          style={styles.input}
                />
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.text}>Descripcion:</Text>
                <TextInput     
                          onChangeText={value=>handlChangText('descripcion', value)}
                          style={styles.input}
                />
            </View>
            <View style={styles.inputContainer}>
                <Text style={styles.text}>Fecha de entrega:</Text>
                <TextInput     
                          onChangeText={value=>handlChangText('fechaEntrega', value)}
                          style={styles.input}
                />
            </View>
            <TouchableOpacity
                    style={styles.button}
                   onPress={handleSaveTask}
                  >
                    <Text style={{color:"white"}}>Guardar</Text>
                  </TouchableOpacity>
        </View>
    )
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
  },
  text: {
    fontSize:20,
    fontWeight: "bold",
  }
});
