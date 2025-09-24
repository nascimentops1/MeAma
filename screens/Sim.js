import react from "react";
import { View, Text, StyleSheet, Button, Image } from "react-native";
import { useAudioPlayer } from "expo-audio";


const happy = require('../src/happy.mp3')


export default function Positivo({navigation}){
    const player = useAudioPlayer(happy);
    player.loop = true;   

    return(
        <View style={styles.container}>
            {player.play()}
            <Text style={styles.texto}>Eu também te amo Chuchu</Text>
            <Image source={require("../src/cat-silly.gif")}></Image>
            <Button title="voltar" onPress={() => {
                player.remove();
                navigation.goBack();
            }}></Button>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    color: "white",
    fontSize: 24,
  }
});