import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function PrayerCard({ name, time, image }) {
  return (
    <Card
      sx={{
        width: "200px",
        transition: "0.3s",
          borderRadius: "9",
       
        "&:hover": {
          transform: "scale(1.05)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        },
      }}
    >
      <CardMedia
        sx={{ height: 90 }}
        image={image}
        title={name}
      />

      <CardContent>
        <Typography gutterBottom variant="h5">
          {name}
        </Typography>

        <Typography variant="body1">
          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}