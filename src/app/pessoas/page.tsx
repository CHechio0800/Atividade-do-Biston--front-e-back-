"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

interface Pessoa {
  id: number;
  nome: string;
  idade: number;
  telefone: string;
}

export default function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // 🔹 Carregar pessoas ao abrir página
  useEffect(() => {
    carregarPessoas();
  }, []);

  const carregarPessoas = async () => {
    try {
      const res = await fetch("http://localhost:4000/pessoas");
      const data = await res.json();
      setPessoas(data);
    } catch (err) {
      console.error("Erro ao carregar pessoas", err);
    }
  };

  const handleOpen = (pessoa?: Pessoa) => {
    if (pessoa) {
      setEditandoId(pessoa.id);
      setNome(pessoa.nome);
      setIdade(String(pessoa.idade));
      setTelefone(pessoa.telefone);
    } else {
      setEditandoId(null);
      setNome("");
      setIdade("");
      setTelefone("");
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSalvar = async () => {
    if (!nome || !idade || !telefone) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      if (editandoId) {
        // 🔹 Atualizar pessoa
        await fetch(`http://localhost:4000/pessoas/${editandoId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, idade: Number(idade), telefone }),
        });
      } else {
        // 🔹 Criar pessoa
        await fetch("http://localhost:4000/pessoas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome, idade: Number(idade), telefone }),
        });
      }

      carregarPessoas();
      handleClose();
    } catch (err) {
      console.error("Erro ao salvar pessoa", err);
    }
  };

  const handleExcluir = async (id: number) => {
    try {
      await fetch(`http://localhost:4000/pessoas/${id}`, {
        method: "DELETE",
      });
      carregarPessoas();
    } catch (err) {
      console.error("Erro ao excluir pessoa", err);
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Gestão de Pessoas
      </Typography>
      <Button variant="contained" color="success" onClick={() => handleOpen()}>
        Adicionar Pessoa
      </Button>

      <Table sx={{ mt: 3 }}>
        <TableHead>
          <TableRow>
            <TableCell>Nome</TableCell>
            <TableCell>Idade</TableCell>
            <TableCell>Telefone</TableCell>
            <TableCell>Ações</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {pessoas.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.nome}</TableCell>
              <TableCell>{p.idade}</TableCell>
              <TableCell>{p.telefone}</TableCell>
              <TableCell>
                <IconButton color="primary" onClick={() => handleOpen(p)}>
                  <Edit />
                </IconButton>
                <IconButton color="error" onClick={() => handleExcluir(p.id)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          {editandoId ? "Editar Pessoa" : "Adicionar Pessoa"}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Nome"
            fullWidth
            margin="dense"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <TextField
            label="Idade"
            type="number"
            fullWidth
            margin="dense"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
          />
          <TextField
            label="Telefone"
            fullWidth
            margin="dense"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSalvar} variant="contained" color="primary">
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
