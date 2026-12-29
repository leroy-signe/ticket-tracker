import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'ticket-tracker/tickets/v1';

// Renvoie null si rien n'est enregistré ou si les données sont illisibles
export async function loadTickets() {
  try {
    const data = JSON.parse(await AsyncStorage.getItem(KEY));
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export async function saveTickets(tickets) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(tickets));
    return true;
  } catch {
    return false;
  }
}
