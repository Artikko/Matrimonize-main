import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: {
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 20,
    backgroundColor: '#5B1E82',
  },
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 10 },
  title: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  subtitle: { color: '#E1BEE7', marginTop: 4 },

  content: { padding: 20 },
  step: { color: '#5B1E82', fontWeight: 'bold', marginBottom: 8 },
  sectionTitle: {
    color: '#333',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    elevation: 2,
  },
  cardSelected: { borderWidth: 2, borderColor: '#5B1E82' },
  cardTitle: { color: '#333', fontSize: 16, fontWeight: 'bold' },
  cardSub: { color: '#666', marginTop: 4 },
  codeInput: {
    backgroundColor: '#F1F3F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEE',
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 4,
    padding: 14,
    textAlign: 'center',
    marginBottom: 12,
  },

  emptyCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 1,
  },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 8 },

  pickerBtn: {
    backgroundColor: '#7B6CF6',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  pickerBtnText: { color: '#FFF', fontWeight: 'bold' },

  errorText: { color: '#E53935', marginTop: 12, fontWeight: 'bold' },
  loadingWrap: { paddingVertical: 30, alignItems: 'center' },
});
