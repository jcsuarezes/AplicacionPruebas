const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`PruebasCompras escuchando en http://localhost:${PORT}`);
});
