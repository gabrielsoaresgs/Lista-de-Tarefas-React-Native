import { StyleSheet, Text, View } from "react-native";
import Tags from "./tags";
import { Circle } from "lucide-react-native";

type listaDeItens = {
  listaDeTarefas: string;
};

export default function Item({ listaDeTarefas }: listaDeItens) {
  return (
    <View style={styles.container}>
      <View>
        <Circle size={20} color="#67d874" />
      </View>
      
      <View>
        <Text style = {styles.titulo}> {listaDeTarefas}</Text>
        <Text style = {styles.textodedescricao}>Descrição</Text>
      </View>
      <View>
        <Tags />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingHorizontal: 5,
    marginHorizontal: 15,
    marginBottom:20,
    borderRadius:15,
    padding:10,
    borderWidth:1,
    borderColor:"#808080",
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between'
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
  },
  circulogreen:{
    color:"#67d874"
  },
  textodedescricao:{
    color:"#808080"
  }
});
