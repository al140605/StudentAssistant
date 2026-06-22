import React, { useState, useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import DateTimePicker from '@react-native-community/datetimepicker';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import styles from './styles/styles';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [history, setHistory] = useState([]);

  const [showPicker, setShowPicker] = useState(false);
  const [alarmTime, setAlarmTime] = useState(new Date());
  const [alarms, setAlarms] = useState([]);

  useEffect(() => {
    const setupNotifications = async () => {
      const { status } =
        await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permisos',
          'Debes permitir las notificaciones.'
        );
        return;
      }

      await Notifications.setNotificationChannelAsync(
        'default',
        {
          name: 'default',
          importance:
            Notifications.AndroidImportance.MAX,
          sound: 'default',
          vibrationPattern: [0, 250, 250, 250],
        }
      );
    };

    setupNotifications();
  }, []);

  const schedule = [
    {
      id: 1,
      subject: 'Programación Móvil',
      time: '08:00 - 10:00',
    },
    {
      id: 2,
      subject: 'Base de Datos',
      time: '10:00 - 12:00',
    },
    {
      id: 3,
      subject: 'Redes',
      time: '12:00 - 14:00',
    },
  ];

  const calendar = [
    '20 Junio - Examen Programación',
    '25 Junio - Entrega Proyecto',
    '30 Junio - Presentación Final',
  ];

  const addTask = () => {
    if (task.trim() === '') {
      Alert.alert('Error', 'Ingrese una tarea');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      name: task,
      completed: false,
      date: new Date().toLocaleString(),
    };

    setTasks([...tasks, newTask]);
    setHistory([...history, newTask]);
    setTask('');
  };

  const completeTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item
      )
    );
  };

  const deleteTask = (id) => {
    Alert.alert(
      'Eliminar tarea',
      '¿Deseas eliminar esta tarea?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          onPress: () => {
            setTasks(
              tasks.filter(
                (item) => item.id !== id
              )
            );
          },
        },
      ]
    );
  };

  const onChangeTime = (
    event,
    selectedDate
  ) => {
    setShowPicker(false);

    if (selectedDate) {
      setAlarmTime(selectedDate);
    }
  };

  const scheduleAlarm = async () => {
    try {
      const now = new Date();

      const notificationDate =
        new Date();

      notificationDate.setHours(
        alarmTime.getHours()
      );

      notificationDate.setMinutes(
        alarmTime.getMinutes()
      );

      notificationDate.setSeconds(0);
      notificationDate.setMilliseconds(0);

      if (notificationDate <= now) {
        notificationDate.setDate(
          notificationDate.getDate() + 1
        );
      }

      const notificationId =
        await Notifications.scheduleNotificationAsync(
          {
            content: {
              title:
                '📚 Recordatorio Escolar',
              body:
                'Tienes tareas pendientes por completar.',
              sound: true,
            },
            trigger: {
              type:
                Notifications
                  .SchedulableTriggerInputTypes
                  .DATE,
              date: notificationDate,
            },
          }
        );

      const newAlarm = {
        id: notificationId,
        date:
          notificationDate.toLocaleDateString(),
        time:
          notificationDate.toLocaleTimeString(),
      };

      setAlarms((prev) => [
        ...prev,
        newAlarm,
      ]);

      Alert.alert(
        'Alarma Programada',
        `Sonará el ${newAlarm.date} a las ${newAlarm.time}`
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Error',
        error.message ||
          'No se pudo programar la alarma.'
      );
    }
  };

  const deleteAlarm = async (id) => {
    await Notifications.cancelScheduledNotificationAsync(
      id
    );

    setAlarms(
      alarms.filter(
        (alarm) => alarm.id !== id
      )
    );
  };

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (tasks.filter(
            (t) => t.completed
          ).length /
            tasks.length) *
            100
        );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        🎓 Asistente Escolar
      </Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          📚 Horario Escolar
        </Text>

        {schedule.map((item) => (
          <Text key={item.id}>
            {item.subject} - {item.time}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          📝 Registrar Tarea
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nueva tarea"
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={addTask}
        >
          <Text style={styles.buttonText}>
            Guardar Tarea
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          📋 Tareas Pendientes
        </Text>

        {tasks.map((item) => (
          <View
            key={item.id}
            style={styles.taskContainer}
          >
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() =>
                completeTask(item.id)
              }
            >
              <Text
                style={{
                  textDecorationLine:
                    item.completed
                      ? 'line-through'
                      : 'none',
                }}
              >
                {item.completed
                  ? '✅'
                  : '⬜'}{' '}
                {item.name}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                deleteTask(item.id)
              }
            >
              <Text
                style={
                  styles.deleteButton
                }
              >
                🗑️
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          ⏰ Recordatorios
        </Text>

        <Text>
          Hora:
          {' '}
          {alarmTime.toLocaleTimeString()}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            setShowPicker(true)
          }
        >
          <Text style={styles.buttonText}>
            Seleccionar Hora
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reminderButton}
          onPress={scheduleAlarm}
        >
          <Text style={styles.buttonText}>
            🔔 Programar Alarma
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={alarmTime}
            mode="time"
            is24Hour={false}
            display="default"
            onChange={onChangeTime}
          />
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          🔔 Alarmas Programadas
        </Text>

        {alarms.map((alarm) => (
          <View
            key={alarm.id}
            style={styles.alarmItem}
          >
            <View>
              <Text style={styles.alarmTitle}>
                📅 {alarm.date}
              </Text>

              <Text style={styles.alarmTime}>
                🕒 {alarm.time}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                deleteAlarm(alarm.id)
              }
            >
              <Text
                style={
                  styles.deleteButton
                }
              >
                🗑️
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          📈 Progreso Académico
        </Text>

        <Text style={styles.progressText}>
          {progress}% Completado
        </Text>

        <View
          style={
            styles.progressBarBackground
          }
        >
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${progress}%`,
              },
            ]}
          />
        </View>

        <Text style={styles.progressInfo}>
          {
            tasks.filter(
              (t) => t.completed
            ).length
          } de {tasks.length} tareas completadas
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          📅 Calendario Académico
        </Text>

        {calendar.map((event, index) => (
          <View
            key={index}
            style={styles.eventCard}
          >
            <Text style={styles.eventIcon}>
              📌
            </Text>

            <View
              style={styles.eventContent}
            >
              <Text
                style={styles.eventText}
              >
                {event}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          📚 Historial de Tareas
        </Text>

        {history.map((item) => (
          <View
            key={item.id}
            style={styles.historyItem}
          >
            <Text
              style={styles.historyTitle}
            >
              📝 {item.name}
            </Text>

            <Text
              style={styles.historyDate}
            >
              {item.date}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}