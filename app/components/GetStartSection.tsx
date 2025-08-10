"use client";

import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import GetStartSectionImage from "../assets/getStartSectionLogo.avif";

export default function GetStartSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleClick = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box
      sx={{
        height: "calc(100vh - 120px)",
        backgroundImage: `url(${GetStartSectionImage.src})`,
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
            style={{
              background: "#001F3F",
              paddingTop: "1rem",
              paddingBottom: "1rem",
            }}
          >
            <Typography
              variant={isMobile ? "h6" : "h2"}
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
              Ready to elevate your business?
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            style={{ paddingTop: "2rem" }}
          >
            <Button
              variant="contained"
              sx={{ p: "1rem", background: "#001F3F", width: "50%" }}
              onClick={() => handleClick("contact-us")}
            >
              GET STARTED NOW
            </Button>
          </motion.div>
        </motion.div>
      </Box>
    </Box>
  );
}
