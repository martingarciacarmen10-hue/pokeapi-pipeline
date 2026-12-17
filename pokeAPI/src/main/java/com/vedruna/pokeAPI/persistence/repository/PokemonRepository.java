package com.vedruna.pokeAPI.persistence.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vedruna.pokeAPI.persistence.model.Pokemon;

public interface PokemonRepository extends JpaRepository<Pokemon, Long> {

    List<Pokemon> findByTrainerId(Long trainerId);

    long countByTrainerId(Long trainerId);

    List<Pokemon> findByAbilitiesId(Long abilityId);
}
