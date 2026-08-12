import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#080A0C',

    paddingHorizontal: 22,
  },

  glow: {
    position: 'absolute',

    width: 420,

    height: 420,

    top: -220,

    right: -200,

    borderRadius: 300,
  },

  header: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 55,

    marginBottom: 30,
  },

  back: {
    color: '#FFFFFF',

    fontSize: 30,

    marginRight: 20,
  },

  headerTitle: {
    color: '#FFFFFF',

    fontSize: 13,

    fontWeight: '900',

    letterSpacing: 1.5,
  },

  card: {
    backgroundColor: '#15181B',

    borderWidth: 1,

    borderColor: '#282C30',

    borderRadius: 18,

    padding: 20,

    marginBottom: 15,
  },

  title: {
    color: '#1E90FF',

    fontSize: 10,

    fontWeight: '900',

    letterSpacing: 1.5,

    marginBottom: 15,
  },

  row: {
    borderBottomWidth: 1,

    borderBottomColor: '#25292D',

    paddingVertical: 13,
  },

  label: {
    color: '#666D72',

    fontSize: 9,

    fontWeight: '900',

    letterSpacing: 1,

    marginBottom: 6,
  },

  value: {
    color: '#FFFFFF',

    fontSize: 14,

    lineHeight: 20,
  },

  button: {
    height: 58,

    backgroundColor: '#00BFFF',

    borderRadius: 15,

    marginTop: 5,

    marginBottom: 40,

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',
  },

  buttonText: {
    color: '#080A0C',

    fontSize: 11,

    fontWeight: '900',

    letterSpacing: 1.2,
  },

  arrow: {
    color: '#080A0C',

    fontSize: 21,

    fontWeight: '900',

    marginLeft: 10,
  },
});
