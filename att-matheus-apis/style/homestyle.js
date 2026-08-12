import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#080A0C',

    paddingHorizontal: 25,

    paddingTop: 55,
  },

  header: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  logo: {
    color: '#FFFFFF',

    fontSize: 18,

    fontWeight: '900',

    letterSpacing: 2,
  },

  logoAccent: {
    color: '#4169E1',

    fontSize: 18,

    fontWeight: '900',

    letterSpacing: 2,

    marginLeft: 5,
  },

  hero: {
    marginTop: 85,
  },

  title: {
    color: '#FFFFFF',

    fontSize: 46,

    fontWeight: '900',

    lineHeight: 50,
  },

  titleAccent: {
    color: '#1E90FF',

    fontSize: 46,

    fontWeight: '900',

    lineHeight: 50,
  },

  description: {
    color: '#858B90',

    fontSize: 15,

    lineHeight: 23,

    marginTop: 18,

    maxWidth: 330,
  },

  searchArea: {
    marginTop: 45,
  },

  label: {
    color: '#73797E',

    fontSize: 10,

    fontWeight: '900',

    letterSpacing: 1.5,

    marginBottom: 10,
  },

  inputBox: {
    width: '100%',

    height: 54,

    backgroundColor: '#15181B',

    borderWidth: 1,

    borderColor: '#292D31',

    borderRadius: 14,

    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 15,
  },

  inputBoxFocused: {
    borderColor: '#FFFFFF',

    borderWidth: 1.5,
  },

  input: {
    flex: 1,

    height: '100%',

    color: '#FFFFFF',

    fontSize: 15,

    fontWeight: '500',
  },

  errorBox: {
    flexDirection: 'row',

    alignItems: 'center',

    backgroundColor: '#211315',

    borderWidth: 1,

    borderColor: '#7A3430',

    borderRadius: 10,

    paddingHorizontal: 12,

    paddingVertical: 10,

    marginTop: 10,
  },

  errorIcon: {
    width: 20,

    height: 20,

    borderRadius: 10,

    backgroundColor: '#FF6B5F',

    color: '#080A0C',

    textAlign: 'center',

    lineHeight: 20,

    fontSize: 12,

    fontWeight: '900',

    marginRight: 9,
  },

  errorText: {
    flex: 1,

    color: '#FFAAA4',

    fontSize: 12,

    lineHeight: 17,
  },

  button: {
    width: '100%',

    height: 54,

    backgroundColor: '#00BFFF',

    borderRadius: 14,

    marginTop: 12,

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',
  },

  buttonLoading: {
    opacity: 0.65,
  },

  buttonText: {
    color: '#080A0C',

    fontSize: 12,

    fontWeight: '900',

    letterSpacing: 1.3,
  },

  arrow: {
    color: '#080A0C',

    fontSize: 20,

    fontWeight: '900',

    marginLeft: 9,
  },

  footer: {
    marginTop: 'auto',

    paddingBottom: 25,

    alignItems: 'center',
  },

  footerText: {
    color: '#454B50',

    fontSize: 9,

    fontWeight: '800',

    letterSpacing: 1.5,
  },
});
