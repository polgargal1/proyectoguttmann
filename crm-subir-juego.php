<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['company_id'])) {
    header("Location: crm-login.php");
    exit();
}

$message = "";
$messageType = "";

function isYouTubeUrl($url)
{
    return preg_match('/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i', $url);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $titulo = trim($_POST['titulo'] ?? '');
    $descripcion = trim($_POST['descripcion'] ?? '');
    $categoria = $_POST['categoria'] ?? '';
    $youtube_url = trim($_POST['youtube_url'] ?? '');
    $juego_ruta = trim($_POST['juego_ruta'] ?? '');

    if (!empty($titulo) && !empty($descripcion) && !empty($categoria) && !empty($youtube_url) && !empty($juego_ruta) && isYouTubeUrl($youtube_url)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO games (titulo, descripcion, categoria, archivo_url, juego_ruta, empresa_id) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$titulo, $descripcion, $categoria, $youtube_url, $juego_ruta, $_SESSION['company_id']]);
            $message = "¡Juego publicado con éxito!";
            $messageType = "success";
        } catch (PDOException $e) {
            $message = "Error al guardar en la base de datos: " . $e->getMessage();
            $messageType = "error";
        }
    } else {
        $message = "Por favor, completa todos los campos, incluye la ruta del juego y añade una URL de YouTube válida.";
        $messageType = "error";
    }
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Subir Juego CRM - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>

<body class="crm-body">
    <aside class="sidebar">
        <div class="sidebar-logo">
            <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann" style="filter: brightness(0) invert(1);">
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
            <a href="logout-crm.php" class="nav-item" style="margin-top: 50px;">

                <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
            </a>
        </nav>
    </aside>

    <main class="crm-main">
        <header class="crm-header">
            <div class="search-container" style="margin: 0;">
                <i class="fas fa-search search-icon"></i>
                <input type="text" class="search-bar" placeholder="Buscar juegos...">
            </div>
            <div class="header-actions">
                <div class="profile-icon">
                    <i class="fas fa-user"></i>
                </div>
                <a href="logout-crm.php" class="logout-btn" style="text-decoration: none; color: inherit;">Cerrar
                    Sesión</a>
            </div>
        </header>

        <div class="crm-content"
            style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 80vh;">

            <?php if ($message): ?>
                <div
                    style="margin-bottom: 20px; padding: 15px; border-radius: 5px; background: <?php echo $messageType == 'success' ? '#d4edda' : '#f8d7da'; ?>; color: <?php echo $messageType == 'success' ? '#155724' : '#721c24'; ?>; border: 1px solid <?php echo $messageType == 'success' ? '#c3e6cb' : '#f5c6cb'; ?>; width: 100%; max-width: 400px; text-align: center;">
                    <?php echo $message; ?>
                </div>
            <?php endif; ?>

            <form class="upload-form" method="POST" action="crm-subir-juego.php"
                style="display: flex; flex-direction: column; gap: 20px; width: 100%; max-width: 450px;">

                <div style="position: relative;">
                    <input type="url" name="youtube_url" placeholder="URL del video de YouTube"
                        style="border: 2px solid #333; border-radius: 12px; padding: 15px; background: #e0e0e0; font-size: 1.1rem; width: 100%; outline: none;"
                        required>
                </div>

                <div style="position: relative;">
                    <input type="text" name="juego_ruta" placeholder="Ruta del juego (ej: juegos/memoria/index.html)"
                        style="border: 2px solid #333; border-radius: 12px; padding: 15px; background: #e0e0e0; font-size: 1.1rem; width: 100%; outline: none;"
                        required>
                </div>

                <input type="text" name="titulo" placeholder="Escribe un título..."
                    style="border: 2px solid #333; border-radius: 12px; padding: 15px; background: #e0e0e0; font-size: 1.1rem; outline: none;"
                    required>

                <textarea name="descripcion" placeholder="Añade una pequeña descripción.."
                    style="border: 2px solid #333; border-radius: 12px; padding: 15px; background: #e0e0e0; font-size: 1.1rem; height: 100px; outline: none; resize: none;"
                    required></textarea>

                <div style="position: relative;">
                    <select name="categoria"
                        style="border: 2px solid #333; border-radius: 12px; padding: 15px; background: #e0e0e0; font-size: 1.1rem; width: 100%; appearance: none; outline: none; cursor: pointer;"
                        required>
                        <option value="" disabled selected>Selecciona una categoría</option>
                        <option value="memoria">Memoria</option>
                        <option value="atencion">Atención</option>
                        <option value="lenguaje">Lenguaje</option>
                        <option value="funciones">Funciones</option>
                    </select>
                    <i class="fas fa-chevron-down"
                        style="position: absolute; right: 20px; top: 50%; transform: translateY(-50%); pointer-events: none;"></i>
                </div>

                <button type="submit" class="auth-btn-main"
                    style="background: #4190e3; border: none; border-radius: 12px; padding: 15px; border: 1px solid #333; font-weight: bold; font-size: 1.1rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">Publicar
                    nuevo juego</button>
            </form>
        </div>
    </main>

    <style>
        .upload-form input::placeholder,
        .upload-form textarea::placeholder {
            color: #555;
        }
    </style>
</body>

</html>