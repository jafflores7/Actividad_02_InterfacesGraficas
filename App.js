import { StyleSheet, Text, View, Image, SectionList, } from 'react-native';

const Professor = props => {
  const randomNumber = Math.floor(Math.random()* 100 +  50);
  return(
    <View style = {styles.profContainer}>
      <Image
        style = {styles.profImage}
        source= {{
          uri: `https://picsum.photos/${randomNumber}`, 
          width:100, 
          height: 100}}
      />
      <Text> Hello, i am {props.name} </Text>
    </View>

  );
}

const Header = (props) => {
  return(
    <Text style={styles.header}> {props.name} </Text>
  );
}

const Cell = ({ name }) => {
  return (
    <View style={styles.cell}>
      <Professor name={name} />
    </View>
  );
};

const DATA = [
  {
    title: "Profesores",
    data: [
      {id:1, name: "Mario"},
      {id:2, name: "Alberto"},
      {id:3, name: "Hugo"}
    ],
  },
  {
    title: "Alumnos",
    data: [
      {id:4, name: "Paco"},
      {id:5, name: "Luis"},
      {id:6, name: "Angelica"},
      {id:7, name: "Alejandra"},
      {id:8, name: "Elizabeth"},
      {id:9, name: "Max"},
      {id:10, name: "Nick"}
    ]
  }
]





export default App = () => {
  return (
    <SectionList
      
      sections = {DATA}
      renderItem = {({item}) => <Cell name={item.name}/>}
      renderSectionHeader = {({section: {title}}) =>
<Header name={title}/>}
      keyExtractor = {item => item.id}
      />
  );
};


const styles = StyleSheet.create({
  profContainer: {
    flexDirection: 'row', 
    padding: 10,
    margin: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 2,
    fontFamily: "SF Pro"

  },
  profImage: {
    width:50,
    height:50, 
    borderRadius: 25

  },

  header: {
    fontSize: 24,
    fontWeight:'bold',
    padding:10
  },

  cell: {
    backgroundColor: '#fff',
    marginBottom: 5,
    borderRadius: 8,
    overflow: 'hidden',
  }
})