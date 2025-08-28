"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        <ThemeProvider theme={theme}>
          {/* CssBaseline reseta estilos para ficar uniforme */}
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
