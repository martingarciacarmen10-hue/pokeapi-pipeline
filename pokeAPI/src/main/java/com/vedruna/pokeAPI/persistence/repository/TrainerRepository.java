package com.vedruna.pokeAPI.persistence.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vedruna.pokeAPI.persistence.model.Trainer;

public interface TrainerRepository extends JpaRepository<Trainer, Long> {

}
