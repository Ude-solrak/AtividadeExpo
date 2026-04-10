import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/logo.png')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sobre Nossa Marca</Text>
        
        <Image 
          source={require('../assets/images/about.jpg')} 
          style={styles.image}
          resizeMode="cover"
        />
        
        <Text style={styles.text}>
       A marca foi criada por Bruno Imbrizi, nos corredores da Faculdade de Artes da Universidade Federal de Juiz de Fora, lá em 2008. Materializar uma marca era uma forma de liberdade de expressão, de construção de novos caminhos e de narrar a relação com Minas Gerais através do que se vestia . O olhar de admiração pelas mãos que fabricavam as peças foi construído desde a infância, o cheiro de malha era lugar comum, desenvolver uma marca de arte e moda foi caminho natural nessa história.
        </Text>
        
        <Text style={styles.subtitle}>No que acreditamos</Text>
        <Text style={styles.text}>
          • Acreditamos no poder da criatividade{"\n"}
          • Acreditamos que todos podem se vestir como quiserem{"\n"}
          • Acreditamos em agregar, nunca excluir{"\n"}
          • Defendemos uma comunicação transparente
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default AboutScreen;