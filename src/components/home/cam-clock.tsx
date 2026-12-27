"use client";
import { useEffect, useState } from "react";

// Текущее время в 24-часовом формате ЧЧ:ММ для рамки видоискателя камеры.
// Время считается в браузере: до загрузки скрипта место под него пустое, вёрстка не прыгает.
export function CamClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);
  return <p className="cam-hud cam-time" aria-hidden="true">{time}</p>;
}
