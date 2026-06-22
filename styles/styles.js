import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
    padding: 15,
    marginTop: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2C3E50',
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34495E',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  input: {
    borderWidth: 1,
    borderColor: '#D6DBDF',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#FFF',
    marginBottom: 10,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },

  reminderButton: {
    backgroundColor: '#FF9500',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },

  progressText: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#007AFF',
    marginBottom: 10,
  },

  progressBarBackground: {
    width: '100%',
    height: 18,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: '#34C759',
    borderRadius: 10,
  },

  progressInfo: {
    textAlign: 'center',
    marginTop: 10,
    color: '#666',
    fontSize: 14,
  },

  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#007AFF',
  },

  eventIcon: {
    fontSize: 22,
    marginRight: 10,
  },

  eventContent: {
    flex: 1,
  },

  eventText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },

  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  deleteButton: {
    fontSize: 22,
  },

  historyItem: {
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  historyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2C3E50',
  },

  historyDate: {
    color: '#777',
    fontSize: 12,
    marginTop: 5,
  },

  /* NUEVOS ESTILOS PARA ALARMAS */

  alarmItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF4E5',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#FF9500',
  },

  alarmTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2C3E50',
  },

  alarmTime: {
    fontSize: 13,
    color: '#666',
    marginTop: 5,
  },
});

export default styles;