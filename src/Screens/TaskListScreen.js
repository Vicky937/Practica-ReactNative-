import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { onValue, ref } from 'firebase/database';
import { database } from '../../FirebaseConfig';
import { FAB, Skeleton, LinearGradient } from '@rneui/themed'

export default function TaskListScreen() {

  const [tareas, setTareas] = useState([]);
  const [loanding, setLoanding] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const myDataRef = ref(database, 'task'); 

    const unsuscribe = onValue(myDataRef, (snapshot) => {
      const data = snapshot.val();

      const tasksArray = data
        ? Object.keys(data).map(key => ({ id: key, ...data[key] }))
        : [];

      setTareas(tasksArray);
      setLoanding(false);
    },
      error => {
        console.error("Error fetching tasks from Firebase", error);
      });

    return () => unsuscribe();
  }, []);


  const TareaItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('DetalleTarea', { task: item })}
    >
      <Text style={{ fontWeight: 'bold' }}>{item.titulo}</Text>
      <Text>{item.descripcion}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loanding &&
        <View row align="center" spacing={4}>
          <Skeleton animation='pulse' width={80} height={40} />
          <Skeleton
            LinearGradientComponent={LinearGradient}
            animation='wave'
            width={80}
            height={40} />
          <Skeleton animation='none' width={80} height={40}></Skeleton>
        </View>
      }
      {!loanding && <>
        <Text style={styles.title}>Lista de tareas</Text>
        {tareas.length === 0 ? (
          <Text>No hay tareas disponibles</Text>
        ) : (
          <FlatList
            data={tareas}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <TareaItem item={item} />}
          />
        )}
        <FAB
          visible={true}
          placement='right'
          icon={{ name: 'add', color: 'white' }}
          color='blue'
          onPress={() => navigation.navigate('TaskForm')}
        />
      </>}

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
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginVertical: 5,
  },
});
