import React, { useState,  useMemo } from "react";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

import PrayerCard from "./Prayer";
import { useCountDownTimer } from "../hooks/useCountDownTiler";

import { tunisianCities } from "../constants/cities";
import { prayerConfig } from "../constants/prayers";
import { usePrayerTimes } from "../hooks/usePrayerTimes";
import { useClock } from "../hooks/useClock";

const MainContent = () => {
  const [city, setCity] = useState({ name: "Tunis", ar: "تونس" });
  const today = useClock();
  const { timings, isLoading, error } = usePrayerTimes(city.name);

  const prayers = useMemo(
    () => prayerConfig.map((p) => ({ ...p, time: timings[p.key] })),
    [timings]
  );


const { nextPrayer, countdown } = useCountDownTimer(timings);
  return (
    <div className="container">
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <h2>{today}</h2>
          <h3 style={{ color: "white" }}>مواقيت الصلاة في {city.ar}</h3>
        </Grid>

        <Grid item xs={6}>
          <h4 style={{ color: "white" }}>الصلاة القادمة:{nextPrayer.name}</h4>
<h4 style={{ fontSize: "20px", fontWeight: "bold", color: "#FFD700" }}>
  {countdown}
</h4>
   {/* City Select */}
      <Stack direction="row" justifyContent="flex-start" style={{ marginTop: "40px" }}>
        <FormControl style={{ width: "200px" }}>
          <InputLabel  >اختر المدينة</InputLabel>
          <Select
            style={{ color: "white" }}
            value={city.name}
            label="City"
            onChange={(e) => {
              const selected = tunisianCities.find((c) => c.name === e.target.value);
              setCity(selected);
            }}
          >
            {tunisianCities.map((c) => (
              <MenuItem key={c.name} value={c.name}>
                {c.ar}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    
      
        </Grid>
      </Grid>

      <Divider style={{ borderColor: "white", marginTop: "20px", opacity: "0.3" }} />

      {/* Loading / Error / Cards */}
      {isLoading ? (
       <h3 style={{ color: "#4ade80", textAlign: "center",justifyContent :"center", marginTop: "50px" }}>
    ⏳ جاري التحميل...
  </h3>
      ) : error ? (
        <h3 style={{ color: "red", textAlign: "center", marginTop: "50px" }}>{error}</h3>
      ) : (
        
        <Stack
          direction="row"
          justifyContent="space-around"
          flexWrap="wrap"
          gap={1}
          style={{ marginTop: "50px" }}
        >
          {prayers.map((prayer, index) => (
            <PrayerCard
              key={index}
              name={prayer.name}
              time={prayer.time}
              image={prayer.image}
              isNext={prayer.key === nextPrayer?.key}
          
            />
          ))}
        </Stack>
      )}

   

    </div>
    
  );
};

export default MainContent;