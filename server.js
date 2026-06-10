const express = require('express');
const mysql   = require('mysql2');
const bcrypt  = require('bcrypt');
const cors    = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('HTML_LIMPIO'));

const db = mysql.createConnection({
  host:     'localhost',
  user:     'root',
  password: 'celiaviales1#',   
  database: 'rinformacion'          
});

db.connect((err) => {
  if (err) {
    console.error('Error al conectar a MySQL:', err.message);
    return;
  }
  console.log('Conectado a la base de datos rinformacion');
});

app.post('/registro', async (req, res) => {
  const { username, email, password } = req.body;

  // Validaciones básicas
  if (!username || !password) {
    return res.json({ ok: false, mensaje: 'Faltan datos requeridos.' });
  }
  if (username.length < 3) {
    return res.json({ ok: false, mensaje: 'El usuario debe tener al menos 3 caracteres.' });
  }
  if (password.length < 6) {
    return res.json({ ok: false, mensaje: 'La contraseña debe tener al menos 6 caracteres.' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    const sql = 'INSERT INTO usuarios (username, email, password) VALUES (?, ?, ?)';
    db.query(sql, [username, email, hash], (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.json({ ok: false, mensaje: 'Ese nombre de usuario ya existe.' });
        }
        console.error('Error al registrar:', err);
        return res.json({ ok: false, mensaje: 'Error al guardar en la base de datos.' });
      }
      res.json({ ok: true, mensaje: `Registro exitoso. Bienvenido, ${username}!` });
    });

  } catch (error) {
    console.error('Error en registro:', error);
    res.json({ ok: false, mensaje: 'Error interno del servidor.' });
  }
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ ok: false, mensaje: 'Ingresa tu usuario y contraseña.' });
  }

  const sql = 'SELECT * FROM usuarios WHERE username = ?';
  db.query(sql, [username], async (err, resultados) => {
    if (err) {
      console.error('Error en login:', err);
      return res.json({ ok: false, mensaje: 'Error al consultar la base de datos.' });
    }

    if (resultados.length === 0) {
      return res.json({ ok: false, mensaje: 'Usuario no encontrado.' });
    }

    const usuario = resultados[0];

    const coincide = await bcrypt.compare(password, usuario.password);

    if (!coincide) {
      return res.json({ ok: false, mensaje: 'Contraseña incorrecta.' });
    }

    res.json({ ok: true, mensaje: `Bienvenido de nuevo, ${usuario.username}!` });
  });
});



app.post('/consulta', (req, res) => {
  const { nombre, correo, tema, mensaje } = req.body;

  if (!nombre || !correo || !tema || !mensaje) {
    return res.json({ ok: false, mensaje: 'Faltan campos obligatorios.' });
  }

  const sql = 'INSERT INTO consultas (nombre, correo, tema, mensaje) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, correo, tema, mensaje], (err) => {
    if (err) {
      console.error('Error al guardar consulta:', err);
      return res.json({ ok: false, mensaje: 'Error al guardar en la base de datos.' });
    }
    res.json({ ok: true, mensaje: 'Consulta recibida correctamente.' });
  });
});

app.post('/contacto', (req, res) => {
  const { nombre, apellido, correo, asunto, mensaje } = req.body;

  if (!nombre || !correo || !asunto || !mensaje) {
    return res.json({ ok: false, mensaje: 'Faltan campos obligatorios.' });
  }

  const sql = 'INSERT INTO contactos (nombre, apellido, correo, asunto, mensaje) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [nombre, apellido || '', correo, asunto, mensaje], (err) => {
    if (err) {
      console.error('Error al guardar contacto:', err);
      return res.json({ ok: false, mensaje: 'Error al guardar en la base de datos.' });
    }
    res.json({ ok: true, mensaje: 'Mensaje recibido correctamente.' });
  });
});


app.listen(3000, () => {
  console.log(' Servidor corriendo en http://localhost:3000');
  console.log('   - POST /registro  → para crear usuarios');
  console.log('   - POST /login     → para iniciar sesión');
  console.log('   - POST /consulta  → para guardar consultas');
  console.log('   - POST /contacto  → para guardar mensajes de contacto');
});
