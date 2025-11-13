import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny"; // Correct Sunny icon name

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1673191898695-8252d409d82c?auto=format&fit=crop&q=60&w=500";
  const HOT_URL =
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&q=80&w=800";
  const COLD_URL =
    "https://images.unsplash.com/photo-1608889179119-b48b02f8c1b6?auto=format&fit=crop&q=80&w=800";
  const RAIN_URL =
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800";

  // choose image & icon dynamically
  const getWeatherIcon = () => {
    if (info.humidity > 80) return <ThunderstormIcon sx={{ color: "gray" }} />;
    if (info.temp > 15) return <WbSunnyIcon sx={{ color: "orange" }} />;
    return <AcUnitIcon sx={{ color: "skyblue" }} />;
  };

  const getWeatherImage = () => {
    if (info.humidity > 80) return RAIN_URL;
    if (info.temp > 15) return HOT_URL;
    return COLD_URL;
  };

  return (
    <div className="InfoBox">
      <h1>Weather Info - {info.weather}</h1>

      <Card sx={{ maxWidth: 345, margin: "auto", boxShadow: 3 }}>
        <CardMedia
          component="img"
          alt="weather"
          height="140"
          image={getWeatherImage()}
        />
        <CardContent>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
            }}
          >
            {info.city} {getWeatherIcon()}
          </Typography>

          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Temperature: {info.temp}°C <br />
            Feels Like: {info.feelslike}°C <br />
            Humidity: {info.humidity}% <br />
            Condition: {info.weather}
          </Typography>
        </CardContent>

        <CardActions>
          <Button size="small">Share</Button>
          <Button size="small">Learn More</Button>
        </CardActions>
      </Card>
    </div>
  );
}
