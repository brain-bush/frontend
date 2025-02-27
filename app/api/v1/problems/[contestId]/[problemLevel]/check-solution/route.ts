import type {
  CheckProblemSolutionResponse,
  CheckProblemSolutionRequest,
} from '@/entities/problem';
import type { WebSocket } from 'ws';
import { faker } from '@faker-js/faker';

export function GET() {
  const headers = new Headers();
  headers.set('Connection', 'Upgrade');
  headers.set('Upgrade', 'websocket');
  return new Response('Expected WebSocket', { status: 426, headers });
}

export function SOCKET(ws: WebSocket) {
  ws.on('message', (data) => {
    console.log('WebSocket connection opened');

    const message = data.toString();
    try {
      const parsedMessage: CheckProblemSolutionRequest = JSON.parse(message);
      console.log('recieved', parsedMessage);
      setTimeout(() => {
        const rand = Math.random();
        const response: CheckProblemSolutionResponse = {
          result: rand > 0.5 ? 'OK' : 'WA',
          resourcesWasted: {
            memory: faker.number.int(),
            time: faker.number.int(),
          },
        };
        console.log('send', response);
        ws.send(JSON.stringify(response));
      }, 3000);
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  });

  ws.on('close', () => {
    console.log('WebSocket connection closed');
  });
}
