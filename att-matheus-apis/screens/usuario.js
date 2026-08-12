import React from 'react';

import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import styles from '../style/usuariostyle';

export default function Perfil({ navigation, route }) {
  const usuario = route?.params?.usuario;

  if (!usuario) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: 40,
                fontWeight: 'bold',
              }}>
              ☚
            </Text>
          </TouchableOpacity>

          <Text style={styles.titulo}>PERFIL</Text>

          <View style={styles.espaco} />
        </View>

        <View style={styles.conteudo}>
          <Text style={styles.erro}>Nenhum usuário foi encontrado.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: 40,
              fontWeight: 'bold',
            }}>
            ☚
          </Text>
        </TouchableOpacity>

        <Text style={styles.titulo}>PERFIL</Text>

        <View style={styles.espaco} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        <Image
          source={{
            uri: usuario.avatar_url,
          }}
          style={styles.avatar}
        />

        <Text style={styles.username}>@{usuario.login}</Text>

        <Text style={styles.bio}>
          {usuario.bio || 'Este usuário não possui biografia.'}
        </Text>

        <View style={styles.infoBox}>
          <View style={styles.infoItem}>
            <Ionicons name="people-outline" size={25} color="#2196F3" />

            <Text style={styles.infoTitulo}>Seguidores</Text>

            <Text style={styles.infoValor}>{usuario.followers}</Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="person-add-outline" size={25} color="#2196F3" />

            <Text style={styles.infoTitulo}>Seguindo</Text>

            <Text style={styles.infoValor}>{usuario.following}</Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="folder-outline" size={25} color="#2196F3" />

            <Text style={styles.infoTitulo}>Repositórios</Text>

            <Text style={styles.infoValor}>{usuario.public_repos}</Text>
          </View>
        </View>

        <View style={styles.detalhes}>
          <Text style={styles.tituloInformacoes}>INFORMAÇÕES</Text>

          <View style={styles.linha}>
            <Ionicons name="person-outline" size={23} color="#2196F3" />

            <View style={styles.textoContainer}>
              <Text style={styles.labelInformacao}>NOME</Text>

              <Text style={styles.textoDetalhe}>
                {usuario.name || 'Nome não informado'}
              </Text>
            </View>
          </View>

          <View style={styles.linha}>
            <Ionicons name="mail-outline" size={23} color="#2196F3" />

            <View style={styles.textoContainer}>
              <Text style={styles.labelInformacao}>E-MAIL</Text>

              <Text style={styles.textoDetalhe}>
                {usuario.email || 'E-mail não informado'}
              </Text>
            </View>
          </View>

          <View style={styles.linha}>
            <Ionicons name="location-outline" size={23} color="#2196F3" />

            <View style={styles.textoContainer}>
              <Text style={styles.labelInformacao}>LOCALIZAÇÃO</Text>

              <Text style={styles.textoDetalhe}>
                {usuario.location || 'Localização não informada'}
              </Text>
            </View>
          </View>

          <View style={styles.linha}>
            <Ionicons name="business-outline" size={23} color="#2196F3" />

            <View style={styles.textoContainer}>
              <Text style={styles.labelInformacao}>EMPRESA</Text>

              <Text style={styles.textoDetalhe}>
                {usuario.company || 'Empresa não informada'}
              </Text>
            </View>
          </View>

          <View style={styles.linha}>
            <Ionicons name="link-outline" size={23} color="#2196F3" />

            <View style={styles.textoContainer}>
              <Text style={styles.labelInformacao}>SITE</Text>

              <Text style={styles.textoDetalhe}>
                {usuario.blog || 'Site não informado'}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.itemFooter}
          onPress={() => {
            navigation.navigate('Repositorios', {
              username: usuario.login,
            });
          }}>
          <Ionicons name="folder-outline" size={32} color="#2196F3" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.itemFooter}
          onPress={() => {
            navigation.navigate('Conta', {
              usuario: usuario,
            });
          }}>
          <Ionicons name="person-outline" size={32} color="#2196F3" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
