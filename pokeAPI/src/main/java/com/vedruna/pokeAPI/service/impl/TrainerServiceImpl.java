package com.vedruna.pokeAPI.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.vedruna.pokeAPI.exception.BadRequestException;
import com.vedruna.pokeAPI.exception.ConflictException;
import com.vedruna.pokeAPI.exception.NotFoundException;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.Trainer;
import com.vedruna.pokeAPI.persistence.repository.PokemonRepository;
import com.vedruna.pokeAPI.persistence.repository.TrainerRepository;
import com.vedruna.pokeAPI.service.TrainerService;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class TrainerServiceImpl implements TrainerService {

    private static final int MAX_POKEMONS = 6;

    TrainerRepository trainerRepository;

    PokemonRepository pokemonRepository;

    @Override
    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }

    @Override
    public Trainer getTrainerById(Long id) {
        return trainerRepository.findById(id).orElseThrow(() -> new NotFoundException("Trainer not found with id: " + id));
    }

    @Override
    public Trainer createTrainer(Trainer trainer) {
        trainer.setId(null);
        return trainerRepository.save(trainer);
    }

    @Override
    public void deleteTrainer(Long id) {
        if (!trainerRepository.existsById(id)) {
            throw new NotFoundException("Trainer not found with id: " + id);
        }
        if (pokemonRepository.countByTrainerId(id) > 0) {
            throw new ConflictException("Trainer with id " + id + " still has pokemons, they must be released first");
        }
        trainerRepository.deleteById(id);
    }

    @Override
    @Transactional
    public Pokemon catchPokemonByTrainer(Long trainerId, Long pokemonId) {

        Trainer trainer = getTrainerById(trainerId);

        Pokemon pokemon = pokemonRepository.findById(pokemonId).orElseThrow(() -> new NotFoundException("Pokemon not found with id: " + pokemonId));

        
        if (pokemon.getTrainer() != null && pokemon.getTrainer().getId().equals(trainerId)) {
            return pokemon;
        }
        if (pokemonRepository.countByTrainerId(trainerId) >= MAX_POKEMONS) {
            throw new BadRequestException("Trainer with id " + trainerId + " already has " + MAX_POKEMONS + " pokemons, cannot catch more");
        }
        
        pokemon.setTrainer(trainer);
        return pokemonRepository.save(pokemon);
    }

    @Override
    public List<Pokemon> showPokemonByTrainer(Long trainerId) {
        if (!trainerRepository.existsById(trainerId)) {
            throw new NotFoundException("Trainer not found with id: " + trainerId);
        }
        return pokemonRepository.findByTrainerId(trainerId);
    }

}
