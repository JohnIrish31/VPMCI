"use client";

import {
  Box,
  Typography,
  Card,
  CardContent,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import OurProject from "../assets/ourProject.jpg";

export default function ProjectsSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#E5E5E5",
        padding: "40px 0",
        height: isMobile ? "auto" : "70vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          position: "relative",
          width: "80%",
          maxWidth: "1200px",
          height: isMobile ? "auto" : "400px",
        }}
      >
        <Box
          sx={{
            backgroundImage: `url(${OurProject.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: isMobile ? "250px" : "100%",
            borderRadius: "10px",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(8, 41, 100, 0.5)",
            zIndex: 1,
          }}
        />
        <Card
          sx={{
            position: isMobile ? "relative" : "absolute",
            right: isMobile ? "0" : "-10%",
            top: isMobile ? "0" : "50%",
            transform: isMobile ? "none" : "translateY(-30%)",
            backgroundColor: "#fff",
            padding: isMobile ? "20px" : "40px",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
            borderRadius: "8px",
            width: isMobile ? "100%" : "65%",
            marginTop: isMobile ? "-50px" : "0",
            zIndex: 1000,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: "#002F6C",
                fontSize: isMobile ? "1.8rem" : "2.5rem",
              }}
            >
              Our Projects
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#002F6C",
                mt: 2,
                fontSize: isMobile ? "1.2rem" : "1.5rem",
              }}
            >
              Flagship Project:{" "}
              <span style={{ fontWeight: "bold" }}>Bet Protect</span>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mt: 2,
                color: "#002F6C",
                fontSize: isMobile ? "0.9rem" : "1rem",
              }}
            >
              A revolutionary player acquisition and retention model developed
              by Venture Protect, and operated via our in-house proprietary
              system platform.
            </Typography>
            <Typography
              onClick={() => window.open("/case-study", "_blank")}
              variant="body2"
              sx={{
                mt: 3,
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: isMobile ? "0.9rem" : "1rem",
              }}
            >
              Read More
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
