import React from 'react';
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
// FlatList é otimizado para listas longas (renderiza apenas itens visíveis)
import Header from '../components/Header';
import ProductInformation from '../screens/ProductInformation';

const products = [
  // Array de objetos com dados dos produtos
  {
    id: '1', // Chave única obrigatória
    name: 'Poster cangateiro',
    description: 'Dizem por aí, que nas noites de lua cheia do sertão, um grupo de gatos saia pela rua afora, procurando qualquer curioso que ousasse cruzar o seu caminho. Apesar das orelhas pontudas, das patinhas minúsculas e fofas e dos olhos mais expressivos que esse mundo já viu, a criaturinha podia até parecer dócil de longe, mas ali, quem ditava as regras do jogo era ele. .',
    image: require('../assets/images/product.jpg'),
  },
  {
    id: '2', // Chave única obrigatória
    name: 'Poster de puerto rico',
    description: '"Não somos selvagens, não somos animais, não somos alienígenas, somos humanos e somos americanos. O ódio se torna mais poderoso com mais ódio. A única coisa mais poderosa que o ódio é o amor. Então, por favor, precisamos ser diferentes." – Bad Bunny no discurso do Grammy, 2026',
    image: require('../assets/images/product1.jpg'),
  },
  {
      id: '3', // Chave única obrigatória
    name: 'Poster deixa isso pra lá',
    description: 'Toda malemolência de Jair Rodrigues em um poster que é puro suingue! Canta com a gente, aproveita e embeleza tua parede!',
    image: require('../assets/images/product2.jpg'),
  }
];

const ProductsScreen = () => {
  return (
    <View style={styles.container}>
      <Header logo={require('../assets/images/logo.png')} />
      
      <FlatList
        data={products} // Fonte de dados
        keyExtractor={(item) => item.id} // Extrai chaves únicas
        renderItem={({ item }) => ( // Como renderizar cada item
        <TouchableOpacity onPress={() => navigation.navigate("ProductInformation" ,{ProductInformation: item})}>
        
          <View style={styles.productCard}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productDescription}>{item.description}</Text>
            </View>
          </View>
        </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent} // Estilo da lista
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContent: {
    padding: 20,
  },
  productCard: {
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 440,
  },
  productInfo: {
    padding: 15,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default ProductsScreen;