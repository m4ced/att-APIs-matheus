import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080A0C',
  },

  header: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 12,
  },

  espaco: {
    flex: 1,
  },

  scroll: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 100,
    alignItems: 'center',
  },

  conteudo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginTop: 15,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#4169E1',
  },

  username: {
    fontSize: 19,
    fontWeight: '900',
    color: '#4169E1',
    textAlign: 'center',
    marginBottom: 15,
    letterSpacing: 0.5,
  },

  bio: {
    fontSize: 15,
    fontWeight: '500',
    color: '#858B90',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 25,
    paddingHorizontal: 10,
  },

  infoBox: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#15181B',
    borderRadius: 14,
    paddingVertical: 20,
    marginBottom: 25,
  },

  infoItem: {
    flex: 1,
    alignItems: 'center',
  },

  infoTitulo: {
    color: '#73797E',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 7,
    textAlign: 'center',
  },

  infoValor: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 3,
  },

  detalhes: {
    width: '100%',
    backgroundColor: '#15181B',
    borderRadius: 14,
    padding: 18,
    marginBottom: 20,
  },

  tituloInformacoes: {
    color: '#4169E1',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 15,
    textAlign: 'left',
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },

  textoContainer: {
    flex: 1,
    marginLeft: 12,
  },

  labelInformacao: {
    color: '#4169E1',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 3,
  },

  textoDetalhe: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },

  erro: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#15181B',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  itemFooter: {
    width: '45%',
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
