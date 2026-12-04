import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F1F5' },
  header: {
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 25,
    backgroundColor: '#5B1E82',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backText: { color: '#E1BEE7', fontWeight: 'bold', marginBottom: 10 },
  title: { color: '#FFF', fontSize: 26, fontWeight: 'bold' },
  subtitle: { color: '#E1BEE7', marginTop: 4 },

  content: { padding: 20, paddingBottom: 40 },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
  },
  cardTitle: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  label: { color: '#666', fontWeight: 'bold' },
  value: { color: '#333', fontSize: 16, marginTop: 4 },

  paletaRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  swatchLabel: { color: '#666', fontSize: 11, textAlign: 'center', marginTop: -6 },

  bullet: {
    color: '#333',
    marginTop: 6,
    lineHeight: 20,
  },
  refLink: { color: '#5B1E82', marginTop: 2 },

  emptyText: { color: '#999', fontStyle: 'italic', marginTop: 4 },

  statusCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 18,
    elevation: 2,
    marginBottom: 14,
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 6,
  },
  statusBadgeText: { color: '#FFF', fontWeight: 'bold' },

  actionsRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  btnConfirm: {
    flex: 1,
    backgroundColor: '#43A047',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnRefuse: {
    flex: 1,
    backgroundColor: '#E53935',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },

  tableOption: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  tableOptionSelected: { backgroundColor: '#EEEAFE', borderColor: '#6451FF' },
  tableOptionTitle: { color: '#333', fontWeight: 'bold' },
  tableOptionSub: { color: '#666', marginTop: 4 },

  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
});

export const STATUS_COR = {
  confirmado: '#43A047',
  pendente: '#F9A825',
  recusado: '#E53935',
};

export const STATUS_LABEL = {
  confirmado: 'Presença confirmada',
  pendente: 'Aguardando sua resposta',
  recusado: 'Presença recusada',
};
