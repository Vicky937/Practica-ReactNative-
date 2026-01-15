import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function HomeScreen() {
  const [cursos, setCursos] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('http://10.12.183.45:3000/cursos');
      const data = await response.json();
      console.log(data);
      setCursos(data);
    };
    fetchData();
  }, []);

  const CursoItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('ListStudents', { curso: item })}
    >
      <Text style={{ fontWeight: 'bold' }}>{item.nombre}</Text>
      <Text>{item.descripcion}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de cursos</Text>
      {cursos.length === 0 ? (
        <Text>No hay cursos disponibles.</Text>
      ) : (
        <FlatList
          data={cursos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <CursoItem item={item} />}
        />
      )}
    </View>
  );
}

export default HomeScreen;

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
