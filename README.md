# Pokédex - App React Native

Aplicativo móvel de Pokédex desenvolvido para a disciplina **Programação de Aplicativos Móveis** – 5º semestre.  
Permite consultar informações de Pokémon utilizando a [PokeAPI](https://pokeapi.co/).

## 📱 Sobre o aplicativo

O app exibe o Pokémon atual com sua imagem, ID, nome e tipo(s). O usuário pode navegar pelos Pokémon usando botões "Anterior" e "Próximo", buscar por nome, e voltar rapidamente ao primeiro Pokémon. Foi desenvolvido com **React Native** e **Expo**.

## ✅ Funcionalidades implementadas

- Exibição do Pokémon atual (imagem, ID, nome em letras maiúsculas, tipos)
- Navegação sequencial com botões **Anterior** e **Próximo**
- **Busca por nome** (case insensitive) usando campo de texto
- Botão **Voltar ao Primeiro** – reinicia a navegação
- Validações:
  - Não permite ID negativo ou zero (botão Anterior desativado quando ID = 1, com alerta)
  - Impede busca com campo vazio (alerta)
  - Trata Pokémon não encontrado na busca (alerta e reseta a exibição)
- Estilização personalizada (cores temáticas Pokémon, sombras, cards arredondados, layout responsivo)

## 🧩 Desafios resolvidos

Durante o desenvolvimento, os seguintes requisitos foram atendidos:

1. ✅ **Adicionar botão "Voltar ao início"** – Implementado como `Voltar ao Primeiro`.
2. ✅ **Colocar o nome em letras maiúsculas** – Exibição com `.toUpperCase()`.
3. ✅ **Criar campo para buscar Pokémon pelo nome** – `TextInput` + botão de busca.
4. ✅ **Exibir o ID do Pokémon** – Campo "ID:" na área de descrição.
5. ✅ **Não permitir números negativos de ID** – Validação no clique de "Anterior" (`id > 1`).
6. ✅ **Criar a sua estilização** – Design exclusivo com cores, sombras e espaçamentos personalizados.

## 🛠️ Tecnologias utilizadas

- React Native (Expo)
- JavaScript (ES6+)
- PokeAPI v2
- Hooks (`useState`, `useEffect`)

## 🚀 Como executar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Inicie o projeto: `npx expo start`
4. Teste no emulador ou dispositivo físico com Expo Go

## 📁 Estrutura de código

- `App.js` – componente principal com toda a lógica e estilos
- Estado:
  - `pokemon` – dados atuais
  - `id` – identificador numérico
  - `nomeBusca` – texto digitado no campo de busca
- Funções principais:
  - `buscarPokemon()` – carrega por ID
  - `buscarPokemonPorNome()` – carrega pelo nome
  - `handleAnterior()`, `handleProximo()`, `handleVoltarInicio()`

## 📸 Captura de tela (exemplo)

<div align="center">
  <a href="./pokedex/assets/VideoPokeApi.mp4">
    <img src="./pokedex/assets/TelaPokeApi.jpeg" width="200" />
    <br/>
    Clique aqui para assistir o vídeo
  </a>
</div>


Desenvolvido como atividade acadêmica para a disciplina de Programação de Aplicativos Móveis – 5º semestre.

---

**Observação:** O aplicativo exige conexão com a internet para consumir a API.