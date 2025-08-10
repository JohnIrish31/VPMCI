"use client";

import { Typography, useTheme, useMediaQuery, Stack } from "@mui/material";
import { motion } from "framer-motion";

export default function AboutUsSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <motion.div
      id="about-us"
      initial={{ background: "#001F3F" }}
      animate={{
        background: ["#001F3F", "#002A5A", "#00305B", "#002A5A", "#001F3F"],
        boxShadow: [
          "0px 0px 20px rgba(255, 255, 255, 0.1)",
          "0px 0px 40px rgba(255, 255, 255, 0.2)",
          "0px 0px 60px rgba(255, 255, 255, 0.1)",
        ],
      }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      style={{
        minHeight: "calc(100vh - 250px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: "1rem",
        paddingBottom: "1rem",
      }}
    >
      <Stack
        spacing={4}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInLeft}
        >
          <Typography
            variant={isMobile ? "h4" : "h3"}
            fontWeight="bolder"
            letterSpacing={2}
            color="white"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ABOUT US
          </Typography>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <Typography
            variant={isMobile ? "body1" : "h6"}
            color="white"
            sx={{
              px: { xs: "1rem", md: "15rem" },
            }}
          >
            <span style={{ fontWeight: "bold", display: "inline" }}>
              Venture Protect Management Consultancy Inc.
            </span>{" "}
            is a premier advisory firm specializing in strategic solutions for
            businesses across various industries. With deep expertise in
            navigating regulatory landscapes, growth hacking, and custom
            technical development, we provide tailored solutions to help
            businesses scale efficiently. Our approach combines innovative
            methodologies with risk-managed business models to drive sustainable
            growth. While we are industry agnostic, we have extensive experience
            in advising and implementing strategies within the online gaming
            sector, helping service providers optimize operations, ensure
            compliance, and develop customer acquisition and retention
            frameworks. Our expertise extends to marketing strategies that
            enhance brand visibility and customer engagement for our partners.
          </Typography>
        </motion.div>
      </Stack>
    </motion.div>
  );
}
