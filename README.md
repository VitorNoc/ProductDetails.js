📱 ProductDetails - React Native

Este projeto contém um componente funcional desenvolvido em React Native para exibição de detalhes de um produto em um aplicativo de delivery.

O componente foi criado com foco em reutilização, organização de código e boas práticas de componentização.

🚀 Sobre o Componente

O ProductDetails é responsável por renderizar na tela:

📷 Imagem do produto

🏷 Nome

📂 Categoria

📝 Descrição

💰 Preço formatado

🛒 Botão "Adicionar ao Carrinho"

Ele recebe os dados via props no formato JSON, permitindo reutilização em diferentes telas da aplicação.

🧩 Estrutura do Componente

O componente utiliza:

Desestruturação de props

Validação com PropTypes

StyleSheet para organização de estilos

Formatação de valor com toFixed(2)


Exemplo de estrutura esperada do objeto product:

{
  name: "Combo Burger Especial",
  description: "Hambúrguer artesanal com queijo e bacon",
  price: 29.90,
  image: "https://link-da-imagem.com",
  category: "Combos"
}

🛠 Tecnologias Utilizadas

React Native

JavaScript (ES6+)

PropTypes

📂 Estrutura do Projeto
ProductDetails.js
README.md


🎯 Objetivo Acadêmico

Este componente foi desenvolvido como parte da disciplina Programação para Dispositivos Móveis, com o objetivo de aplicar conceitos de:

Componentização

Reaproveitamento de código

Recebimento de dados via props

Organização e boas práticas em React Native

📌 Observação

Os imports e estilos foram incluídos na versão do repositório para demonstrar aplicação prática completa.
Na versão acadêmica da entrega, foi solicitado apenas o componente funcional.
