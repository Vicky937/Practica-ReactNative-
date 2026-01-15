import { use, useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SpeedDial, Stack, Skeleton } from '@rneui/themed';
import { database } from '../../FirebaseConfig';
import {ref, onValue, remove} from 'firebase/database'
import { useNavigation } from '@react-navigation/native';

export default function DetalleTareaScreen({route}) {

  
  const { task } = route.params;   
  const [taskDetails, setTaskDetails]= useState ({id: '', titulo: '', descripcion: '', fechaEntrega:''});
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const [open, setOpen] = useState(false);

  useEffect(()=>{
    const myDataRef = ref(database, 'task/' + task.id);
    const unsubscribe = onValue(myDataRef, (snapshot) =>{
      const data = snapshot.val();
      setTaskDetails(data);
      setLoading(false);
    }, error =>{
      console.error('Error fetching tasks from Firebase: ', error);
    });
    return ()=> unsubscribe();
  }, []);

  const handleDeleteTask = async () =>{
    try{
      const myDataRef = ref(database,'task/' + task.id);
      await remove(myDataRef);
      console.log('Item deleted successfully!');
      navigation.goBack();
    } catch (error){
      console.error('Error deleting item:', error);
    }
  }

  return (
    <View style={styles.container}>
      {loading &&
        <Stack column aling="center" spacing={4}>
          <Skeleton width={120} height={40}/>
          <Skeleton width={120} height={40}/>
          <Skeleton width={120} height={40}/>
        </Stack>
      }
      {!loading && taskDetails && <>
      
      <Text style={styles.title}>Detalle de la tarea</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Titulo:</Text>
        <Text style={styles.value}>{taskDetails.titulo}</Text>

        <Text style={styles.label}>Descripción:</Text>
        <Text style={styles.value}>{taskDetails.descripcion}</Text>

        <Text style={styles.label}>Fecha de entrega:</Text>
        <Text style={styles.value}>{taskDetails.fechaEntrega}</Text>
      </View>
      <SpeedDial
      isOpen={open}
      icon={{name: 'edit', color:'#fff'}}
      openIcon={{name: 'close', color: '#fff'}}
      onOpen={()=>setOpen(!open)}
      onClose={()=> setOpen(!open)}
      >
        <SpeedDial.Action
          icon={{name:'update', color:'#fff'}}
          title="Actualizar"
          onPress={()=>navigation.navigate('UpdateTask', {task: taskDetails})}
        />
        <SpeedDial.Action
          icon={{name:'delete', color:'#fff'}}
          title="Eliminar"
          onPress={handleDeleteTask}
        />
      </SpeedDial>
      </>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    padding: 15,
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
  }
});
