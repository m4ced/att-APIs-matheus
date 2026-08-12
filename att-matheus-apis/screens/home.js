import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

import { buscarUsuario } from '../src/APIsgithub';
import { styles } from '../style/homestyle';

export default function Home({ navigation }) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [focused, setFocused] = useState(false);

  async function pesquisar() {
    const nome = username.trim();

    if (!nome) {
      setError('Digite um nome de usuário do GitHub.');
      return;
    }

    try {
      setError('');

      const usuario = await buscarUsuario(nome);

      navigation.navigate('Usuario', { usuario });
    } catch (err) {
      console.log('Erro ao pesquisar usuário:', err);

      setError(
        'Usuário não encontrado. Verifique o nome digitado e tente novamente.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>BUSCA</Text>
        <Text style={styles.logoAccent}>GIT</Text>
      </View>

      <View style={styles.hero}>
        <Text style={styles.title}>Encontre</Text>
        <Text style={styles.titleAccent}>um usuário</Text>

        <Text style={styles.description}>
          Pesquise qualquer conta do GitHub e visualize suas informações.
        </Text>
      </View>

      <View style={styles.searchArea}>
        <Text style={styles.label}>USUÁRIO DO GITHUB</Text>

        <View style={[styles.inputBox, focused && styles.inputBoxFocused]}>
          <TextInput
            style={styles.input}
            placeholder="ex: octocat"
            placeholderTextColor="#62676B"
            value={username}
            onChangeText={(text) => {
              setUsername(text);

              if (error) {
                setError('');
              }
            }}
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
        </View>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorIcon}>!</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={styles.button}
          onPress={pesquisar}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>PESQUISAR</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>POWERED BY GITHUB API</Text>
      </View>
    </View>
  );
}
