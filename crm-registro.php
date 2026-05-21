<?php
require_once 'config.php';

$message = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'] ?? '';
    $apellidos = $_POST['apellidos'] ?? '';
    $usuario_empresa = $_POST['usuario_empresa'] ?? '';
    $correo = $_POST['correo'] ?? '';
    $contrasena = $_POST['contrasena'] ?? '';

    if (!empty($nombre) && !empty($apellidos) && !empty($usuario_empresa) && !empty($correo) && !empty($contrasena)) {
        $hashed_password = password_hash($contrasena, PASSWORD_DEFAULT);

        try {
            $stmt = $pdo->prepare("INSERT INTO companies (nombre, apellidos, usuario_empresa, correo, contrasena) VALUES (?, ?, ?, ?, ?)");
            $stmt->execute([$nombre, $apellidos, $usuario_empresa, $correo, $hashed_password]);
            header("Location: crm-login.php?registered=1");
            exit();
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                $message = "El usuario o correo de empresa ya existe.";
            } else {
                $message = "Error al registrar empresa: " . $e->getMessage();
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
    <title>Registro Empresas (CRM) - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
</head>

<body class="auth-body" style="background: white;">
    <div class="auth-container">
        <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann" class="logo-large">

        <?php if ($message): ?>
            <div style="color: #ff4d4d; margin-bottom: 15px; border: 1px solid #333; padding: 10px; border-radius: 5px;">
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <form class="auth-form" method="POST" action="crm-registro.php">
            <input type="text" name="nombre" class="auth-input" placeholder="Nombre..." style="border: 1px solid #333;"
                required>
            <input type="text" name="apellidos" class="auth-input" placeholder="Apellidos..."
                style="border: 1px solid #333;" required>
            <input type="text" name="usuario_empresa" class="auth-input" placeholder="Usuario de empresa..."
                style="border: 1px solid #333;" required>
            <input type="email" name="correo" class="auth-input" placeholder="Correo..." style="border: 1px solid #333;"
                required>
            <input type="password" name="contrasena" class="auth-input" placeholder="Contraseña..."
                style="border: 1px solid #333;" required>
            <button type="submit" class="auth-btn-main" style="border: 1px solid #333;">Registrarme</button>
        </form>

        <div style="margin-top: 20px; color: black; font-size: 1.1rem;">
            ¿ Ya tienes cuenta ? <a href="crm-login.php"
                style="color: black; text-decoration: none; font-weight: bold;">Inicia Sesión</a>
        </div>
        <a href="registro.php" style="color: #666; text-decoration: none; font-size: 0.9rem;"><i
                class="fas fa-arrow-left"></i> Volver al Registro de Usuarios</a>
    </div>

    </div>
</body>

</html>