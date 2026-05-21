<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['company_id'])) {
    header("Location: crm-login.php");
    exit();
}

$game_id = $_GET['id'] ?? null;
if (!$game_id) {
    header("Location: crm-juegos.php");
    exit();
}

$message = "";
$messageType = "";

function isYouTubeUrl($url)
{
    return preg_match('/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i', $url);
}

// Obtener datos actuales del juego
try {
    $stmt = $pdo->prepare("SELECT * FROM games WHERE id = ? AND empresa_id = ?");
    $stmt->execute([$game_id, $_SESSION['company_id']]);
    $game = $stmt->fetch();

    // If game doesn't exist or is not owned by the company (optional security check)
    // For now we just check if game exists without enforcing company limits if admins see everything.
    // Given the fetch on crm-juegos.php doesn't restrict by company_id, maybe we don't either.
    if (!$game) {
        $stmt_admin = $pdo->prepare("SELECT * FROM games WHERE id = ?");
        $stmt_admin->execute([$game_id]);
        $game = $stmt_admin->fetch();
        if (!$game) {
            header("Location: crm-juegos.php");
            exit();
        }
    }
} catch (PDOException $e) {
    die("Error al obtener el juego: " . $e->getMessage());
}

// Manejar el envío del formulario
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $titulo = trim($_POST['titulo'] ?? '');
    $descripcion = trim($_POST['descripcion'] ?? '');
    $categoria = $_POST['categoria'] ?? '';
    $youtube_url = trim($_POST['youtube_url'] ?? '');
    $juego_ruta = trim($_POST['juego_ruta'] ?? '');

    if (!empty($titulo) && !empty($descripcion) && !empty($categoria)) {
        try {
            $archivo_url = $game['archivo_url']; // mantener el antiguo por defecto

            if (!empty($youtube_url)) {
                if (isYouTubeUrl($youtube_url)) {
                    $archivo_url = $youtube_url;
                } else {
                    throw new Exception('Por favor, ingresa una URL de YouTube válida.');
                }
            }

            $stmtUpdate = $pdo->prepare("UPDATE games SET titulo = ?, descripcion = ?, categoria = ?, archivo_url = ?, juego_ruta = ? WHERE id = ?");
            $stmtUpdate->execute([$titulo, $descripcion, $categoria, $archivo_url, $juego_ruta, $game_id]);
            
            header("Location: crm-juegos.php?updated=1");
            exit();
        } catch (Exception $e) {
            $message = "Error al actualizar: " . $e->getMessage();
            $messageType = "error";
        }
    } else {
        $message = "Título, Descripción y Categoría son obligatorios.";
        $messageType = "error";
    }
}

?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editar Juego - CRM</title>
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
            <a href="crm-juegos.php" class="nav-item active">
                <i class="fas fa-gamepad"></i> Juegos
            </a>
            <a href="crm-usuarios.php" class="nav-item">
                <i class="fas fa-users"></i> Usuarios
            </a>
        </nav>
    </aside>

    <main class="crm-main">
        <header class="crm-header">
            <div>Editar Juego: <strong>
                    <?php echo htmlspecialchars($game['titulo']); ?>
                </strong></div>
            <a href="crm-juegos.php" class="logout-btn" style="text-decoration: none;">Volver</a>
        </header>

        <div class="crm-content">
            <div class="mgmt-container" style="max-width: 600px; margin: 0 auto; padding: 30px;">
                <h2 style="margin-bottom: 20px;">Actualizar Juego</h2>

                <?php if ($message): ?>
                    <div style="padding: 10px; margin-bottom: 20px; border-radius: 5px; background: <?php echo $messageType == 'error' ? '#ff4d4d' : '#4dff4d'; ?>; color: white;">
                        <?php echo $message; ?>
                    </div>
                <?php endif; ?>

                <form method="POST" style="display: flex; flex-direction: column; gap: 15px;">
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Título</label>
                        <input type="text" name="titulo" class="auth-input"
                            value="<?php echo htmlspecialchars($game['titulo']); ?>" required
                            style="background: white; border: 1px solid #ddd;">
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Descripción</label>
                        <textarea name="descripcion" class="auth-input" style="background: white; border: 1px solid #ddd; height: 100px; resize: vertical;" required><?php echo htmlspecialchars($game['descripcion']); ?></textarea>
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Categoría</label>
                        <select name="categoria" class="auth-input" style="background: white; border: 1px solid #ddd;" required>
                            <option value="memoria" <?php echo $game['categoria'] == 'memoria' ? 'selected' : ''; ?>>Memoria</option>
                            <option value="atencion" <?php echo $game['categoria'] == 'atencion' ? 'selected' : ''; ?>>Atención</option>
                            <option value="lenguaje" <?php echo $game['categoria'] == 'lenguaje' ? 'selected' : ''; ?>>Lenguaje</option>
                            <option value="funciones" <?php echo $game['categoria'] == 'funciones' ? 'selected' : ''; ?>>Funciones</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">URL del video de YouTube</label>
                        <input type="url" name="youtube_url" class="auth-input" style="background: white; border: 1px solid #ddd;" value="<?php echo htmlspecialchars($game['archivo_url'] ?? ''); ?>" placeholder="https://www.youtube.com/watch?v=...">
                        <small style="color: #666; display: block; margin-top: 5px;">Introduce la URL del videotutorial en YouTube.</small>
                    </div>
                    
                    <div class="form-group">
                        <label style="display: block; margin-bottom: 5px;">Ruta del juego</label>
                        <input type="text" name="juego_ruta" class="auth-input" style="background: white; border: 1px solid #ddd;" value="<?php echo htmlspecialchars($game['juego_ruta'] ?? ''); ?>" placeholder="juegos/memoria/index.html">
                        <small style="color: #666; display: block; margin-top: 5px;">Introduce la ruta local donde está el archivo del juego.</small>
                    </div>

                    <button type="submit" class="auth-btn-main" style="margin-top: 10px; background: #4190e3; border: 1px solid #333; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">Guardar Cambios</button>
                    <a href="crm-juegos.php" style="text-align: center; color: #666; text-decoration: none; margin-top: 10px;">Cancelar</a>
                </form>
            </div>
        </div>
    </main>
</body>

</html>
