// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
"use client"
import { useState } from "react";
import styles from "./page.module.css";
import { getDate, getTime } from "./utils";
import {RenderTime} from "./comp/renderTime";

export default function Home() {
  const [date, setDate] = useState(getDate());
  const [time, setTime] = useState(getTime());

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <form>
          <input
            id="ap-date"
            type="date"
            name="trip-start"
            value={date}
            min={date}
            onChange={(e) => {
              setDate(e.target.value)
            }}
          />
          <input
            id="ap-time"
            type="time"
            name="appointment-time"
            step="300"
            value={time}
            onChange={(e) => {
              setTime(e.target.value)
            }}
          />
        </form>
        <button>Confirm Appointment</button>
        {/* ToDo : Split the rendering of time into a separate component. */}
        <div style={{display:'flex'}}>Your booking is on <b style={{ margin: '0 0.25rem' }}>{date}</b> at <RenderTime time={time}/></div>
      </main>
    </div>
  );
}