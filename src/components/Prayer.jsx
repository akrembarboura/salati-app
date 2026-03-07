import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function PrayerCard({ name, time, image }) {
  return (
    <Card
      sx={{
        width: { xs: "28vw", sm: "160px", md: "180px" },
        minWidth: { xs: "90px", sm: "120px" },
        maxWidth: "200px",
        borderRadius: "16px",
        background: "linear-gradient(180deg, #1e3a5f 0%, #0f2740 100%)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
        },
      }}
    >
      <CardMedia
        sx={{
          height: { xs: "70px", sm: "90px", md: "110px" },
          objectFit: "cover",
        }}
        image={image}
        title={name}
      />

      <CardContent sx={{ padding: { xs: "6px 8px", sm: "10px 12px" }, "&:last-child": { paddingBottom: "10px" } }}>
        <Typography
          gutterBottom
          sx={{
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            fontWeight: "bold",
            color: "white",
            textAlign: "center",
            margin: 0,
          }}
        >
          {name}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "11px", sm: "13px", md: "15px" },
            color: "#FFD700",
            textAlign: "center",
            fontWeight: "600",
          }}
        >
          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}