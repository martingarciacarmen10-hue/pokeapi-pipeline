package com.vedruna.pokeAPI.service;

import java.util.List;

import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.Trainer;

public interface TrainerService {

    public List<Trainer> getAllTrainers();
    public Trainer getTrainerById(Long id);
    public Trainer createTrainer(Trainer trainer);
    public void deleteTrainer(Long id);
    public Pokemon catchPokemonByTrainer(Long trainerId, Long pokemonId);
    public List<Pokemon> showPokemonByTrainer(Long trainerId);
}
