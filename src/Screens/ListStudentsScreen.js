import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { ListItem, Button } from '@rneui/themed';


export default function ListStudentsScreen({ route }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseStudents = await fetch('http://10.12.183.45:3000/students');
        const _students = await responseStudents.json();

        const responseMatriculas = await fetch('http://10.12.183.45:3000/matriculas');
        const _matriculas = await responseMatriculas.json();

        const idCurso = Number(route.params.curso.id); 
        const idsEstudiantes = _matriculas
          .filter((m) => Number(m.courseId) === idCurso) 
          .map((m) => Number(m.studentId));

        const estudiantesDelCurso = _students.filter((s) =>
          idsEstudiantes.includes(Number(s.id))
        );

        setStudents(estudiantesDelCurso);
      } catch (error) {
        console.error('Error al cargar estudiantes:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{route.params.curso.nombre}</Text>

      {students.length === 0 ? (
        <Text>No hay estudiantes inscritos en este curso</Text>
      ) : 
      students.map((student)=>
        <ListItem.Swipeable 
        key={student.id} 
        //leftContent={80} 
        rightWidth={90} 
        minSlideWidth={40} 
        leftContent={(action) => (
          <Button
          buttonStyle={{
            backgroundColor: 'green',
            maxHeight: '100%',
            minHeight: '94%',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 5
          }}
          
          icon={{
            name: "user-alt",
            type: "font-awesome-5",
            color: "white"
          }}
          onPressIn={()=>console.log('Clicked ' + student.nombre)}
          />
        )}
        >
          <ListItem.Content>
            <ListItem.Title>{student.nombre}</ListItem.Title>
            <ListItem.Subtitle>{student.edad}</ListItem.Subtitle>
          </ListItem.Content>
      </ListItem.Swipeable>
      )
      
      }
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
