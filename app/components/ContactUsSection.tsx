"use client";

import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ContactUsSectionImage from "../assets/contactUsLogo.avif";

export default function ContactUsSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [showNotification, setShowNotification] = useState(false);

  const handleClick = () => {
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <Box
      id="contact-us"
      sx={{
        height: "calc(100vh - 120px)",
        backgroundImage: `url(${ContactUsSectionImage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(1, 14, 44, 0.75)",
          zIndex: 1,
        }}
      />
      <Grid
        container
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          width: "100%",
        }}
      >
        <Grid
          size={{ xs: 12, lg: 4 }}
          sx={{
            width: "100%",
            px: "2rem",
            py: "2rem",
          }}
        >
          <Grid container>
            <Grid
              sx={{
                display: "flex",
                justifyContent: { xs: "center", lg: "flex-end" },
                alignItems: "start",
              }}
              size={12}
            >
              <Typography
                variant={isMobile ? "body1" : "h4"}
                color="white"
                fontWeight="bolder"
                letterSpacing={3}
              >
                GET IN TOUCH
              </Typography>
            </Grid>
            <Grid
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                pt: { xs: 1, lg: "5rem" },
              }}
              size={12}
            >
              <Stack
                spacing={{ xs: 1, lg: 2 }}
                sx={{
                  height: "100%",
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "flex-start",
                }}
              >
                <Typography
                  variant={isMobile ? "body1" : "h5"}
                  color="white"
                  letterSpacing={3}
                  fontWeight="row"
                >
                  CONTACT US
                </Typography>
                <Typography
                  color="white"
                  variant={isMobile ? "body2" : "h6"}
                  sx={{ textAlign: "left" }}
                >
                  2/F Cliffpoint Square, Dona Julia Vargas Ave. Brgy. Ugong,
                  Pasig City, Philippines
                </Typography>
                <Typography
                  color="white"
                  variant={isMobile ? "body2" : "h6"}
                  sx={{ textAlign: "left" }}
                >
                  Email: info@ventureprotect.co
                </Typography>
                <Typography
                  color="white"
                  variant={isMobile ? "body2" : "h6"}
                  sx={{ textAlign: "left" }}
                >
                  For any inquiries or to schedule a consultation, please fill
                  out the form below, and we will get back to you promptly.
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Grid>
        <Grid
          size={{ xs: 12, lg: 8 }}
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Grid
              sx={{ width: "100%", px: { xs: 1, lg: 5 } }}
              spacing={{ xs: 1, lg: 2 }}
              container
            >
              <Grid size={{ xs: 12, lg: 6 }}>
                <TextField
                  size="small"
                  id="firstName"
                  label="First Name*"
                  variant="filled"
                  sx={{
                    width: "100%",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    "& .MuiInputBase-root": {
                      color: "white",
                      backgroundColor: "rgba(255, 255, 255, 0.3)",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "rgba(255, 255, 255, 0.5)",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiFilledInput-underline:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:hover:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:after": {
                      borderBottom: "2px solid white",
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <TextField
                  size="small"
                  id="lastName"
                  label="Last Name*"
                  variant="filled"
                  sx={{
                    width: "100%",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    "& .MuiInputBase-root": {
                      color: "white",
                      backgroundColor: "rgba(255, 255, 255, 0.3)",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "rgba(255, 255, 255, 0.5)",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiFilledInput-underline:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:hover:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:after": {
                      borderBottom: "2px solid white",
                    },
                  }}
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  size="small"
                  id="email"
                  label="Email Address*"
                  variant="filled"
                  sx={{
                    width: "100%",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    "& .MuiInputBase-root": {
                      color: "white",
                      backgroundColor: "rgba(255, 255, 255, 0.3)",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "rgba(255, 255, 255, 0.5)",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiFilledInput-underline:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:hover:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:after": {
                      borderBottom: "2px solid white",
                    },
                  }}
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  size="small"
                  id="subject"
                  label="Subject*"
                  variant="filled"
                  sx={{
                    width: "100%",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    "& .MuiInputBase-root": {
                      color: "white",
                      backgroundColor: "rgba(255, 255, 255, 0.3)",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "rgba(255, 255, 255, 0.5)",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiFilledInput-underline:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:hover:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:after": {
                      borderBottom: "2px solid white",
                    },
                  }}
                />
              </Grid>
              <Grid size={12}>
                <TextField
                  size="small"
                  multiline
                  id="message"
                  label="Message*"
                  variant="filled"
                  sx={{
                    width: "100%",

                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    "& .MuiInputBase-root": {
                      color: "white",
                      minHeight: { xs: "5rem", lg: "7rem" },
                      backgroundColor: "rgba(255, 255, 255, 0.3)",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.4)",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "rgba(255, 255, 255, 0.5)",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiFilledInput-underline:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:hover:before": {
                      borderBottom: "2px solid white",
                    },
                    "& .MuiFilledInput-underline:after": {
                      borderBottom: "2px solid white",
                    },
                  }}
                />
              </Grid>
              <Grid size={12}>
                <Button
                  onClick={handleClick}
                  variant="contained"
                  sx={{ width: "100%", py: ".8rem" }}
                >
                  SUBMIT
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "absolute",
              bottom: "10px",
              right: 0,
              transform: "translateX(-80%)",
              background: "#FFBABA",
              color: "#8B0000",
              padding: "1rem 2rem",
              borderRadius: "8px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
              zIndex: 3,
            }}
          >
            ⚠️ This feature is not functional yet, but we’ll improve it soon!
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}
