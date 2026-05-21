<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit();
}

$game_id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

try {
    $stmt = $pdo->prepare("SELECT * FROM games WHERE id = ?");
    $stmt->execute([$game_id]);
    $game = $stmt->fetch();
} catch (PDOException $e) {
    $game = false;
}

if (!$game || empty($game['juego_ruta'])) {
    header("Location: home.php");
    exit();
}

?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($game['titulo']); ?> - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        html, body {
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden; /* Prevent scrolling on the main window */
            display: flex;
            flex-direction: column;
        }

        .game-iframe-container {
            flex-grow: 1;
            width: 100%;
            background-color: #000;
        }

        .game-iframe-container iframe {
            width: 100%;
            height: 100%;
            border: none;
        }
    </style>
</head>

<body>
    <?php include 'header.php'; ?>

    <div class="game-iframe-container">
        <iframe src="<?php echo htmlspecialchars($game['juego_ruta']); ?>" allowfullscreen></iframe>
    </div>

    <!-- Flotant back button, optional, since header is already there -->
    <a href="tutorial.php?id=<?php echo $game['id']; ?>" class="back-btn" style="position: absolute; bottom: 20px; left: 20px; text-decoration: none; color: inherit; z-index: 10;">Volver al tutorial</a>

</body>

</html>
