<?php
session_start();
require_once 'config.php';

$message = "";

if (isset($_GET['registered'])) {
    $message = "¡Registro de empresa completado! Por favor, inicia sesión.";
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $correo = $_POST['correo'] ?? '';
    $contrasena = $_POST['contrasena'] ?? '';

    if (!empty($correo) && !empty($contrasena)) {
        try {
            $stmt = $pdo->prepare("SELECT * FROM companies WHERE correo = ?");
            $stmt->execute([$correo]);
            $company = $stmt->fetch();

            if ($company && password_verify($contrasena, $company['contrasena'])) {
                $_SESSION['company_id'] = $company['id'];
                $_SESSION['company_nombre'] = $company['nombre'];
                header("Location: crm-dashboard.php");
                exit();
            } else {
                $message = "Correo o contraseña de empresa incorrectos.";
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
    <title>Log In Empresas (CRM) - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
</head>

<body class="auth-body" style="background: white;">
    <div class="auth-container">
        <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann" class="logo-large">

        <?php if ($message): ?>
            <div
                style="color: <?php echo isset($_GET['registered']) ? '#2e7d32' : '#ff4d4d'; ?>; margin-bottom: 15px; border: 1px solid #333; padding: 10px; border-radius: 5px;">
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <form class="auth-form" method="POST" action="crm-login.php">
            <input type="email" name="correo" class="auth-input" placeholder="Email..." style="border: 1px solid #333;"
                required>
            <input type="password" name="contrasena" class="auth-input" placeholder="Contraseña..."
                style="border: 1px solid #333;" required>
            <button type="submit" class="auth-btn-main" style="border: 1px solid #333;">Inicia Sesión</button>
        </form>

        <div class="auth-options" style="color: black; margin-top: 20px;">
            <input type="checkbox" id="keep-signed">
            <label for="keep-signed">Mantén mi sesión iniciada</label>
        </div>

        <div style="margin-top: 20px; color: black; font-size: 1.1rem;">
        </div>

        <div style="margin-top: 20px;">
            <a href="index.php" style="color: #666; text-decoration: none; font-size: 0.9rem;"><i
                    class="fas fa-arrow-left"></i> Volver al Login de Usuarios</a>
        </div>

    </div>
</body>

</html>