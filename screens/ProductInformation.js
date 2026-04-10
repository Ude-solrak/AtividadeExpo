import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, FlatList } from "react-native";

const ProductInformation = () =>{
  const { ProductInformation } = route.params;

  const [imagemSelecionada, setImagemSelecionada] = useState(
    ProductInformation.imagens[0]
  );

  return (
    <View style={{ padding: 20 }}>
      {/* Imagem principal */}
      <Image
        source={{ uri: imagemSelecionada }}
        style={{ height: 200 }}
      />

      {/* Miniaturas */}
      <View style={{ flexDirection: "row", marginVertical: 10 }}>
        {produto.imagens.map((img, index) => (
          <TouchableOpacity key={index} onPress={() => setImagemSelecionada(img)}>
            <Image
              source={{ uri: img }}
              style={{ height: 50, width: 50, marginRight: 5 }}
            />
          </TouchableOpacity>
        ))}
      </View>

      {/* Infos */}
      <Text>{produto.nome}</Text>
      <Text>R$ {produto.preco}</Text>
      <Text>{produto.descricao}</Text>

      {/* Botão */}
      <TouchableOpacity
        onPress={() => adicionarCarrinho(produto)}
        style={{ backgroundColor: "green", padding: 10, marginTop: 20 }}
      >
        <Text style={{ color: "#fff" }}>Adicionar ao carrinho</Text>
      </TouchableOpacity>
    </View>
  );
}

export default ProductInformation;