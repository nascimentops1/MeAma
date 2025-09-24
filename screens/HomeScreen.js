import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useAudioPlayer } from "expo-audio";

const boo = require('../src/boo.mp3')

export default function HomeScreen({navigation}) {
  const player = useAudioPlayer(boo);

  return(
    <View style={styles.container}>
      <Text style={styles.pergunta}>Você me ama?</Text>
    
      <View style={styles.botoes}>
        <Button
        title='Sim'
        color="rgba(52, 255, 113, 1)"
        onPress={() => {
          player.pause();
          player.seekTo(0)
          navigation.navigate('Sim')}}/>
        <Button
        title='Não'
        color="rgba(255, 52, 52, 1)"
        onPress={() => {player.play()}}/>
      </View>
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
  pergunta:{
    color: "white",
    fontSize: 24,
  },
  botoes: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
});
