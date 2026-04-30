import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";

export default function App() {
  const [pokemon, setPokemon] = useState(null);
  const [id, setId] = useState(1);
  const [nomeBusca, setNomeBusca] = useState("");

  useEffect(() => {
    if (id >= 1) {
      buscarPokemon();
    }
  }, [id]);

  const buscarPokemon = async () => {
    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      if (!resposta.ok) throw new Error("Pokémon não encontrado");
      const dados = await resposta.json();

      const poke = {
        id: dados.id,
        nome: dados.name,
        imagem: dados.sprites.front_default,
        tipo1: dados.types[0]?.type.name,
        tipo2: dados.types[1]?.type.name,
      };
      setPokemon(poke);
    } catch (erro) {
      console.log(erro);
      Alert.alert("Erro", "Pokémon não encontrado!");
      setPokemon(null);
    }
  };

  const buscarPokemonPorNome = async () => {
    if (!nomeBusca.trim()) {
      Alert.alert("Aviso", "Digite um nome de Pokémon ou o ID");
      return;
    }
    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nomeBusca.toLowerCase()}`
      );
      if (!resposta.ok) throw new Error("Pokémon não encontrado");
      const dados = await resposta.json();

      const poke = {
        id: dados.id,
        nome: dados.name,
        imagem: dados.sprites.front_default,
        tipo1: dados.types?.[0]?.type?.name || "Desconhecido",
        tipo2: dados.types?.[1]?.type?.name || "Desconhecido",
      };
      setPokemon(poke);
      setId(dados.id);
      setNomeBusca("");
    } catch (erro) {
      console.log(erro);
      Alert.alert("Erro", "Pokémon não encontrado!");
      setPokemon(null);
    }
  };

  const handleAnterior = () => {
    if (id > 1) {
      setId(id - 1);
    } else {
      Alert.alert("Atenção", "Você já está no primeiro Pokémon!");
    }
  };

  const handleProximo = () => {
    setId(id + 1);
  };

  const handleVoltarInicio = () => {
    setId(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.areaLogo}>
        <Image source={require("./assets/logo.png")} style={styles.logo} />
      </View>

      <View style={styles.areaBusca}>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do Pokémon"
          value={nomeBusca}
          onChangeText={setNomeBusca}
        />
        <TouchableOpacity style={styles.botaoBusca} onPress={buscarPokemonPorNome}>
          <Text style={styles.txtBotao}>Buscar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.areaImagem}>
        {pokemon?.imagem ? (
          <Image source={{ uri: pokemon.imagem }} style={styles.imagemPoke} />
        ) : (
          <Text style={styles.textoPlaceholder}>?</Text>
        )}
      </View>

      <View style={styles.areaDescricao}>
        <View style={styles.linhaInfo}>
          <Text style={styles.rotulo}>ID:</Text>
          <Text style={styles.valor}>{pokemon?.id ?? "-"}</Text>
        </View>
        <View style={styles.linhaInfo}>
          <Text style={styles.rotulo}>Nome:</Text>
          <Text style={styles.valor}>
            {pokemon?.nome?.toUpperCase() ?? "-"}
          </Text>
        </View>
        <View style={styles.linhaInfo}>
          <Text style={styles.rotulo}>Tipo(s):</Text>
          <Text style={styles.valor}>
            {pokemon?.tipo1 ?? "-"}
            {pokemon?.tipo2 ? `, ${pokemon.tipo2}` : ""}
          </Text>
        </View>
      </View>

      <View style={styles.areaBotoes}>
        <TouchableOpacity style={styles.botao} onPress={handleAnterior}>
          <Text style={styles.txtBotao}>Anterior</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botao} onPress={handleProximo}>
          <Text style={styles.txtBotao}>Próximo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botaoInicio} onPress={handleVoltarInicio}>
          <Text style={styles.txtBotao}>Voltar ao Primeiro</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  areaLogo: {
    marginTop: 40,
    marginBottom: 20,
  },
  logo: {
    width: 250,
    height: 100,
    resizeMode: "contain",
  },
  areaBusca: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 20,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  botaoBusca: {
    backgroundColor: "#3b4cca",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    justifyContent: "center",
  },
  areaImagem: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 100,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imagemPoke: {
    width: 150,
    height: 150,
  },
  textoPlaceholder: {
    fontSize: 60,
    color: "#aaa",
    textAlign: "center",
    width: 150,
    height: 150,
    lineHeight: 150,
  },
  areaDescricao: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    width: "100%",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  linhaInfo: {
    flexDirection: "row",
    marginBottom: 10,
  },
  rotulo: {
    fontWeight: "bold",
    fontSize: 18,
    width: 80,
    color: "#333",
  },
  valor: {
    fontSize: 18,
    color: "#555",
  },
  areaBotoes: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 30,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  botao: {
    backgroundColor: "#ffcb05",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  botaoInicio: {
    backgroundColor: "#3b4cca",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  txtBotao: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c2c2c",
  },
});