import Item from "@/components/itemTarefa";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Tela2() {
  const [textoTarefa, setTextoTarefa] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const additemLista = () => {
    if (textoTarefa.trim() === "") return;

    setLista((prev) => [...prev, textoTarefa]);
    setTextoTarefa("");
  };
  return (
    <View>
      <View>
        <View>
          <Text style={styles.textoTopo}>Adicionar nova tarefa</Text>
          <TextInput
            style={styles.input}
            value={textoTarefa}
            onChangeText={setTextoTarefa}
          />
          <TouchableOpacity style={styles.btnadd} onPress={additemLista}>
            <Text style={styles.textbtnadd}>Adicionar item</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View>
        {lista.map((item, index) => (
          <Item key={index} listaDeTarefas={item}></Item>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#b6b6b6",
    borderRadius: 10,
    marginHorizontal: 10,
  },
  textoTopo: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#303030",
    marginHorizontal: 10,
  },
  btnadd: {
    marginVertical: 15,
    backgroundColor: "green",
    marginHorizontal: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  textbtnadd: {
    fontSize: 20,
    fontWeight: "bold",
    alignItems: "center",
    justifyContent: "center",
  },
});
