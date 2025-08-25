-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 26-08-2025 a las 01:26:04
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `twitter`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `posts`
--

CREATE TABLE `posts` (
  `id_post` int(5) NOT NULL,
  `id_usuario_2` int(5) NOT NULL,
  `contenido` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `posts`
--

INSERT INTO `posts` (`id_post`, `id_usuario_2`, `contenido`) VALUES
(1, 1, 'Este es mi primer post en la red social 🚀'),
(2, 2, 'Hoy fue un gran día, logré mis metas 💪'),
(3, 3, '¿Alguien más viendo la serie nueva? 📺'),
(4, 1, 'Estoy aprendiendo SQL y me encanta 😎'),
(5, 4, 'Acabo de volver de vacaciones, fue increíble 🌴'),
(6, 5, 'Trabajando en un nuevo proyecto, pronto novedades 👨‍💻'),
(7, 2, 'Disfrutando un café mientras estudio ☕'),
(8, 3, 'Probando nuevas recetas de cocina 🍲'),
(9, 1, 'NO SEA SAPO'),
(10, 6, 'holaaaaa'),
(12, 12, 'cosito'),
(13, 6, 'Feminazissssss 😒😒😒😒😒🤢🤢🤢🤢'),
(14, 13, 'uwu 7w7 nya ');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id_usuario` int(5) NOT NULL,
  `nombre_usuario` varchar(50) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `nombre_usuario`, `email`) VALUES
(1, 'juanperez', 'juanperez@example.com'),
(2, 'mariagarcia', 'mariagarcia@example.com'),
(3, 'carlossoto', 'carlossoto@example.com'),
(4, 'lauralopez', 'lauralopez@example.com'),
(5, 'pedroramirez', 'pedroramirez@example.com'),
(6, 'kev_s', 'kev_sa@example.com'),
(7, 'xxx_1234', 'andro_w@gmail.com'),
(12, 'cosito', 'cosito@gmail.com'),
(13, 'sky', 'lol@gmail.com');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id_post`),
  ADD KEY `FK_ID1` (`id_usuario_2`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `nombre_usuario` (`nombre_usuario`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `posts`
--
ALTER TABLE `posts`
  MODIFY `id_post` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id_usuario` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `FK_ID1` FOREIGN KEY (`id_usuario_2`) REFERENCES `usuarios` (`id_usuario`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
