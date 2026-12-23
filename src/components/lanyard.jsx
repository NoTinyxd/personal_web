"use client";

import { useState, useEffect } from "react";

export default function Lanyard(userID) {
  const [data, setData] = useState(null);
  const url = "wss://api.lanyard.rest/socket";

  useEffect(() => {
    const ws = new WebSocket(url);
    let heartbeat;
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data); //websocket sends text and we need json so we use json parse
      //console.log(msg)
      if (msg.op === 1) {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userID } }));
        heartbeat = setInterval(() => {
          ws.send(JSON.stringify({ op: 3 }));
        }, msg.d.heartbeat_interval)
      }
      if (msg.op === 0) {
        setData(msg.d);
      }
    }
    return () => {
      clearInterval(heartbeat)
      ws.close()
    }
  }, [userID]);
  return data;

}
