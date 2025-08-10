"use client";

import { Box, Typography, Stack, Paper } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { motion } from "framer-motion";
import { FaCheckSquare } from "react-icons/fa";

export default function OurServicesSection() {
  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <Box
      id="our-services"
      sx={{
        maxHeight: "calc(100vh - 120px)",
        height: "100%",
        width: "100%",
        display: "flex",
        alignItems: "center",
        marginY: { xs: "150px", lg: "0px" },
      }}
    >
      <Grid sx={{ height: "100%", width: "100%" }} container>
        <Grid
          sx={{
            background: "#EAF4F6",
            display: "flex",
            justifyContent: { xs: "center", lg: "flex-end" },
            alignItems: "start",
            px: "1rem",
            py: "2rem",
            width: "100%",
          }}
          size={{ xs: 12, lg: 4 }}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <Typography
              variant="h4"
              fontWeight="bolder"
              color="#00305B"
              letterSpacing={5}
            >
              OUR SERVICES
            </Typography>
          </motion.div>
        </Grid>
        <Grid size={{ xs: 12, lg: 8 }} sx={{ height: "100%", width: "100%" }}>
          <Stack sx={{ height: "100%", width: "100%" }}>
            {[
              [
                {
                  title: "REGULATORY & COMPLIANCE ADVISORY",
                  description:
                    "We help businesses operate within legal frameworks while maximizing efficiency and profitability.",
                },
                {
                  title: "GROWTH HACKING & CUSTOMER ACQUISITION",
                  description:
                    "We create targeted approaches to accelerate user growth and retention.",
                },
              ],
              [
                {
                  title: "CUSTOM TECHNICAL DEVELOPMENT & SOLUTIONS",
                  description:
                    "Tailored technology solutions that optimize operations and enhance customer experience.",
                },
                {
                  title: "GAMING INDUSTRY CONSULTING",
                  description:
                    "With proven expertise in online gaming, we assist operators in implementing high-impact customer acquisition and retention strategies.",
                },
              ],
            ].map((row, rowIndex) => (
              <Grid
                key={rowIndex}
                container
                sx={{ display: "flex", justifyContent: "center" }}
              >
                {row.map((service, index) => (
                  <Grid
                    key={service.title}
                    size={{ xs: 12, lg: 6 }}
                    sx={{
                      display: "flex",
                      width: "100%",
                      height: "100%",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 2,
                    }}
                  >
                    <motion.div
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      variants={{
                        hidden: { opacity: 0, y: 50 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.8, delay: index * 0.2 },
                        },
                      }}
                    >
                      <Stack
                        spacing={0.5}
                        sx={{
                          textAlign: "center",
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Paper
                          elevation={3}
                          sx={{
                            padding: "1rem",
                            height: "80px",
                            maxWidth: "500px",
                            width: "95%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "#D0E8FF",
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                          >
                            <FaCheckSquare color="#FFBE4C" />
                            <Typography
                              fontWeight="bolder"
                              letterSpacing={1}
                              color="#1E486E"
                              sx={{ fontSize: { xs: "1rem", md: "1.1rem" } }}
                            >
                              {service.title}
                            </Typography>
                          </Stack>
                        </Paper>
                        <Paper
                          elevation={3}
                          sx={{
                            height: "110px",
                            maxWidth: "500px",
                            width: "95%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "#F0F8FF",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              px: { xs: "1rem", md: "2rem" },
                              textAlign: "center",
                            }}
                            color="#1E486E"
                          >
                            {service.description}
                          </Typography>
                        </Paper>
                      </Stack>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
