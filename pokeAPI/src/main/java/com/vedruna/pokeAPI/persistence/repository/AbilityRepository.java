package com.vedruna.pokeAPI.persistence.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vedruna.pokeAPI.persistence.model.Ability;

public interface AbilityRepository extends JpaRepository<Ability, Long> {

}
