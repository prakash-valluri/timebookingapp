// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
"use client"
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [date, setDate] = useState("");
  //2018-07-21
  const [time, setTime] = useState("");
  //16:50
  //04:50

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <form>
          <input
            id="ap-date"
            type="date"
            name="trip-start"
            value="2018-07-22"
            // min="2018-01-01"
            // max="2018-12-31"
            onChange={(e) => {
              console.log(e.target.value)
            }}
          />
          <input
            id="ap-time"
            type="time"
            name="appointment-time"
            min="12:00"
            max="18:00"
            step="900"
            onChange={(e) => {
              console.log(e.target.value)
            }}
          />
        </form>
        <button>Confirm Appointment</button>
      </main>
    </div>
  );
}
