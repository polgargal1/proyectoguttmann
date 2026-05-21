<?php
session_start();
require_once 'config.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit();
}

try {
    // Obtener las categorias del usuario
    $stmtUser = $pdo->prepare("SELECT categorias FROM users WHERE id = ?");
    $stmtUser->execute([$_SESSION['user_id']]);
    $userRow = $stmtUser->fetch();
    $user_categorias = json_decode($userRow['categorias'] ?? '[]', true) ?: [];

    // Obtener todos los juegos
    $stmt = $pdo->query("SELECT * FROM games ORDER BY created_at DESC");
    $all_games = $stmt->fetchAll();
    
    // Filtrar los juegos
    $games = [];
    foreach ($all_games as $game) {
        if (in_array(strtolower($game['categoria'] ?? ''), $user_categorias)) {
            $games[] = $game;
        }
    }
} catch (PDOException $e) {
    $games = [];
    $user_categorias = [];
}

function isYouTubeUrl($url)
{
    return !empty($url) && preg_match('/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i', $url);
}

function getYouTubeVideoId($url)
{
    if (preg_match('/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([A-Za-z0-9_-]{11})/i', $url, $matches)) {
        return $matches[1];
    }

    parse_str(parse_url($url, PHP_URL_QUERY) ?: '', $query);
    return $query['v'] ?? '';
}

function getYouTubeThumbnailUrl($url)
{
    $videoId = getYouTubeVideoId($url);
    if ($videoId) {
        return 'https://img.youtube.com/vi/' . $videoId . '/hqdefault.jpg';
    }
    return '';
}

function getGameThumbnail($game)
{
    if (isset($game['archivo_url']) && isYouTubeUrl($game['archivo_url'])) {
        $thumbnail = getYouTubeThumbnailUrl($game['archivo_url']);
        if ($thumbnail) {
            return $thumbnail;
        }
    }

    $map = [
        'memoria' => 'Imagenes/memoria.png',
        'atencion' => 'Imagenes/atención.png',
        'lenguaje' => 'Imagenes/laberinto.png',
        'funciones' => 'Imagenes/placeholder-bg.jpg',
    ];

    return $map[strtolower($game['categoria'] ?? '')] ?? 'Imagenes/placeholder-bg.jpg';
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
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inicio - Institut Guttmann</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>

<body>
    <?php include 'header.php'; ?>

    <section class="banner">
        <h1>Ejercita tu mente jugando</h1>
        <p>Explora nuestra biblioteca de recursos cognitivos y descárgalos gratis.</p>
    </section>

    <div class="filters">
        <?php if (!empty($user_categorias)): ?>
            <div class="filter-chip active" data-filter="todos">Todos</div>
            <?php if (in_array('memoria', $user_categorias)): ?>
                <div class="filter-chip" data-filter="memoria">Memoria</div>
            <?php endif; ?>
            <?php if (in_array('atencion', $user_categorias)): ?>
                <div class="filter-chip" data-filter="atencion">Atención</div>
            <?php endif; ?>
            <?php if (in_array('lenguaje', $user_categorias)): ?>
                <div class="filter-chip" data-filter="lenguaje">Lenguaje</div>
            <?php endif; ?>
            <?php if (in_array('funciones', $user_categorias)): ?>
                <div class="filter-chip" data-filter="funciones">Funciones</div>
            <?php endif; ?>
        <?php endif; ?>
    </div>

    <div class="game-grid">
        <?php if (empty($games)): ?>
            <div style="grid-column: 1 / -1; text-align: center; color: #444; padding: 40px; font-size: 1.1rem;">
                <?php if (empty($user_categorias)): ?>
                    Aún no se te han asignado categorías de juegos. Por favor, contacta con un administrador.
                <?php else: ?>
                    No hay juegos disponibles en tus categorías asignadas todavía.
                <?php endif; ?>
            </div>
        <?php else: ?>
            <?php foreach ($games as $game): ?>
                <div class="game-card" data-category="<?php echo htmlspecialchars(strtolower($game['categoria'])); ?>">
                    <div class="game-header">
                        <img src="<?php echo htmlspecialchars(getGameThumbnail($game)); ?>" alt="<?php echo htmlspecialchars(formatCategory($game['categoria'])); ?>" style="height: 200px; object-fit: cover; width: 100%;">
                    </div>
                    <div class="game-info">
                        <div class="game-title"><?php echo htmlspecialchars($game['titulo']); ?></div>
                        <div class="game-tag"><?php echo htmlspecialchars(formatCategory($game['categoria'])); ?></div>
                        <div>
                            <a href="tutorial.php?id=<?php echo (int) $game['id']; ?>" class="play-btn" style="text-decoration: none; display: inline-block;">Jugar</a>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const chips = document.querySelectorAll('.filter-chip');
            const cards = document.querySelectorAll('.game-card');

            chips.forEach(chip => {
                chip.addEventListener('click', function() {
                    const category = this.dataset.filter;

                    chips.forEach(c => c.classList.remove('active'));
                    this.classList.add('active');

                    if (category === 'todos') {
                        cards.forEach(card => card.style.display = 'flex');
                    } else {
                        cards.forEach(card => {
                            card.style.display = card.dataset.category === category ? 'flex' : 'none';
                        });
                    }
                });
            });
        });
    </script>
</body>

</html>