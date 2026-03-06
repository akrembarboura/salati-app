import { useState, useEffect } from "react";
import moment from "moment";

export const useClock = () => {
  const [today, setToday] = useState("");

  useEffect(() => {
    const dateNOW = () => setToday(moment().format("MMMM Do YYYY | h"));
    dateNOW();
    const interval = setInterval(dateNOW, 1000);
    return () => clearInterval(interval); 
  }, []);

  return today;
};