<header class="header">
    <img src="Imagenes/logoguttmann-removebg-preview.png" alt="Institut Guttmann" class="logo-small">

    <div class="search-container">
        <i class="fas fa-search search-icon"></i>
        <input type="text" class="search-bar" placeholder="Buscar juegos...">
    </div>

    <div class="header-actions">
        <div style="margin-right: 15px; font-weight: bold;">Hola,
            <?php echo htmlspecialchars($_SESSION['user_nombre']); ?>
        </div>
        <div class="profile-icon">
            <i class="fas fa-user"></i>
        </div>
        <a href="logout.php" class="logout-btn" style="text-decoration: none; color: inherit;">Cerrar Sesión</a>
    </div>
</header>