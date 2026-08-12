import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { buscarRepositorios } from '../src/APIsgithub';
import { styles } from '../style/repositoriosstyle';

export default function Repositorios({ route, navigation }) {
  const { username } = route.params;

  const [repositorios, setRepositorios] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    carregarRepositorios();
  });

  async function carregarRepositorios() {
    try {
      setError('');

      const dados = await buscarRepositorios(username);

      setRepositorios(dados);
    } catch (err) {
      console.log('Erro ao buscar repositórios:', err);

      setError('Não foi possível carregar os repositórios.');
    }
  }

  function renderRepositorio({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.repoName}>{item.name}</Text>

        <Text style={styles.description}>
          {item.description || 'Sem descrição'}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.language}>
            ● {item.language || 'Não informado'}
          </Text>

          <Text style={styles.stars}>★ {item.stargazers_count}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 95, 86, 0.18)', 'transparent']}
        style={styles.glow}
      />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>☚</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.title}>REPOSITÓRIOS</Text>

          <Text style={styles.username}>@{username}</Text>
        </View>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <FlatList
        data={repositorios}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !error ? (
            <Text style={styles.emptyText}>
              Este usuário não possui repositórios públicos.
            </Text>
          ) : null
        }
        renderItem={renderRepositorio}
      />
    </View>
  );
}
