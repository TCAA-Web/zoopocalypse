import React, { useState } from "react";
import { socket } from "../socket";

export function MyForm() {
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function onSubmit(event: { preventDefault: () => void }) {
    event.preventDefault();
    setIsLoading(true);

    socket.timeout(5000).emit("chat", value, (err: unknown) => {
      if (err) {
        // the server did not acknowledge the event in the given delay
        console.error(err);
      }
      setIsLoading(false);
    });
  }

  return (
    <form onSubmit={onSubmit}>
      <input value={value} onChange={(e) => setValue(e.target.value)} />

      <button type="submit" disabled={isLoading}>
        Submit
      </button>
    </form>
  );
}
