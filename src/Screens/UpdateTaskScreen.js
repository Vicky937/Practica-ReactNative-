import {useState} from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { Input, Button, Icon } from '@rneui/themed'
import {ref, update} from "firebase/database"
import { database } from '../../FirebaseConfig'
import Constants from 'expo-constants'


export default function UpdateTaskScreen({route}) {
    const [task, setTask] = useState(route.params.task);
    const navigation = useNavigation();

    const handleChangeText = (name, value)=>{
        setTask({...task, [name]: value});
    }

    const handleSaveTask = async () =>{
        try{
            await update(ref(database, 'task/' + task.id), task);
            console.log("Task saved successfully");
            navigation.goBack();
        } catch (error){
            console.error("Error saving task: ", error);
        }
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Actualizar Tarea</Text>
            <Input
            placeholder='Titulo'
            value={task.titulo}
            onChangeText={value => handleChangeText('titulo', value)}
            />
             <Input
            placeholder='Descripcion'
            value={task.descripcion}
            onChangeText={value => handleChangeText('descripcion', value)}
            />
             <Input
            placeholder='Fecha Entrega'
            value={task.fechaEntrega}
            onChangeText={value => handleChangeText('fechaEntrega', value)}
            />
            <Button 
            radius={"sm"}
            type='solid'
            onPress={handleSaveTask}>
                Guardar
                <Icon name="save" color="white"/>
            </Button>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
});
