package com.vedruna.pokeAPI.service.impl;

import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;

import com.vedruna.pokeAPI.exception.ConflictException;
import com.vedruna.pokeAPI.exception.NotFoundException;
import com.vedruna.pokeAPI.persistence.model.Ability;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.PokemonStats;
import com.vedruna.pokeAPI.persistence.repository.AbilityRepository;
import com.vedruna.pokeAPI.persistence.repository.PokemonRepository;
import com.vedruna.pokeAPI.persistence.repository.PokemonStatsRepository;
import com.vedruna.pokeAPI.service.PokemonService;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class PokemonServiceImpl implements PokemonService {

    PokemonRepository pokemonRepository;

    PokemonStatsRepository pokemonStatsRepository;
    
    AbilityRepository abilityRepository;

    @Override
    public List<Pokemon> getAllPokemons() {
        return pokemonRepository.findAll();
    }

    @Override
    public Pokemon getPokemonById(Long pokemonId) {
        return pokemonRepository.findById(pokemonId).orElseThrow(() -> new NotFoundException("Pokemon not found with id: " + pokemonId));
    }

    @Override
    public Pokemon createPokemon(Pokemon pokemon) {
        pokemon.setId(null);
        // Un pokemon nuevo nace salvaje y sin habilidades: el entrenador y las
        // habilidades se asignan con sus endpoints propios
        pokemon.setTrainer(null);
        pokemon.getAbilities().clear();
        return pokemonRepository.save(pokemon);
    }

    @Override
    public Pokemon updatePokemon(Long pokemonId, Pokemon pokemon) {
        Pokemon existingPokemon = getPokemonById(pokemonId);
        existingPokemon.setName(pokemon.getName());
        existingPokemon.setImagenUrl(pokemon.getImagenUrl());
        existingPokemon.setType(pokemon.getType());
        return pokemonRepository.save(existingPokemon);
    }

    @Override
    @Transactional
    public void deletePokemon(Long pokemonId) {
        Pokemon pokemon = getPokemonById(pokemonId);
        // Sus datos dependientes se van con él: la ficha y las filas de pokemon_abilities
        pokemonStatsRepository.findByPokemon(pokemon).ifPresent(pokemonStatsRepository::delete);
        pokemon.getAbilities().clear();
        pokemonRepository.delete(pokemon);
    }

    @Override
    @Transactional
    public PokemonStats createPokemonStat(Long pokemonId, PokemonStats pokemonStats) {
        Pokemon pokemon = getPokemonById(pokemonId);
        if (pokemonStatsRepository.findByPokemon(pokemon).isPresent()) {
            throw new ConflictException("Pokemon with id " + pokemonId + " already has stats");
        }
        pokemonStats.setId(null);
        pokemonStats.setPokemon(pokemon);
        return pokemonStatsRepository.save(pokemonStats);
    }

    @Override
    public PokemonStats getPokemonStatById(Long pokemonId) {
        Pokemon pokemon = getPokemonById(pokemonId);
        return pokemonStatsRepository.findByPokemon(pokemon).orElseThrow(() -> new NotFoundException("PokemonStats not found for pokemon with id: " + pokemonId));
    }

    @Override
    @Transactional
    public PokemonStats updatePokemonStat(Long pokemonId, PokemonStats pokemonStats) {
        PokemonStats existingPokemonStats = getPokemonStatById(pokemonId);

        existingPokemonStats.setHp(pokemonStats.getHp());
        existingPokemonStats.setAttack(pokemonStats.getAttack());
        existingPokemonStats.setDefense(pokemonStats.getDefense());
        existingPokemonStats.setHeight(pokemonStats.getHeight());
        existingPokemonStats.setWeight(pokemonStats.getWeight());
        existingPokemonStats.setSpeed(pokemonStats.getSpeed());

        return pokemonStatsRepository.save(existingPokemonStats);
    }

    @Override
    @Transactional
    public Pokemon addAbilityToPokemon(Long pokemonId, Long abilityId) {
        Pokemon pokemon = getPokemonById(pokemonId);
        Ability ability = abilityRepository.findById(abilityId).orElseThrow(() -> new NotFoundException("Ability not found with id: " + abilityId));

        pokemon.getAbilities().add(ability);
        return pokemonRepository.save(pokemon);
    }

    @Override
    @Transactional
    public void removeAbilityFromPokemon(Long pokemonId, Long abilityId) {
        Pokemon pokemon = getPokemonById(pokemonId);
        Ability ability = abilityRepository.findById(abilityId).orElseThrow(() -> new NotFoundException("Ability not found with id: " + abilityId)); 
        if (!pokemon.getAbilities().remove(ability)) {
            throw new NotFoundException("Pokemon with id " + pokemonId + " does not have the ability with id: " + abilityId);
        }
        pokemonRepository.save(pokemon);
    }

    @Override
    public Set<Ability> getAbilitiesByPokemonId(Long pokemonId) {
        return getPokemonById(pokemonId).getAbilities();
    }
    
}
