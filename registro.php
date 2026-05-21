<?php
require_once 'config.php';

$message = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'] ?? '';
    $apellidos = $_POST['apellidos'] ?? '';
    $usuario = $_POST['usuario'] ?? '';
    $correo = $_POST['correo'] ?? '';
    $contrasena = $_POST['contrasena'] ?? '';

    if (!empty($nombre) && !empty($apellidos) && !empty($usuario) && !empty($correo) && !empty($contrasena)) {
        $hashed_password = password_hash($contrasena, PASSWORD_DEFAULT);

        try {
            $stmt = $pdo->prepare("INSERT INTO users (nombre, apellidos, usuario, correo, contrasena) VALUES (?, ?, ?, ?, ?)");
            $stmt->execute([$nombre, $apellidos, $usuario, $correo, $hashed_password]);
            header("Location: index.php?registered=1");
            exit();
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                $message = "El usuario o correo ya existe.";
            } else {
                $message = "Error al registrar: " . $e->getMessage();
            }
        }
    } else {
        $message = "Por favor, rellena todos los campos.";
    }
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registro Usuarios - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
</head>

<body class="auth-body" style="background-image: url('Imagenes/placeholder-bg.jpg');">



    <div class="auth-overlay"></div>

    <div class="auth-container">
        <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann" class="logo-large">


        <?php if ($message): ?>
            <div
                style="color: #ff4d4d; margin-bottom: 15px; background: rgba(0,0,0,0.5); padding: 10px; border-radius: 5px;">
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <form class="auth-form" method="POST" action="registro.php">
            <input type="text" name="nombre" class="auth-input" placeholder="Nombre..." required>
            <input type="text" name="apellidos" class="auth-input" placeholder="Apellidos..." required>
            <input type="text" name="usuario" class="auth-input" placeholder="Nombre de Usuario..." required>
            <input type="email" name="correo" class="auth-input" placeholder="Correo..." required>
            <input type="password" name="contrasena" class="auth-input" placeholder="Contraseña..." required>
            <button type="submit" class="auth-btn-main">Registrarme</button>
        </form>




        <div style="margin-top: 20px;">
            <a href="index.php"
                style="color: white; text-decoration: none; font-size: 0.8rem; display: block; margin-bottom: 10px;">¿Ya
                tienes cuenta? <strong>Inicia sesión</strong></a>
            <a href="crm-registro.php"
                style="color: #4190e3; text-decoration: none; font-size: 0.9rem; font-weight: bold; border: 1px solid #4190e3; padding: 5px 15px; border-radius: 20px; display: inline-block;">¿Eres
                una empresa? Registro CRM</a>
        </div>

    </div>

    </div>
</body>


</html>