package com.vedruna.pokeAPI.service;

import java.util.List;
import java.util.Set;

import com.vedruna.pokeAPI.persistence.model.Ability;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.PokemonStats;

public interface PokemonService {

    public List<Pokemon> getAllPokemons();
    public Pokemon getPokemonById(Long pokemonId);
    public Pokemon createPokemon(Pokemon pokemon);
    public Pokemon updatePokemon(Long pokemonId, Pokemon pokemon);
    public void deletePokemon(Long pokemonId);

    public PokemonStats createPokemonStat(Long pokemonId, PokemonStats pokemonStats);
    public PokemonStats getPokemonStatById(Long pokemonId);
    public PokemonStats updatePokemonStat(Long pokemonId, PokemonStats pokemonStats);

    public Pokemon addAbilityToPokemon(Long pokemonId, Long abilityId);
    public void removeAbilityFromPokemon(Long pokemonId, Long abilityId);
    public Set<Ability> getAbilitiesByPokemonId(Long pokemonId);
}
