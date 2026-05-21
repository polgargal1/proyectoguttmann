<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['company_id'])) {
    header("Location: crm-login.php");
    exit();
}

// Fetch games from database
try {
// Manejo de eliminación de juego
    if (isset($_GET['delete_id'])) {
        $delete_id = (int) $_GET['delete_id'];
        $stmtDelete = $pdo->prepare("DELETE FROM games WHERE id = ?");
        $stmtDelete->execute([$delete_id]);
        header("Location: crm-juegos.php?deleted=1");
        exit();
    }

    $stmt = $pdo->query("SELECT g.*, c.nombre as empresa_nombre FROM games g LEFT JOIN companies c ON g.empresa_id = c.id
ORDER BY g.created_at DESC");
    $db_games = $stmt->fetchAll();
    $totalGames = count($db_games);
} catch (PDOException $e) {
    $db_games = [];
    $totalGames = 0;
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestión de Juegos - Institut Guttmann</title>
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
            <a href="logout-crm.php" class="nav-item" style="margin-top: 50px;">

                <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
            </a>
        </nav>
    </aside>

    <main class="crm-main">
        <header class="crm-header">
            <div style="margin-right: 20px;">Sesión iniciada:
                <?php echo htmlspecialchars($_SESSION['company_nombre']); ?>
            </div>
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

        <div class="crm-content">
            <h1 class="crm-title">Resumen de Actividad</h1>

            <?php if (isset($_GET['deleted'])): ?>
                <div style="padding: 10px; margin-bottom: 20px; border-radius: 5px; background: #ff4d4d; color: white;">
                    <i class="fas fa-check-circle"></i> Juego eliminado correctamente.
                </div>
            <?php endif; ?>

            <?php if (isset($_GET['updated'])): ?>
                <div style="padding: 10px; margin-bottom: 20px; border-radius: 5px; background: #4dff4d; color: white;">
                    <i class="fas fa-check-circle"></i> Datos del juego actualizados.
                </div>
            <?php endif; ?>

            <div class="summary-cards">
                <div class="summary-card">
                    <h3>Juegos activos</h3>
                    <div class="value"><?php echo $totalGames; ?></div>
                </div>
                <div class="summary-card">
                    <h3>Descargas Totales</h3>
                    <div class="value">0</div>
                </div>
                <div class="summary-card">
                    <h3>Nuevos Juegos</h3>
                    <div class="value">3</div>
                </div>
            </div>

            <div class="mgmt-container">
                <div class="mgmt-header">
                    <h2 style="font-size: 1.8rem;">Gestión de Juegos</h2>
                    <a href="crm-subir-juego.php" class="btn-blue-pill"
                        style="font-size: 1.1rem; padding: 10px 25px; text-decoration: none;">Subir Nuevo Juego</a>
                </div>

                <table class="mgmt-table">
                    <thead>
                        <tr>
                            <th>Nombre del Juego</th>
                            <th>Categoría</th>
                            <th>Fecha de Subida</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (empty($db_games)): ?>
                            <tr>
                                <td colspan="5" style="text-align: center;">No hay juegos publicados.</td>
                            </tr>
                        <?php else: ?>
                            <?php foreach ($db_games as $game): ?>
                                <tr>
                                    <td><?php echo htmlspecialchars($game['titulo']); ?></td>
                                    <td><?php echo htmlspecialchars(ucfirst($game['categoria'])); ?></td>
                                    <td><?php echo date('d/m/Y', strtotime($game['created_at'])); ?></td>
                                    <td><span class="status-label">Activo</span></td>
                                    <td class="actions">
                                        <a href="crm-editar-juego.php?id=<?php echo $game['id']; ?>" class="action-btn" title="Editar"><i class="fas fa-edit"></i></a>
                                        <a href="crm-juegos.php?delete_id=<?php echo $game['id']; ?>" class="action-btn" title="Eliminar" onclick="return confirm('¿Estás seguro de que deseas eliminar este juego? Esta acción no se puede deshacer.');"><i class="fas fa-trash"></i></a>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php endif; ?>

                        <!-- Fill gaps if few games -->
                        <?php for ($i = count($db_games); $i < 5; $i++): ?>
                            <tr>
                                <td>&nbsp;</td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                        <?php endfor; ?>
                    </tbody>

                </table>
            </div>
        </div>
    </main>
</body>

</html>