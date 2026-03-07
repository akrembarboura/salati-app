import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function PrayerCard({ name, time, image, isNext, countdown }) {
  return (
    <Box sx={{ position: "relative", paddingTop: isNext ? "14px" : "0" }}>

      {/* "التالية" badge */}
      {isNext && (
        <Box sx={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          background: "linear-gradient(135deg, #22c55e, #16a34a)",
          color: "#fff",
          fontSize: "10px",
          fontWeight: 800,
          letterSpacing: "1.5px",
          padding: "3px 12px",
          borderRadius: "20px",
          boxShadow: "0 4px 10px rgba(34,197,94,0.4)",
          whiteSpace: "nowrap",
          zIndex: 10,
        }}>
          التالية
        </Box>
      )}

      <Card sx={{
        width: { xs: "28vw", sm: "160px", md: "180px" },
        minWidth: { xs: "90px", sm: "120px" },
        maxWidth: "200px",
        borderRadius: "16px",
        position: "relative",
        overflow: "visible",
        cursor: "pointer",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",

    
        background: isNext
          ? "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(16,163,74,0.1))"
          : "linear-gradient(180deg, #1e3a5f 0%, #0f2740 100%)",
        border: isNext
          ? "1.5px solid #22c55e"
          : "1.5px solid rgba(255,255,255,0.05)",
        boxShadow: isNext
          ? "0 8px 32px rgba(34,197,94,0.25), 0 0 0 4px rgba(34,197,94,0.08)"
          : "none",
        transform: isNext ? "translateY(-4px)" : "none",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: isNext
            ? "0 12px 36px rgba(34,197,94,0.35)"
            : "0 10px 25px rgba(0,0,0,0.5)",
        },
      }}>

        {/* Green dot indicator */}
        {isNext && (
          <Box sx={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#22c55e",
            boxShadow: "0 0 8px #22c55e",
            zIndex: 5,
          }} />
        )}

        <CardMedia
          sx={{
            height: { xs: "70px", sm: "90px", md: "110px" },
            objectFit: "cover",
            borderRadius: "14px 14px 0 0",
            filter: isNext ? "brightness(1.1) saturate(1.1)" : "brightness(0.85)",
          }}
          image={image}
          title={name}
        />

        <CardContent sx={{
          padding: { xs: "6px 8px", sm: "10px 12px" },
          "&:last-child": { paddingBottom: "10px" },
        }}>
          <Typography sx={{
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            fontWeight: "bold",
            color: isNext ? "#4ade80" : "white",
            textAlign: "center",
            margin: 0,
            letterSpacing: "0.05em",
          }}>
            {name}
          </Typography>

          <Typography sx={{
            fontSize: { xs: "11px", sm: "13px", md: "15px" },
            color: isNext ? "#4ade80" : "#FFD700",
            textAlign: "center",
            fontWeight: "700",
          }}>
            {time}
          </Typography>

          {/* Countdown only on next prayer */}
          {isNext && countdown && (
            <Typography sx={{
              fontSize: "11px",
              color: "#4ade80",
              textAlign: "center",
              background: "rgba(34,197,94,0.12)",
              borderRadius: "20px",
              padding: "2px 8px",
              marginTop: "4px",
              fontWeight: 600,
            }}>
              {countdown}
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}