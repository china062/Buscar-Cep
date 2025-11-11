"use client";

import { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Busca() {
  const [cep, setCep] = useState("");

  const handleSearch = () => {
    if (!cep.trim()) {
      alert("Por favor, insira um CEP válido.");
      return;
    }
    console.log("Buscando informações do CEP:", cep);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ff4081, #651fff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: "100%",
          maxWidth: 500,
          borderRadius: 4,
          padding: 4,
          bgcolor: "rgba(255,255,255,0.95)",
        }}
      >
        <Grid
          container
          spacing={3}
          direction="column"
          alignItems="center"
          justifyContent="center"
        >
          {/* Título */}
          <Grid>
            <Typography
              variant="h4"
              component="h1"
              align="center"
              fontWeight="bold"
              sx={{
                color: "#651fff",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <LocationOnIcon sx={{ fontSize: 35 }} /> Busca de CEP
            </Typography>
          </Grid>

          {/* Descrição */}
          <Grid>
            <Typography align="center" color="text.secondary">
              Nesta página você pode buscar informações sobre o seu CEP.
            </Typography>
          </Grid>

          {/* Campo e botão de busca */}
          <Grid
            container
            spacing={2}
            justifyContent="center"
            alignItems="center"
          >
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                label="Digite o CEP"
                variant="outlined"
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                inputProps={{ maxLength: 9 }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Button
                fullWidth
                variant="contained"
                color="secondary"
                size="large"
                startIcon={<SearchIcon />}
                sx={{
                  bgcolor: "#ff4081",
                  "&:hover": { bgcolor: "#f50057" },
                }}
                onClick={handleSearch}
              >
                Buscar
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
