"use client";

import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { TiThMenuOutline } from "react-icons/ti";
import Image from "next/image";
import { useState } from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import { useRouter, usePathname } from "next/navigation";
import VPMCILogo from "../assets/VPMCILogo.png";

export default function AppBarVPMCI() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();
  const pathname = usePathname();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigation = (id: string) => {
    if (id === "governance") {
      router.push("/governance");
      setDrawerOpen(false);
      return;
    }

    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    } else {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }

    setDrawerOpen(false);
  };

  const menuItems = [
    { label: "HOME", id: "home-section" },
    { label: "OUR SERVICES", id: "our-services" },
    { label: "ABOUT US", id: "about-us" },
    { label: "OUR VISION AND MISSION", id: "mission-and-vision" },
    { label: "GOVERNANCE", id: "governance" },
    { label: "CONTACT", id: "contact-us" },
  ];

  return (
    <AppBar
      sx={{
        background: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "120px",
        px: 2,
      }}
      position="fixed"
    >
      <Toolbar
        sx={{ width: "100%", display: "flex", justifyContent: "space-between" }}
      >
        <Box sx={{ pl: isMobile ? 0 : "5rem" }}>
          <Image
            src={VPMCILogo}
            width={isMobile ? 200 : 350}
            height={isMobile ? 50 : 80}
            alt="logo"
          />
        </Box>

        {!isMobile ? (
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "center",
              gap: 3,
            }}
          >
            {menuItems.map((item) => (
              <Button
                key={item.label}
                onClick={() => handleNavigation(item.id)}
                sx={{
                  letterSpacing: "0.5px",
                  fontWeight: 500,
                  color: "black",
                  textTransform: "uppercase",
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        ) : (
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ color: "black" }}
          >
            <TiThMenuOutline />
          </IconButton>
        )}
      </Toolbar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <List>
            {menuItems.map((item) => (
              <ListItem
                key={item.label}
                onClick={() => handleNavigation(item.id)}
                component="button"
                sx={{ textAlign: "center", cursor: "pointer" }}
              >
                <ListItemText primary={item.label} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
