"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light", // força tema claro
    primary: {
      main: "#1976d2", // azul padrão
    },
    secondary: {
      main: "#9c27b0", // roxo
    },
  },
});

export default theme;
