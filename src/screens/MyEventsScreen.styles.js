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
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hello: { color: '#E1BEE7', fontSize: 14 },
  name: { color: '#FFF', fontSize: 26, fontWeight: 'bold', marginTop: 2 },
  accountBtn: {
    backgroundColor: '#FFFFFF22',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  accountBtnText: { color: '#FFF', fontWeight: 'bold' },

  content: { padding: 20, paddingBottom: 60 },
  sectionTitle: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  emptyCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    elevation: 2,
  },
  emptyTitle: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
  },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 8 },

  primaryBtn: {
    backgroundColor: '#7B6CF6',
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  primaryBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventName: { color: '#333', fontSize: 18, fontWeight: 'bold' },
  eventDate: { color: '#666', marginTop: 4 },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  badgeText: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },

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
  confirmado: 'Confirmado',
  pendente: 'Aguardando resposta',
  recusado: 'Recusado',
};
