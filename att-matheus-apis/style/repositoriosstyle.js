import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#080A0C',

    paddingHorizontal: 22,
  },

  glow: {
    position: 'absolute',

    width: 400,

    height: 400,

    top: -220,

    right: -180,

    borderRadius: 300,
  },

  loading: {
    flex: 1,

    backgroundColor: '#080A0C',

    justifyContent: 'center',

    alignItems: 'center',
  },

  loadingText: {
    color: '#00008B',

    fontSize: 11,

    fontWeight: '800',

    letterSpacing: 2,

    marginTop: 15,
  },

  header: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 60,

    marginBottom: 25,
  },

  back: {
    color: '#FFFFFF',

    fontSize: 30,

    marginRight: 20,
  },

  title: {
    color: '#FFFFFF',

    fontSize: 20,

    fontWeight: '900',

    letterSpacing: 1,
  },

  username: {
    color: '#4169E1',

    fontSize: 13,

    marginTop: 4,
  },

  errorBox: {
    backgroundColor: '#211315',

    borderWidth: 1,

    borderColor: '#7A3430',

    borderRadius: 12,

    padding: 14,

    marginBottom: 15,
  },

  errorText: {
    color: '#FFAAA4',

    fontSize: 13,
  },

  emptyText: {
    color: '#4169E1',

    fontSize: 14,

    textAlign: 'center',

    marginTop: 40,

    lineHeight: 21,
  },

  card: {
    backgroundColor: '#15181B',

    borderWidth: 1,

    borderColor: '#272B2F',

    borderRadius: 18,

    padding: 20,

    marginBottom: 14,
  },

  repoName: {
    color: '#FFFFFF',

    fontSize: 18,

    fontWeight: '800',
  },

  description: {
    color: '#858B90',

    fontSize: 14,

    lineHeight: 21,

    marginTop: 10,
  },

  footer: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    marginTop: 20,
  },

  language: {
    color: '#1E90FF',

    fontSize: 12,

    fontWeight: '700',
  },

  stars: {
    color: '#FFFF00',

    fontSize: 12,

    fontWeight: '700',
  },
});
