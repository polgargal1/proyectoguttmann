<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['company_id'])) {
    header("Location: crm-login.php");
    exit();
}

$user_id = $_GET['id'] ?? null;
if (!$user_id) {
    header("Location: crm-usuarios.php");
    exit();
}

$message = "";
$messageType = "";

// Obtener datos actuales del usuario
try {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
    $stmt->execute([$user_id]);
    $user = $stmt->fetch();

    if (!$user) {
        header("Location: crm-usuarios.php");
        exit();
    }
    
    $user_categorias = json_decode($user['categorias'] ?? '[]', true) ?: [];
} catch (PDOException $e) {
    die("Error al obtener el usuario: " . $e->getMessage());
}

// Manejar el envío del formulario
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST['nombre'] ?? '';
    $apellidos = $_POST['apellidos'] ?? '';
    $usuario = $_POST['usuario'] ?? '';
    $correo = $_POST['correo'] ?? '';
    $nueva_contrasena = $_POST['nueva_contrasena'] ?? '';
    $categorias_post = $_POST['categorias'] ?? [];
    $categorias_json = json_encode($categorias_post);

    if (!empty($nombre) && !empty($correo)) {
        try {
            if (!empty($nueva_contrasena)) {
                // Si se proporciona una nueva contraseña, la hasheamos y actualizamos todo
                $hash = password_hash($nueva_contrasena, PASSWORD_DEFAULT);
                $stmtUpdate = $pdo->prepare("UPDATE users SET nombre = ?, apellidos = ?, usuario = ?, correo = ?, contrasena = ?, categorias = ? WHERE id = ?");
                $stmtUpdate->execute([$nombre, $apellidos, $usuario, $correo, $hash, $categorias_json, $user_id]);
            } else {
                // Si no hay nueva contraseña, actualizamos solo los datos básicos
                $stmtUpdate = $pdo->prepare("UPDATE users SET nombre = ?, apellidos = ?, usuario = ?, correo = ?, categorias = ? WHERE id = ?");
                $stmtUpdate->execute([$nombre, $apellidos, $usuario, $correo, $categorias_json, $user_id]);
            }
            header("Location: crm-usuarios.php?updated=1");
            exit();
        } catch (PDOException $e) {
            $message = "Error al actualizar: " . $e->getMessage();
            $messageType = "error";
        }
    } else {
        $message = "Nombre y Correo son obligatorios.";
        $messageType = "error";
    }
}

?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editar Usuario - CRM</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>

<body class="crm-body">
    <aside class="sidebar">
        <div class="sidebar-logo">
            <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann"
                style="filter: brightness(0) invert(1);">
        </div>
        <nav>
            <a href="crm-dashboard.php" class="nav-item">
                <i class="fas fa-home"></i> Dashboard
            </a>
            <a href="crm-juegos.php" class="nav-item">
                <i class="fas fa-gamepad"></i> Juegos
            </a>
            <a href="crm-usuarios.php" class="nav-item active">
                <i class="fas fa-users"></i> Usuarios
            </a>
        </nav>
    </aside>

    <main class="crm-main">
        <header class="crm-header">
            <div>Editar Usuario: <strong>
                    <?php echo htmlspecialchars($user['usuario']); ?>
                </strong></div>
            <a href="crm-usuarios.php" class="logout-btn" style="text-decoration: none;">Volver</a>
        </header>

        <div class="crm-content">
            <div class="mgmt-container" style="max-width: 600px; margin: 0 auto; padding: 30px;">
                <h2 style="margin-bottom: 20px;">Actualizar Datos</h2>

                <?php if ($message): ?>
                    <div
                        style="padding: 10px; margin-bottom: 20px; border-radius: 5px; background: <?php echo $messageType == 'error' ? '#ff4d4d' : '#4dff4d'; ?>; color: white;">
                        <?php echo $message; ?>
                    </div>
                <?php endif; ?>

                <form method="POST" style="display: flex; flex-direction: column; gap: 15px;">
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Nombre</label>
                        <input type="text" name="nombre" class="auth-input"
                            value="<?php echo htmlspecialchars($user['nombre']); ?>" required
                            style="background: white; border: 1px solid #ddd;">
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Apellidos</label>
                        <input type="text" name="apellidos" class="auth-input"
                            value="<?php echo htmlspecialchars($user['apellidos']); ?>"
                            style="background: white; border: 1px solid #ddd;">
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Nombre de Usuario</label>
                        <input type="text" name="usuario" class="auth-input"
                            value="<?php echo htmlspecialchars($user['usuario']); ?>" required
                            style="background: white; border: 1px solid #ddd;">
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Correo Electrónico</label>
                        <input type="email" name="correo" class="auth-input"
                            value="<?php echo htmlspecialchars($user['correo']); ?>" required
                            style="background: white; border: 1px solid #ddd;">
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Nueva Contraseña (dejar en blanco para no cambiar)</label>
                        <input type="password" name="nueva_contrasena" class="auth-input"
                            placeholder="Mínimo 6 caracteres..."
                            style="background: white; border: 1px solid #ddd;">
                    </div>

                    <div class="form-group">
                        <label style="display: block; margin-bottom: 10px; font-weight: bold;">Categorías Permitidas</label>
                        <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                            <?php 
                            $todas_categorias = ['memoria' => 'Memoria', 'atencion' => 'Atención', 'lenguaje' => 'Lenguaje', 'funciones' => 'Funciones'];
                            foreach($todas_categorias as $val => $label): 
                                $checked = in_array($val, $user_categorias) ? 'checked' : '';
                            ?>
                            <label style="display: flex; align-items: center; gap: 5px; cursor: pointer;">
                                <input type="checkbox" name="categorias[]" value="<?php echo htmlspecialchars($val); ?>" <?php echo $checked; ?> style="width: auto; margin: 0;">
                                <?php echo htmlspecialchars($label); ?>
                            </label>
                            <?php endforeach; ?>
                        </div>
                    </div>


                    <button type="submit" class="auth-btn-main" style="margin-top: 10px;">Guardar Cambios</button>
                    <a href="crm-usuarios.php"
                        style="text-align: center; color: #666; text-decoration: none; margin-top: 10px;">Cancelar</a>
                </form>
            </div>
        </div>
    </main>
</body>

</html>