"use client";

import {
  Box,
  Typography,
  Stack,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import Globe from "../assets/globe.png";
import Star from "../assets/mission.png";
import { motion } from "framer-motion";
import Image from "next/image";

export default function MissionAndVision() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fadeInLeft = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <Box
      id="mission-and-vision"
      sx={{
        minHeight: "calc(100vh - 350px)",
        // height: "auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: "1rem",
      }}
    >
      <Grid sx={{ height: "100%", width: { xs: "100%", lg: "85%" } }} container>
        <Grid
          size={{ xs: 12, lg: 6 }}
          sx={{
            height: "100%",
          }}
        >
          <Stack
            spacing={1}
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: { xs: "end", md: "center" },
              alignItems: "center",
            }}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeInLeft}
              style={{ height: "20%", width: "90%" }}
            >
              <Paper
                sx={{
                  height: { xs: "80%", md: "100%" },
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  bgcolor: "#D0E8FF",
                  py: "1rem",
                }}
                elevation={5}
              >
                <Stack
                  spacing={{ xs: 2, lg: 4 }}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  direction="row"
                >
                  <div className="image-container">
                    <Image src={Globe} width={50} height={50} alt="vision" />
                  </div>
                  <Typography
                    variant={isMobile ? "h5" : "h4"}
                    letterSpacing={{ xs: 5, lg: 12 }}
                    fontWeight="bolder"
                  >
                    OUR VISION
                  </Typography>
                </Stack>
              </Paper>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeInRight}
              style={{ height: "60%", width: "90%" }}
            >
              <Paper
                sx={{
                  minHeight: "200px",
                  height: "100%",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  bgcolor: "#F0F8FF",
                  py: "2rem",
                }}
                elevation={5}
              >
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    px: "2rem",
                  }}
                >
                  To be the leading consultancy firm recognized for pioneering
                  impactful strategies, bridging businesses with new
                  opportunities, and setting industry standards in compliance,
                  digital transformation, and customer engagement.
                </Typography>
              </Paper>
            </motion.div>
          </Stack>
        </Grid>
        <Grid
          size={{ xs: 12, lg: 6 }}
          sx={{
            height: "100%",
            pt: { xs: "2rem", lg: "0rem" },
          }}
        >
          <Stack
            spacing={1}
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: { xs: "start", md: "center" },
              alignItems: "center",
            }}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeInLeft}
              style={{ height: "20%", width: "90%" }}
            >
              <Paper
                sx={{
                  height: { xs: "80%", md: "100%" },
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  bgcolor: "#D0E8FF",
                  py: "1rem",
                }}
                elevation={5}
              >
                <Stack
                  spacing={{ xs: 2, lg: 4 }}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                  direction="row"
                >
                  <div className="image-container">
                    <Image src={Star} width={50} height={50} alt="vision" />
                  </div>
                  <Typography
                    variant={isMobile ? "h5" : "h4"}
                    letterSpacing={{ xs: 5, lg: 12 }}
                    fontWeight="bolder"
                  >
                    OUR MISSION
                  </Typography>
                </Stack>
              </Paper>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={fadeInRight}
              style={{ height: "60%", width: "90%" }}
            >
              <Paper
                sx={{
                  minHeight: "200px",
                  height: "100%",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  bgcolor: "#F0F8FF",
                  py: "2rem",
                }}
                elevation={5}
              >
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    px: "2rem",
                  }}
                >
                  To empower businesses with strategic insights, innovative
                  solutions, and regulatory expertise that drive sustainable
                  growth and operational excellence across industries.
                </Typography>
              </Paper>
            </motion.div>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
