package com.vedruna.pokeAPI.controller.converter;

import org.springframework.stereotype.Component;

import com.vedruna.pokeAPI.controller.dto.PokemonStatsDto;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.PokemonStats;

@Component 
public class PokemonStatsConverter {

    public PokemonStatsDto convertToDto(PokemonStats pokemonStats) {
        PokemonStatsDto pokemonStatsDto = new PokemonStatsDto();
        pokemonStatsDto.setId(pokemonStats.getId());
        pokemonStatsDto.setHp(pokemonStats.getHp());
        pokemonStatsDto.setAttack(pokemonStats.getAttack());
        pokemonStatsDto.setDefense(pokemonStats.getDefense());
        pokemonStatsDto.setSpeed(pokemonStats.getSpeed());
        pokemonStatsDto.setHeight(pokemonStats.getHeight());
        pokemonStatsDto.setWeight(pokemonStats.getWeight());
        pokemonStatsDto.setPokemonId(pokemonStats.getPokemon().getId());
        return pokemonStatsDto;
    }

    public PokemonStats convertToEntity(PokemonStatsDto pokemonStatsDto) {
        PokemonStats pokemonStats = new PokemonStats();
        pokemonStats.setId(pokemonStatsDto.getId());
        pokemonStats.setHp(pokemonStatsDto.getHp());
        pokemonStats.setAttack(pokemonStatsDto.getAttack());
        pokemonStats.setDefense(pokemonStatsDto.getDefense());
        pokemonStats.setSpeed(pokemonStatsDto.getSpeed());
        pokemonStats.setHeight(pokemonStatsDto.getHeight());
        pokemonStats.setWeight(pokemonStatsDto.getWeight());
        if (pokemonStatsDto.getPokemonId() != null) {
            // Solo referencia por id: el pokemon ya existe en la BD
            Pokemon pokemon = new Pokemon();
            pokemon.setId(pokemonStatsDto.getPokemonId());
            pokemonStats.setPokemon(pokemon);
        }
        return pokemonStats;
    }
}
