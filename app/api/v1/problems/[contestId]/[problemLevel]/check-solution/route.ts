import type { CheckProblemSolutionRequest } from "@/entities/problem";
import type { WebSocket } from "ws";
import { mockCheckProblemSolutionResponse } from "@/entities/problem";

export function GET() {
  const headers = new Headers();
  headers.set("Connection", "Upgrade");
  headers.set("Upgrade", "websocket");
  return new Response("Expected WebSocket", { status: 426, headers });
}

export function SOCKET(ws: WebSocket) {
  ws.on("message", (data) => {
    console.log("WebSocket connection opened");

    const message = data.toString();
    try {
      const parsedMessage: CheckProblemSolutionRequest = JSON.parse(message);
      console.log("recieved", parsedMessage);
      setTimeout(() => {
        const response = mockCheckProblemSolutionResponse();
        console.log("send", response);
        ws.send(JSON.stringify(response));
      }, 3000);
    } catch (error) {
      console.error("Error parsing message:", error);
    }
  });

  ws.on("close", () => {
    console.log("WebSocket connection closed");
  });
}
