"use client";

import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import HomeBG from "../assets/homeBG.avif";

export default function HomeSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      id="home-section"
      sx={{
        height: "calc(100vh - 120px)",
        marginTop: "120px",
        backgroundImage: `url(${HomeBG.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 3,
      }}
    >
      <Box sx={{ height: "auto" }}>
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "90vw",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          >
            <Typography
              variant={isMobile ? "h4" : "h2"}
              fontWeight="bold"
              color="white"
              sx={{
                textTransform: "uppercase",
                letterSpacing: 1,
                lineHeight: 1.2,
                textShadow: "2px 2px 10px rgba(0, 0, 0, 0.5)",
                maxWidth: "85%",
                mx: "auto",
              }}
            >
              NICHE MANAGEMENT{"\n"}AND CONSULTANCY FIRM
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
          >
            <Typography
              variant={isMobile ? "h6" : "h4"}
              fontWeight="medium"
              color="white"
              sx={{
                mt: 2,
                maxWidth: "85%",
                mx: "auto",
                lineHeight: 1.5,
                textShadow: "1px 1px 8px rgba(0, 0, 0, 0.4)",
                opacity: 0.9,
              }}
            >
              Specializing in Growth Strategy, Tech, and Marketing
            </Typography>
          </motion.div>
        </motion.div>
      </Box>
    </Box>
  );
}
