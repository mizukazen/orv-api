const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;

// Dados dos personagens de ORV
const personagens = [
  { id: 1, nome: "Kim Dokja", titulo: "Leitor Onisciente", habilidade: "Histórias Incontáveis" },
  { id: 2, nome: "Yoo Joonghyuk", titulo: "Regressor", habilidade: "Força Descomunal" },
  { id: 3, nome: "Han Sooyoung", titulo: "Escritora Rebelde", habilidade: "Manipulação de Histórias" },
  { id: 4, nome: "Lee Hyunsung", titulo: "Soldado de Aço", habilidade: "Defesa Absoluta" },
  { id: 5, nome: "Shin Yoosung", titulo: "Domadora de Bestas", habilidade: "Controle de Criaturas" }
];

// Middleware para retornar JSON
app.use(express.json());

// Rota para todos os personagens ou por ID
app.get('/personagens', (req, res) => {
  const id = parseInt(req.query.id);
  if (id) {
    const p = personagens.find(p => p.id === id); //encontre personagens por id
    if (p) return res.json(p);
    return res.status(404).json({ erro: "Personagem não encontrado" });
  }
  res.json(personagens);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
