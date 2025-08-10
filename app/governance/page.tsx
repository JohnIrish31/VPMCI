"use client";

import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import AppBarVPMCI from "../components/AppBarVPMCI";
import GovernanceHeader from "../components/GovernanceHeader";
import GovernanceCards from "../components/GovernanceCards";

export default function Governance() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <Box
      sx={{
        // height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <AppBarVPMCI />
      <GovernanceHeader />
      <GovernanceCards />
    </Box>
  );
}
