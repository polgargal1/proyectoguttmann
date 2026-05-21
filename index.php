<?php
session_start();
require_once 'config.php';

$message = "";

if (isset($_GET['registered'])) {
    $message = "¡Registro completado con éxito! Por favor, inicia sesión.";
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $correo = $_POST['correo'] ?? '';
    $contrasena = $_POST['contrasena'] ?? '';

    if (!empty($correo) && !empty($contrasena)) {
        try {
            $stmt = $pdo->prepare("SELECT * FROM users WHERE correo = ?");
            $stmt->execute([$correo]);
            $user = $stmt->fetch();

            if ($user && password_verify($contrasena, $user['contrasena'])) {
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['user_nombre'] = $user['nombre'];
                header("Location: home.php");
                exit();
            } else {
                $message = "Correo o contraseña incorrectos.";
            }
        } catch (PDOException $e) {
            $message = "Error al iniciar sesión: " . $e->getMessage();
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
    <title>Log In Usuarios - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
</head>

<body class="auth-body" style="background-image: url('Imagenes/placeholder-bg.jpg');">



    <div class="auth-overlay"></div>

    <div class="auth-container">
        <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann" class="logo-large">


        <?php if ($message): ?>
            <div
                style="color: <?php echo isset($_GET['registered']) ? '#4dff4d' : '#ff4d4d'; ?>; margin-bottom: 15px; background: rgba(0,0,0,0.5); padding: 10px; border-radius: 5px;">
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <form class="auth-form" method="POST" action="index.php">
            <input type="email" name="correo" class="auth-input" placeholder="Email..." required>
            <input type="password" name="contrasena" class="auth-input" placeholder="Contraseña..." required>
            <button type="submit" class="auth-btn-main">Inicia Sesión</button>
        </form>

        <div class="auth-options">
            <input type="checkbox" id="keep-signed">
            <label for="keep-signed">Mantén mi sesión iniciada</label>
        </div>




        <div style="margin-top: 20px;">
            <a href="registro.php"
                style="color: white; text-decoration: none; font-size: 0.8rem; display: block; margin-bottom: 10px;">¿No
                tienes cuenta? <strong>Regístrate</strong></a>
            <a href="crm-login.php"
                style="color: #4190e3; text-decoration: none; font-size: 0.9rem; font-weight: bold; border: 1px solid #4190e3; padding: 5px 15px; border-radius: 20px; display: inline-block;">¿Eres
                una empresa? Acceso CRM</a>
        </div>

    </div>

    </div>
</body>


</html>