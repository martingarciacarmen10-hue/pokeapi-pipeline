-- ============================================================
--  Datos de prueba · API REST de Pokémon
--  Se ejecuta en cada arranque, por eso usa INSERT IGNORE con ids
--  fijos: si la fila ya existe, no se duplica.
-- ============================================================

-- Entrenadores
INSERT IGNORE INTO trainers (trainer_id, name, hometown) VALUES
    (1, 'Ash Ketchum', 'Pueblo Paleta'),
    (2, 'Misty', 'Ciudad Celeste'),
    (3, 'Brock', 'Ciudad Plateada'),
    (4, 'Gary Oak', 'Pueblo Paleta');

-- Pokémon (los que tienen trainer_id NULL son salvajes)
INSERT IGNORE INTO pokemon (pokemon_id, name, imagen_url, `type`, trainer_id) VALUES
    (1, 'Pikachu',   'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',  'Electrico', 1),
    (2, 'Charizard', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',   'Fuego',     1),
    (3, 'Bulbasaur', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',   'Planta',    1),
    (4, 'Starmie',   'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/121.png', 'Agua',      2),
    (5, 'Psyduck',   'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/54.png',  'Agua',      2),
    (6, 'Onix',      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/95.png',  'Roca',      3),
    (7, 'Geodude',   'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png',  'Roca',      3),
    (8, 'Eevee',     'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png', 'Normal',    NULL),
    (9, 'Snorlax',   'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png', 'Normal',    NULL);

-- Estadísticas (1:1). Los Pokémon 7, 8 y 9 se dejan sin ficha para probar el 404 y el POST de stats
INSERT IGNORE INTO pokemon_stats (stat_id, hp, attack, defense, speed, height, weight, pokemon_id) VALUES
    (1, 35,  55, 40,  90, 0.4,  6.0,   1),
    (2, 78,  84, 78,  100, 1.7, 90.5,  2),
    (3, 45,  49, 49,  45, 0.7,  6.9,   3),
    (4, 60,  75, 85,  115, 1.1, 80.0,  4),
    (5, 50,  52, 48,  55, 0.8,  19.6,  5),
    (6, 35,  45, 160, 70, 8.8,  210.0, 6);

-- Habilidades
INSERT IGNORE INTO abilities (ability_id, name, description) VALUES
    (1, 'Static',      'Puede paralizar al rival al contacto'),
    (2, 'Blaze',       'Potencia los ataques de tipo Fuego cuando tiene pocos PS'),
    (3, 'Overgrow',    'Potencia los ataques de tipo Planta cuando tiene pocos PS'),
    (4, 'Torrent',     'Potencia los ataques de tipo Agua cuando tiene pocos PS'),
    (5, 'Sturdy',      'Resiste los golpes que lo dejarian K.O. de un solo ataque'),
    (6, 'Rock Head',   'No sufre dano por retroceso'),
    (7, 'Water Absorb','Recupera PS al recibir ataques de tipo Agua'),
    (8, 'Adaptability','Aumenta la potencia de los ataques de su mismo tipo');

-- Relación n:m Pokémon <-> habilidades
INSERT IGNORE INTO pokemon_abilities (pokemon_id, ability_id) VALUES
    (1, 1),
    (2, 2),
    (3, 3),
    (4, 7),
    (5, 7),
    (6, 5), (6, 6),
    (7, 5), (7, 6),
    (8, 8);
