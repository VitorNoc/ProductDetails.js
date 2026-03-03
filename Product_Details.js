import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import PropTypes from "prop-types";

const ProductDetails = ({ product }) => {
  const { name, description, price, image, category } = product;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: image }}
        style={styles.image}
      />

      <Text style={styles.title}>{name}</Text>

      <Text style={styles.category}>{category}</Text>

      <Text style={styles.description}>
        {description}
      </Text>

      <Text style={styles.price}>
        R$ {price.toFixed(2)}
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>
          Adicionar ao Carrinho
        </Text>
      </TouchableOpacity>
    </View>
  );
};

ProductDetails.propTypes = {
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired
  }).isRequired
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff"
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 12
  },
  title: {
    fontSize: 20,
    fontWeight: "bold"
  },
  category: {
    fontSize: 14,
    color: "#777",
    marginBottom: 8
  },
  description: {
    fontSize: 16,
    marginBottom: 8
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12
  },
  button: {
    backgroundColor: "#e63946",
    padding: 12,
    borderRadius: 8,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  }
});

export default ProductDetails;