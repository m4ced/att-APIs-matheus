import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { styles } from '../style/contastyle';

export default function Conta({ route, navigation }) {
  const { usuario } = route.params;

  function formatarData(data) {
    if (!data) {
      return 'Não informado';
    }

    const dataFormatada = new Date(data);

    if (Number.isNaN(dataFormatada.getTime())) {
      return 'Data inválida';
    }

    const dataParte = dataFormatada.toLocaleDateString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const horaParte = dataFormatada.toLocaleTimeString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    return `${dataParte} ${horaParte}`;
  }

  function abrirPerfil() {
    if (usuario.html_url) {
      Linking.openURL(usuario.html_url);
    }
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(255, 95, 86, 0.20)', 'transparent']}
        style={styles.glow}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>☚</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>INFORMAÇÕES DA CONTA</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>IDENTIFICAÇÃO</Text>

          <View style={styles.row}>
            <Text style={styles.label}>LOGIN</Text>
            <Text style={styles.value}>{usuario.login}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>ID</Text>
            <Text style={styles.value}>{usuario.id}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>NODE ID</Text>
            <Text style={styles.value}>{usuario.node_id}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>TIPO DE CONTA</Text>
            <Text style={styles.value}>{usuario.type || 'Não informado'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>SITE ADMIN</Text>
            <Text style={styles.value}>
              {usuario.site_admin ? 'SIM' : 'NÃO'}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>ESTATÍSTICAS</Text>

          <View style={styles.row}>
            <Text style={styles.label}>REPOSITÓRIOS PÚBLICOS</Text>
            <Text style={styles.value}>{usuario.public_repos}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>GISTS PÚBLICOS</Text>
            <Text style={styles.value}>{usuario.public_gists}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>SEGUIDORES</Text>
            <Text style={styles.value}>{usuario.followers}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>SEGUINDO</Text>
            <Text style={styles.value}>{usuario.following}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>CONTATO</Text>

          <View style={styles.row}>
            <Text style={styles.label}>EMAIL</Text>
            <Text style={styles.value}>{usuario.email || 'Não informado'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>LOCALIZAÇÃO</Text>
            <Text style={styles.value}>
              {usuario.location || 'Não informado'}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>TWITTER</Text>
            <Text style={styles.value}>
              {usuario.twitter_username
                ? `@${usuario.twitter_username}`
                : 'Não informado'}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>EMPRESA</Text>
            <Text style={styles.value}>
              {usuario.company || 'Não informado'}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>SITE</Text>
            <Text style={styles.value}>{usuario.blog || 'Não informado'}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>ATIVIDADE DA CONTA</Text>

          <View style={styles.row}>
            <Text style={styles.label}>CONTA CRIADA EM</Text>
            <Text style={styles.value}>{formatarData(usuario.created_at)}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>ÚLTIMA ATUALIZAÇÃO</Text>
            <Text style={styles.value}>{formatarData(usuario.updated_at)}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={abrirPerfil}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>ABRIR PERFIL NO GITHUB</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
