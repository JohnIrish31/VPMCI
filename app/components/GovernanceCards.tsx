"use client";

import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import Annual from "../assets/annual.jpg";
import Manual from "../assets/manual.jpg";
import Board from "../assets/board.jpg";
import Ethic from "../assets/ethic.jpg";
import Social from "../assets/social.jpg";
import Risk from "../assets/risk.jpg";
import Policy from "../assets/policy.jpg";

export default function GovernanceCards() {
  return (
    <Box
      sx={{
        px: 4,
        py: 6,
        background: "whiteSmoke",
      }}
    >
      <Grid
        container
        spacing={4}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Annual.src}
              alt="Annual background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Annual Corporate Governance Report
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            onClick={() => {
              const pdfUrl =
                "/pdfs/MANUAL ON CORPORATE GOVERNANCE OF VENTURE PROTECT.pdf";
              window.open(pdfUrl, "_blank", "noopener,noreferrer");
              const link = document.createElement("a");
              link.href = pdfUrl;
              link.download = "MANUAL_ON_CORPORATE_GOVERNANCE.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Manual.src}
              alt="Governance background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Manual on Corporate Governance
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Board.src}
              alt="Governance background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Board Committees
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Ethic.src}
              alt="Governance background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Code of Business Conduct and Ethics
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Social.src}
              alt="Governance background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Corporate Social Responsibility
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Risk.src}
              alt="Governance background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Enterprise Risk Management
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              cursor: "pointer",
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={Policy.src}
              alt="Governance background"
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography
                gutterBottom
                variant="body1"
                component="div"
                fontWeight="bolder"
              >
                Company Policies
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
