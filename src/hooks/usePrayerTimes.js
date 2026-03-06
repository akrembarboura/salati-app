import { useState, useEffect } from "react";
import axios from "axios";

export const usePrayerTimes = (city) => {
  const [timings, setTimings] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTimings = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Tunisia&method=2`
        );
        setTimings(res.data.data.timings);
      } catch (error) {
        setError("فشل تحميل مواقيت الصلاة، حاول مجددًا");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTimings();
  }, [city]);

  return { timings, isLoading, error };
};