import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import App from '../App';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

beforeEach(() => AsyncStorage.clear());

test('a new ticket is shown, and still there after a restart', async () => {
  const app = render(<App />);
  fireEvent.press(await screen.findByText('New ticket'));
  fireEvent.changeText(screen.getByLabelText('Title'), 'Broken keyboard');
  fireEvent.press(screen.getByLabelText('Create ticket'));
  expect(screen.getByText('Broken keyboard')).toBeTruthy();

  await waitFor(async () => expect(await AsyncStorage.getItem('ticket-tracker/tickets/v1')).toContain('Broken keyboard'));
  app.unmount();
  render(<App />);
  expect(await screen.findByText('Broken keyboard')).toBeTruthy();
});

test('a ticket without a title is refused with a message', async () => {
  render(<App />);
  fireEvent.press(await screen.findByText('New ticket'));
  fireEvent.press(screen.getByLabelText('Create ticket'));
  expect(screen.getByText('Enter a title to save the ticket.')).toBeTruthy();
});

test('deleting asks for confirmation first', async () => {
  render(<App />);
  fireEvent.press(await screen.findByLabelText('Delete Cannot login'));
  expect(screen.getByText('Cannot login')).toBeTruthy();
  fireEvent.press(screen.getByLabelText('Delete ticket'));
  await waitFor(() => expect(screen.queryByText('Cannot login')).toBeNull());
});
