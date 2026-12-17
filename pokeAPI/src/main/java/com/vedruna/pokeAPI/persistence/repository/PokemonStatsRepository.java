package com.vedruna.pokeAPI.persistence.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.PokemonStats;

public interface PokemonStatsRepository extends JpaRepository<PokemonStats, Long> {
    Optional<PokemonStats> findByPokemon(Pokemon pokemon);
}
