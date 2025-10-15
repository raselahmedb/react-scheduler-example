import { useState } from "react";
import { scheduler } from "./EventScheduler";

function App() {
  // 🔥 High priority (runs first)
  scheduler.schedule(
    "urgent-notification",
    () => console.log("🚨 Urgent Notification!"),
    1
  );

  // 🕒 Scheduled after 2 seconds
  scheduler.schedule(
    "delayed-message",
    () => console.log("⌛ Delayed Task Done!"),
    2,
    2000
  );

  // 🐢 Low priority
  scheduler.schedule(
    "background-sync",
    () => console.log("🔄 Background Sync"),
    3
  );
  return (
    <>
      <div>
        <h3>React Scheduler Apps</h3>
      </div>
    </>
  );
}

export default App;
