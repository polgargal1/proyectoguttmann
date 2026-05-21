<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['company_id'])) {
    header("Location: crm-login.php");
    exit();
}

// Fetch stats
try {
    $stmtGames = $pdo->query("SELECT COUNT(*) as total FROM games");
    $totalGames = $stmtGames->fetch()['total'];

    $stmtUsers = $pdo->query("SELECT COUNT(*) as total FROM users");
    $totalUsers = $stmtUsers->fetch()['total'];

    // Juegos por categoría
    $stmtCat = $pdo->query("SELECT categoria, COUNT(*) as count FROM games GROUP BY categoria");
    $categories = $stmtCat->fetchAll();

    // Últimos juegos
    $stmtRecentGames = $pdo->query("SELECT titulo, categoria, created_at FROM games ORDER BY created_at DESC LIMIT 5");
    $recentGames = $stmtRecentGames->fetchAll();

    // Últimos usuarios
    $stmtRecentUsers = $pdo->query("SELECT nombre, apellidos, created_at FROM users ORDER BY created_at DESC LIMIT 5");
    $recentUsers = $stmtRecentUsers->fetchAll();

} catch (PDOException $e) {
    $totalGames = 0;
    $totalUsers = 0;
    $categories = [];
    $recentUsers = [];
    $recentGames = [];
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard CRM - Institut Guttmann</title>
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
            <a href="crm-dashboard.php" class="nav-item active">
                <i class="fas fa-home"></i> Dashboard
            </a>
            <a href="crm-juegos.php" class="nav-item">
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
            <div style="margin-right: 20px;">Bienvenido,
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
                    <h3>Usuarios Activos</h3>
                    <div class="value"><?php echo $totalUsers; ?></div>
                </div>
            </div>


            <div class="chart-cards">
                <!-- Juegos por Categoría -->
                <div class="chart-card">
                    <h4>Juegos por categoría</h4>
                    <div class="chart-placeholder" style="padding-bottom: 30px;">
                        <?php if (empty($categories)): ?>
                            <p style="text-align:center; width: 100%; color: #666;">No hay categorías</p>
                        <?php else: ?>
                            <?php
                            $maxCount = 0;
                            foreach ($categories as $cat) {
                                if ($cat['count'] > $maxCount)
                                    $maxCount = $cat['count'];
                            }
                            $maxCount = $maxCount > 0 ? $maxCount : 1;
                            foreach ($categories as $cat):
                                $height = ($cat['count'] / $maxCount) * 100;
                                ?>
                                <div class="chart-bar" style="height: <?php echo $height; ?>%; position: relative;"
                                    title="<?php echo htmlspecialchars(ucfirst($cat['categoria'])) . ': ' . $cat['count']; ?>">
                                    <span
                                        style="position: absolute; bottom: -25px; left: 50%; transform: translateX(-50%); font-size: 0.8rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; color: #333;"><?php echo htmlspecialchars(ucfirst(substr($cat['categoria'], 0, 8))); ?></span>
                                </div>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </div>
                </div>

                <!-- Últimos usuarios -->
                <div class="chart-card" style="text-align: left;">
                    <h4 style="text-align: center;">Últimos usuarios</h4>
                    <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 15px;">
                        <?php if (empty($recentUsers)): ?>
                            <p style="text-align:center; color: #666; width: 100%;">No hay usuarios</p>
                        <?php else: ?>
                            <?php foreach ($recentUsers as $user): ?>
                                <div
                                    style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 5px;">
                                    <span
                                        style="font-weight: 500; font-size: 0.95rem;"><?php echo htmlspecialchars($user['nombre'] . ' ' . $user['apellidos']); ?></span>
                                    <span
                                        style="color: #666; font-size: 0.85rem;"><?php echo date('d/m/Y', strtotime($user['created_at'])); ?></span>
                                </div>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </div>
                </div>

                <!-- Últimos juegos -->
                <div class="chart-card" style="text-align: left;">
                    <h4 style="text-align: center;">Últimos juegos</h4>
                    <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 15px;">
                        <?php if (empty($recentGames)): ?>
                            <p style="text-align:center; color: #666; width: 100%;">No hay juegos</p>
                        <?php else: ?>
                            <?php foreach ($recentGames as $game): ?>
                                <div
                                    style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 5px;">
                                    <span
                                        style="font-weight: 500; font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 60%;"><?php echo htmlspecialchars($game['titulo']); ?></span>
                                    <span
                                        style="color: #666; font-size: 0.85rem;"><?php echo date('d/m/Y', strtotime($game['created_at'])); ?></span>
                                </div>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </div>
                </div>
            </div>
        </div>
    </main>
</body>

</html>