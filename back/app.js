const express = require('express');
const cors = require('cors');
const session = require('express-session')
const mysql = require('mysql2/promise');

const db = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'twitter',
};

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: '1234',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));



//------------------------- Registrar usuarios -------------------------
app.post('/registrar', async (req, res) => {

    //Verificacion de los campos
    const {nombre, correo} = req.body
    console.log(nombre, correo)

    let conect

    try{
        conect = await mysql.createConnection(db) 

        const [RegiRow] = await conect.execute('SELECT * FROM usuarios WHERE `nombre_usuario`= ? AND `email` = ?', [nombre, correo])

        if(RegiRow.length>0){
            return res.status(200).json({
                success:true,
                message: 'usuario ya existe'
            })
        }

        await conect.execute(
            'INSERT INTO usuarios (nombre_usuario, email) VALUES(?,?)',
            [nombre, correo]
        );

        return res.status(201).json({
            success:true,
            message:'Usuario Registrado', 
            data:{
                nombre, correo
            }
        })

    }
    catch(error){
        console.error('Error:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
    finally{
        if(conect) await conect.end()
    }
})




//------------------------- Iniciar sesion -------------------------
app.post('/iniciar_sesion', async (req, res) => {
    const { nombre, correo } = req.body;

    let conect

    try{
        conect = await mysql.createConnection(db);
        const [UsuRow] = await conect.execute('SELECT * FROM usuarios WHERE `nombre_usuario`= ? AND `email` = ?', [nombre, correo])

        if (UsuRow.length > 0){

            const usuario = UsuRow[0]
            req.session.nombre = usuario.nombre_usuario
            req.session.correo = usuario.email
            
            res.status(200).json({
                success:true,
                message:`Bienvenido ${usuario.nombre_usuario}`,
                data:{
                    id_usuario: usuario.id_usuario, 
                    nombre: usuario.nombre_usuario, 
                    correo: usuario.email
                }
            })
        }
        else {
            res.status(404).json({
                success:false,
                message:'Usuario no encontrado'
            })
        }
        await conect.end();

    }
    catch(error){
        console.error('Error:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
    finally{
        if(conect) await conect.end()
    }
})



//------------------------- Cerrar Sesion -------------------------
app.post('/cerrar_sesion' , async (req, res) => {

    req.session.destroy((err) => {
        if(err){
            console.error(err)
            res.status(500).json({
                success:false,
                message:'Error al cerrar sesion'
            })
        }
        else{
            res.status(201).json({
                success:true,
                message:'Sesion cerrada'
            })
        }
    })
})


//------------------------- Crear Post -------------------------

app.post('/crear_post', async (req, res) => {
    const { id_usuario, contenido } = req.body;
    if (!id_usuario || !contenido) {
        return res.status(400).json({ success: false, message: "Faltan datos" });
    }

    let conect;
    try {
        conect = await mysql.createConnection(db);
        await conect.execute(
            'INSERT INTO posts (id_usuario_2, contenido) VALUES (?, ?)',
            [id_usuario, contenido]
        );
        res.status(201).json({ success: true, message: "Post creado" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error interno del servidor" });
    } finally {
        if (conect) await conect.end();
    }
});



// Cargar Posts
app.get('/posts', async (req, res) => {
  let connection;

  try {
    connection = await mysql.createConnection(db);

    const [rows] = await connection.execute(
      `SELECT posts.id_post, posts.contenido, usuarios.nombre_usuario FROM posts JOIN usuarios ON posts.id_usuario_2 = usuarios.id_usuario`
    );
    res.json(rows);

  } 
  catch (error) {
    console.error('Error al obtener posts:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  } 
  finally {
    if (connection) {
      await connection.end();
    }
  }
});



// Ruta para crear un post
app.post('/posts', async (req, res) => {
  const { id_usuario, contenido } = req.body;

  if (!id_usuario || !contenido) {
    return res.status(400).json({ message: 'Faltan datos: id_usuario y contenido son requeridos' });
  }

  let connection;

  try {
    connection = await mysql.createConnection(db);

    const [result] = await connection.execute(
      'INSERT INTO posts (id_usuario, contenido) VALUES (?, ?)',
      [id_usuario, contenido]
    );

    res.status(201).json({
      id: result.insertId,
      id_usuario,
      contenido,
    });
  } 
  catch (error) {
    console.error('Error al crear post:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  } 
  finally {
    if (connection) {
      await connection.end();
    }
  }
});


app.listen(5000, () => {
  console.log('Servidor ok');
});
