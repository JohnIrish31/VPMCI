"use client";

import { Box, Typography } from "@mui/material";
import AppBarVPMCI from "./components/AppBarVPMCI";
import HomeSection from "./components/HomeSection";
import OurServicesSection from "./components/OurServicesSection";
import AboutUsSection from "./components/AboutUsSection";
import MissionAndVision from "./components/MissionAndVision";
import GetStartSection from "./components/GetStartSection";
import ContactUsSection from "./components/ContactUsSection";
import { useEffect, useState } from "react";
import OurProjectsSection from "./components/OurProjectsSection";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100); // delay to ensure layout is ready
      }
    }
  }, []);

  if (!isMounted) return null;
  return (
    <Box
      sx={{
        // height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <AppBarVPMCI />
      <HomeSection />
      <OurServicesSection />
      <AboutUsSection />
      <MissionAndVision />
      <OurProjectsSection />
      <GetStartSection />
      <ContactUsSection />
      <Box
        component="footer"
        sx={{
          mt: "auto",
          py: 2,
          textAlign: "center",
          backgroundColor: "#001F3F",
          color: "white",
        }}
      >
        <Typography variant="body2">
          © 2025 by Venture Protect Management and Consultancy Inc.
        </Typography>
      </Box>
    </Box>
  );
}
