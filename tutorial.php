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

function getGameThumbnail($categoria)
{
    $map = [
        'memoria' => 'Imagenes/memoria.png',
        'atencion' => 'Imagenes/atención.png',
        'lenguaje' => 'Imagenes/laberinto.png',
        'funciones' => 'Imagenes/placeholder-bg.jpg',
    ];

    return $map[strtolower($categoria)] ?? 'Imagenes/placeholder-bg.jpg';
}

function formatCategory($categoria)
{
    $labels = [
        'memoria' => 'Memoria',
        'atencion' => 'Atención',
        'lenguaje' => 'Lenguaje',
        'funciones' => 'Funciones',
    ];

    return $labels[strtolower($categoria)] ?? ucfirst($categoria);
}

function isYouTubeUrl($url)
{
    return preg_match('/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i', $url);
}

function getYouTubeEmbedUrl($url)
{
    if (preg_match('/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([A-Za-z0-9_-]{11})/i', $url, $matches)) {
        return 'https://www.youtube.com/embed/' . $matches[1];
    }
    parse_str(parse_url($url, PHP_URL_QUERY) ?: '', $query);
    if (!empty($query['v'])) {
        return 'https://www.youtube.com/embed/' . $query['v'];
    }
    return '';
}

function getVideoContent($game)
{
    if (!empty($game['archivo_url'])) {
        if (isYouTubeUrl($game['archivo_url'])) {
            $embed = getYouTubeEmbedUrl($game['archivo_url']);
            if ($embed) {
                return [
                    'type' => 'youtube',
                    'source' => $embed,
                ];
            }
        }

        $videoExtensions = ['mp4', 'webm', 'ogg'];
        $extension = strtolower(pathinfo($game['archivo_url'], PATHINFO_EXTENSION));
        if (in_array($extension, $videoExtensions, true)) {
            return [
                'type' => 'video',
                'source' => $game['archivo_url'],
            ];
        }
    }

    return [
        'type' => 'image',
        'source' => getGameThumbnail($game['categoria']),
    ];
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interfaz Juego - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>

<body>
    <?php include 'header.php'; ?>

    <?php if (!$game): ?>
        <section class="banner">
            <h1>Juego no encontrado</h1>
            <p>El juego no está disponible o no existe.</p>
        </section>
        <div class="tutorial-content">
            <a href="home.php" class="play-now-btn" style="text-decoration: none; display: inline-block;">Volver a inicio</a>
        </div>
    <?php else: ?>
        <section class="banner">
            <h1><?php echo htmlspecialchars($game['titulo']); ?></h1>
            <p><?php echo htmlspecialchars(formatCategory($game['categoria'])); ?></p>
        </section>

        <div class="tutorial-content">
            <h2>Videotutorial Explicativo</h2>

            <div class="video-container">
                <?php $videoContent = getVideoContent($game); ?>
                <?php if ($videoContent['type'] === 'youtube'): ?>
                    <iframe width="100%" height="100%" src="<?php echo htmlspecialchars($videoContent['source']); ?>" title="Video tutorial <?php echo htmlspecialchars($game['titulo']); ?>" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                <?php elseif ($videoContent['type'] === 'video'): ?>
                    <video controls width="100%" style="max-height: 100%; border-radius: 15px;">
                        <source src="<?php echo htmlspecialchars($videoContent['source']); ?>" type="video/<?php echo htmlspecialchars(pathinfo($videoContent['source'], PATHINFO_EXTENSION)); ?>">
                        Tu navegador no soporta el video.
                    </video>
                <?php else: ?>
                    <img src="<?php echo htmlspecialchars($videoContent['source']); ?>" alt="Videotutorial" style="height: 100%; width: 100%; object-fit: cover; border-radius: 15px;">
                <?php endif; ?>
            </div>

            <?php if (!empty($game['descripcion'])): ?>
                <p style="max-width: 720px; margin: 0 auto 25px; color: #444; line-height: 1.6;">
                    <?php echo htmlspecialchars($game['descripcion']); ?>
                </p>
            <?php endif; ?>

            <?php if (!empty($game['juego_ruta'])): ?>
                <a href="juego.php?id=<?php echo $game['id']; ?>" class="play-now-btn" style="text-decoration: none; display: inline-block; text-align: center;">Jugar Ahora</a>
            <?php else: ?>
                <button class="play-now-btn" disabled style="background: #ccc; cursor: not-allowed; border: none;">Juego no disponible</button>
            <?php endif; ?>
        </div>
    <?php endif; ?>

    <a href="home.php" class="back-btn" style="text-decoration: none; color: inherit;">Volver</a>
</body>

</html>