"use client";

import {
  Typography,
  Stack,
  Box,
  Button,
  useTheme,
  useMediaQuery,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import CreateIcon from "@mui/icons-material/Create";
import LoginIcon from "@mui/icons-material/Login";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import BPlogo from "../assets/BPlogo.avif";
import Image from "next/image";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { ExpandMore } from "@mui/icons-material";

export default function CaseStudySection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      id="case-study"
      sx={{
        height: "auto",
        width: "100%",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            py: { xs: "0.5rem", md: "1rem" },
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            src={BPlogo}
            width={900}
            height={300}
            alt="cover"
            style={{ width: "100%", height: "auto" }}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: { xs: 2, md: 4 },
          }}
        >
          <Button
            onClick={() => window.open("https://www.betprotect.ph/", "_blank")}
            variant="contained"
            sx={{
              padding: { xs: "8px 16px", sm: "10px 20px" },
            }}
          >
            GO TO BET PROTECT
          </Button>
        </Box>
        <Box
          sx={{
            py: "2rem",
            width: "100%",
            px: { xs: "1rem", md: "2rem" },
          }}
        >
          <Stack spacing={1} sx={{ px: { xs: "0rem", lg: "10rem" } }}>
            <Typography
              letterSpacing={2}
              fontWeight="bolder"
              variant={isMobile ? "body1" : "h4"}
              sx={{
                pb: "2rem",
              }}
            >
              FREQUENTLY ASKED QUESTIONS
            </Typography>
            <Typography
              variant={isMobile ? "body1" : "h6"}
              fontWeight="bolder"
              sx={{
                pb: "1rem",
              }}
            >
              HOW TO REGISTER:
            </Typography>

            <Timeline sx={{ pb: "2rem" }} position="alternate">
              <TimelineItem>
                <TimelineOppositeContent sx={{ m: "auto 0" }}>
                  <Typography
                    color="#616161"
                    variant={isMobile ? "caption" : "body2"}
                  >
                    Click the "GO TO BET PROTECT" Button above
                  </Typography>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot>
                    <LanguageIcon />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "24px", px: 2 }}>
                  <Typography
                    variant={isMobile ? "caption" : "h6"}
                    component="span"
                  >
                    Go to the betprotect.ph website.
                  </Typography>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot color="primary">
                    <AdsClickIcon />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "24px", px: 2 }}>
                  <Typography
                    variant={isMobile ? "caption" : "h6"}
                    component="span"
                  >
                    Click the Sign Up button.
                  </Typography>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineOppositeContent
                  sx={{
                    m: "auto 0",
                  }}
                >
                  <Stack>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Full Name
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Username
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Email Address
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Mobile Number
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Password
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Referral Code (if applicable)
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      PIN Code
                    </Typography>
                  </Stack>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot color="primary" variant="outlined">
                    <CreateIcon />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "70px", px: 2 }}>
                  <Typography
                    variant={isMobile ? "caption" : "h6"}
                    component="span"
                  >
                    Fill out the following information:
                  </Typography>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot color="secondary">
                    <ThumbUpAltIcon />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "24px", px: 2 }}>
                  <Typography
                    variant={isMobile ? "caption" : "h6"}
                    component="span"
                  >
                    Agree to the Terms & Conditions.
                  </Typography>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot color="success">
                    <CheckCircleOutlineIcon />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "24px", px: 2 }}>
                  <Typography
                    variant={isMobile ? "caption" : "h6"}
                    component="span"
                  >
                    Click Register.
                  </Typography>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem>
                <TimelineOppositeContent
                  sx={{
                    m: "auto 0",
                  }}
                >
                  <Stack>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Username
                    </Typography>
                    <Typography
                      color="#616161"
                      variant={isMobile ? "caption" : "body2"}
                    >
                      Nominated Password
                    </Typography>
                  </Stack>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot color="warning">
                    <LoginIcon />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "70px", px: 2 }}>
                  <Typography
                    variant={isMobile ? "caption" : "h6"}
                    component="span"
                  >
                    LOGIN
                  </Typography>
                </TimelineContent>
              </TimelineItem>
            </Timeline>
            <Accordion sx={{ background: "whiteSmoke" }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography
                  variant={isMobile ? "caption" : "body1"}
                  fontWeight="bolder"
                >
                  I Forgot my Username and Password.
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={3}>
                  <Stack>
                    <Typography
                      variant={isMobile ? "caption" : "body1"}
                      sx={{ pb: "1rem" }}
                      fontWeight="bolder"
                    >
                      For Username Recovery:
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      1. Go to the Sign-In page on the BP platform.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      2. Click the "Forgot Username and PIN" Button
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      3. Input your Bet Protect registered email address. The
                      One-Time PIN (OTP) will be sent to this email.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      4. Check your email for the 6-digit One-Time PIN (OTP),
                      enter it in the provided field, and click the "Verify"
                      button.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      5. Once the OTP is verified, you can proceed to change
                      your username. Ensure that the new username is at least 8
                      characters long.
                    </Typography>
                  </Stack>
                  <Stack>
                    <Typography
                      variant={isMobile ? "caption" : "body1"}
                      sx={{ pb: "1rem" }}
                      fontWeight="bolder"
                    >
                      For Password Recovery:
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      1. Complete the same steps as Username Recovery (steps 1
                      to 4).
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      2. Set a New Password
                    </Typography>
                    <Typography
                      sx={{ pl: "1rem" }}
                      variant={isMobile ? "caption" : "body1"}
                    >
                      • Once the OTP is verified, you will be prompted to create
                      a new password.
                    </Typography>
                    <Typography
                      sx={{ pl: "1rem" }}
                      variant={isMobile ? "caption" : "body1"}
                    >
                      • Ensure the new password is between 8 to 16 characters
                      long and secure.
                    </Typography>
                  </Stack>
                </Stack>
              </AccordionDetails>
            </Accordion>
            <Accordion sx={{ background: "whiteSmoke" }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography
                  variant={isMobile ? "caption" : "body1"}
                  fontWeight="bolder"
                >
                  How to Change Password and PIN?
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={3}>
                  <Stack>
                    <Typography
                      variant={isMobile ? "caption" : "body1"}
                      sx={{ pb: "1rem" }}
                      fontWeight="bolder"
                    >
                      Changing Your Password:
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      1. Go to Account Settings and select "Change Password"
                      from the options.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      2. Enter Your Old Password
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      3. Enter your new password (ensure it’s at least 8
                      characters long).
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      4. Re-enter your new password to confirm it and click the
                      "Update" button.
                    </Typography>
                  </Stack>
                  <Stack>
                    <Typography
                      variant={isMobile ? "caption" : "body1"}
                      sx={{ pb: "1rem" }}
                      fontWeight="bolder"
                    >
                      Changing Your PIN:
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      1. Go to Account Settings and select "Change PIN".
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      2. Enter Your Old 4-Digit PIN
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      3. Enter your new 4-digit PIN
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      4. Re-enter your new PIN to confirm it and click the
                      "Update" button.
                    </Typography>
                  </Stack>
                </Stack>
              </AccordionDetails>
            </Accordion>
            <Accordion sx={{ background: "whiteSmoke" }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography
                  variant={isMobile ? "caption" : "body1"}
                  fontWeight="bolder"
                >
                  How to Deposit through Payment Service Provider (PSP)?
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={3}>
                  <Stack>
                    <Typography
                      variant={isMobile ? "caption" : "body1"}
                      sx={{ pb: "1rem" }}
                      fontWeight="bolder"
                    >
                      Fortune Pay:
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      1. Click the Deposit button.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      2. Select Online Payment.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      3. Enter the Desired Amount..
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      4. Click the Proceed button.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      5. Choose Fortune Pay as your payment method.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      6. Click Pay.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      7. Pay via OTP:
                    </Typography>
                    <Typography
                      sx={{ pl: "1rem" }}
                      variant={isMobile ? "caption" : "body1"}
                    >
                      • Enter your Fortune Pay mobile number.
                    </Typography>
                    <Typography
                      sx={{ pl: "1rem" }}
                      variant={isMobile ? "caption" : "body1"}
                    >
                      • Request OTP (One-Time Password).
                    </Typography>
                    <Typography
                      sx={{ pl: "1rem" }}
                      variant={isMobile ? "caption" : "body1"}
                    >
                      • Enter the 6-digit OTP.
                    </Typography>
                    <Typography
                      sx={{ pl: "1rem" }}
                      variant={isMobile ? "caption" : "body1"}
                    >
                      • Click Pay Now.
                    </Typography>
                  </Stack>
                  <Stack>
                    <Typography
                      variant={isMobile ? "caption" : "body1"}
                      fontWeight="bolder"
                      sx={{ pb: "1rem" }}
                    >
                      PayNet:
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      1. Click the Deposit button.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      2. Select Online Payment.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      3. Enter the Desired Amount.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      4. Click the Proceed button.
                    </Typography>
                    <Typography variant={isMobile ? "caption" : "body1"}>
                      5. Choose Fortune Pay as your payment method.
                    </Typography>
                  </Stack>
                </Stack>
              </AccordionDetails>
            </Accordion>
            <Accordion sx={{ background: "whiteSmoke" }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography
                  variant={isMobile ? "caption" : "body1"}
                  fontWeight="bolder"
                >
                  How to Deposit through Over the Counter?
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack>
                  <Typography variant={isMobile ? "caption" : "body1"}>
                    1. Click the Deposit button.
                  </Typography>
                  <Typography variant={isMobile ? "caption" : "body1"}>
                    2. Select Over the Counter.
                  </Typography>
                  <Typography variant={isMobile ? "caption" : "body1"}>
                    3. Enter the Desired Amount.
                  </Typography>
                  <Typography variant={isMobile ? "caption" : "body1"}>
                    4. Click the Proceed button.
                  </Typography>
                  <Typography variant={isMobile ? "caption" : "body1"}>
                    5.The system will generate a Unique Code that you need to
                    present when settling the payment.
                  </Typography>
                </Stack>
              </AccordionDetails>
            </Accordion>
          </Stack>
        </Box>
        <Box
          sx={{
            width: "100%",
            px: { xs: "2rem", md: "5rem" },
          }}
        >
          <Typography color="black">
            © 2025 by Venture Protect Management and Consultancy Inc
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
