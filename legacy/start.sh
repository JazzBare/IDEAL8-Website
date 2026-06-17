#!/bin/bash
cd "$(dirname "$0")"
PORT=8080

if lsof -ti :$PORT >/dev/null 2>&1; then
  echo "Stopping existing server on port $PORT..."
  kill $(lsof -ti :$PORT) 2>/dev/null
  sleep 0.5
fi

echo "Starting IDEAL8 website at http://127.0.0.1:$PORT"
python3 -m http.server $PORT --bind 127.0.0.1 &
SERVER_PID=$!
sleep 0.5

if command -v open >/dev/null 2>&1; then
  open "http://127.0.0.1:$PORT"
fi

echo "Server running (PID $SERVER_PID). Press Ctrl+C to stop."
wait $SERVER_PID
