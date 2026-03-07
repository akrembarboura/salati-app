import { useState, useEffect } from "react";
import moment from "moment";

export const useCountDownTimer = (timings) => {
  const [nextPrayer, setNextPrayer] = useState({ name: "", time: "" });
  const [countdown, setCountdown] = useState("");

  const prayersArray = [
    { name: "صلاة الفجر",   key: "Fajr"    },
    { name: "صلاة الشروق",  key: "Sunrise" },
    { name: "صلاة الظهر",   key: "Dhuhr"   },
    { name: "صلاة العصر",   key: "Asr"     },
    { name: "صلاة المغرب",  key: "Maghrib" },
    { name: "صلاة العشاء",  key: "Isha"    },
  ];

  const getNextPrayer = () => {
    const momentNow = moment();

    const fajr    = moment(timings["Fajr"],    "HH:mm");
    const sunrise = moment(timings["Sunrise"], "HH:mm");
    const dhuhr   = moment(timings["Dhuhr"],   "HH:mm");
    const asr     = moment(timings["Asr"],     "HH:mm");
    const maghrib = moment(timings["Maghrib"], "HH:mm");
    const isha    = moment(timings["Isha"],    "HH:mm");

    if (momentNow.isBefore(fajr)) {
      // Before Fajr → next is Fajr
      setNextPrayer(prayersArray[0]);
      return fajr;

    } else if (momentNow.isAfter(fajr) && momentNow.isBefore(sunrise)) {
      // After Fajr → next is Sunrise
      setNextPrayer(prayersArray[1]);
      return sunrise;

    } else if (momentNow.isAfter(sunrise) && momentNow.isBefore(dhuhr)) {
      // After Sunrise → next is Dhuhr
      setNextPrayer(prayersArray[2]);
      return dhuhr;

    } else if (momentNow.isAfter(dhuhr) && momentNow.isBefore(asr)) {
      // After Dhuhr → next is Asr
      setNextPrayer(prayersArray[3]);
      return asr;

    } else if (momentNow.isAfter(asr) && momentNow.isBefore(maghrib)) {
      // After Asr → next is Maghrib
      setNextPrayer(prayersArray[4]);
      return maghrib;

    } else if (momentNow.isAfter(maghrib) && momentNow.isBefore(isha)) {
      // After Maghrib → next is Isha
      setNextPrayer(prayersArray[5]);
      return isha;

    } else {
      // After Isha → next is tomorrow's Fajr
      setNextPrayer(prayersArray[0]);
      return fajr.add(1, "day");
    }
  };

  useEffect(() => {
    if (!timings || !timings["Fajr"]) return; // wait until timings are loaded

    const interval = setInterval(() => {
      const nextPrayerTime = getNextPrayer();
      const momentNow = moment();

      const diff = moment.utc(
        moment(nextPrayerTime, "HH:mm").diff(momentNow)
      );

      const hours   = diff.hours().toString().padStart(2, "0");
      const minutes = diff.minutes().toString().padStart(2, "0");
      const seconds = diff.seconds().toString().padStart(2, "0");

      setCountdown(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, [timings]);

  return { nextPrayer, countdown };
};