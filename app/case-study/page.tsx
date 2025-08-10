"use client";

import { Typography, Stack, Box, Button } from "@mui/material";
import BPlogo from "../assets/BPlogo.avif";
import Image from "next/image";

export default function CaseStudySection() {
  return (
    <Box
      id="case-study"
      sx={{
        // background: "#002D62",
        height: "auto",
        width: "100%",
        p: { xs: 2, md: 4 },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            py: "1rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image src={BPlogo} width={900} alt="cover" />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Button
            onClick={() => window.open("https://www.betprotect.ph/", "_blank")}
            variant="contained"
          >
            GO TO BET PROTECT
          </Button>
        </Box>
        <Box
          sx={{
            py: "2rem",
            width: "100%",
            px: "2rem",
          }}
        >
          <Stack spacing={0.5} sx={{ px: { xs: "0rem", lg: "10rem" } }}>
            <Typography
              letterSpacing={2}
              fontWeight="bolder"
              variant="h4"
              sx={{ pb: "2rem" }}
            >
              CASE STUDY: BET PROTECT
            </Typography>
            <Typography variant="h6" fontWeight="bolder" letterSpacing={2}>
              OVERVIEW:
            </Typography>
            <Typography pb="4rem" variant="body1">
              Bet Protect is a revolutionary player acquisition and retention
              strategy designed to reshape how online gaming platforms attract
              and retain customers. Developed by Venture Protect, this
              innovative model not only enhances player engagement but also
              creates entirely new markets by appealing to both seasoned players
              and non-gamers alike.
            </Typography>

            <Typography variant="h6" fontWeight="bolder" letterSpacing={2}>
              HOW BET PROTECT EXPANDS THE GAMING MARKET:
            </Typography>
            <Typography pb="4rem" variant="body1">
              One of Bet Protect’s key strengths is its ability to introduce
              gaming to audiences who would otherwise never consider it. By
              offering leveraged gaming with loss protection, even non-gamers
              find value in participating, as they are assured that their bets
              are safeguarded while having the potential to generate steady
              month-on-month earnings. This transforms gaming from mere
              entertainment into an enticing financial opportunity,
              significantly broadening the reach of partner gaming providers.
            </Typography>

            <Typography variant="h6" fontWeight="bolder" letterSpacing={2}>
              CUSTOMER ACQUISITION & RETENTION STRATEGY:
            </Typography>
            <Typography pb="4rem" variant="body1">
              Bet Protect is a meticulously designed program that ensures daily
              player engagement. As part of the membership requirements, players
              must complete their daily leveraged gaming activity, guaranteeing
              consistent traffic for the gaming platform. The beauty of this
              model is that it creates a habitual entry point—since players are
              already engaged daily, some may opt to continue gaming beyond the
              Bet Protect model, generating additional revenue for the gaming
              provider. Strategic marketing efforts complement this approach,
              ensuring high visibility and adoption rates among target
              audiences.
            </Typography>

            <Typography variant="h6" fontWeight="bolder" letterSpacing={2}>
              PROPRIETARY PLATFORM & SYSTEM INTEGRATION:
            </Typography>
            <Typography pb="4rem" variant="body1">
              To ensure the seamless execution of Bet Protect, we built a
              proprietary system platform and integrated it into our partner
              operator’s systems. This custom-built platform provides automated
              tracking, risk management, and user engagement tools that enhance
              operational efficiency and maximize player participation. By
              seamlessly integrating Bet Protect with our partner gaming
              operators, we enabled a smooth and scalable implementation of the
              strategy, ensuring compliance, security, and an optimized user
              experience.
            </Typography>

            <Typography variant="h6" fontWeight="bolder" letterSpacing={2}>
              WHY GAMING PROVIDERS BENEFIT:
            </Typography>
            <Stack
              spacing={2}
              sx={{ px: { xs: "1rem", lg: "5rem" }, pt: "1rem", pb: "4rem" }}
            >
              <Typography variant="body1">
                • <strong>Increased Player Traffic:</strong> Players are
                required to engage daily, ensuring a constant flow of activity
                on the platform.
              </Typography>
              <Typography variant="body1">
                • <strong>Higher Conversion Potential:</strong> While the
                program initially brings in users for leveraged gaming, many are
                likely to transition into standard gameplay.
              </Typography>
              <Typography variant="body1">
                • <strong>Sustainable Growth Model:</strong> By tapping into a
                broader audience beyond traditional gamers, the platform gains a
                fresh, expanding user base that fuels long-term revenue.
              </Typography>
            </Stack>

            <Typography variant="h6" fontWeight="bolder" letterSpacing={2}>
              CONCLUSIONS:
            </Typography>
            <Typography pb="2rem" variant="body1">
              Bet Protect is more than just a promotion; it’s a game-changing
              approach to customer acquisition and retention. By integrating
              this strategy, online gaming providers unlock a new avenue of
              growth while ensuring a stable and engaged player base. Venture
              Protect’s expertise in structuring such innovative programs, along
              with strategic marketing execution, underscores our position as a
              leader in gaming consultancy, helping our partners achieve
              sustained success in an evolving industry.
            </Typography>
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
