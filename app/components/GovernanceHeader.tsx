"use client";

import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import GovernanceBG from "../assets/governanceHeader.jpg";

export default function GovernanceHeader() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        height: "50vh",
        marginTop: "120px",
        backgroundImage: `url(${GovernanceBG.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        display: "flex",
        justifyContent: "flex-start",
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
              GOVERNANCE
            </Typography>
          </motion.div>
        </motion.div>
      </Box>
    </Box>
  );
}
