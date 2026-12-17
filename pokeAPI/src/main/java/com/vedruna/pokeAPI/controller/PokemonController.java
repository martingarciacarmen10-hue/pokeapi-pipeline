package com.vedruna.pokeAPI.controller;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vedruna.pokeAPI.controller.converter.AbilityConverter;
import com.vedruna.pokeAPI.controller.converter.PokemonConverter;
import com.vedruna.pokeAPI.controller.converter.PokemonStatsConverter;
import com.vedruna.pokeAPI.controller.dto.AbilityDto;
import com.vedruna.pokeAPI.controller.dto.PokemonDto;
import com.vedruna.pokeAPI.controller.dto.PokemonStatsDto;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.PokemonStats;
import com.vedruna.pokeAPI.service.PokemonService;

import lombok.AllArgsConstructor;

@RestController 
@RequestMapping ("/api/v1/pokemons")
@CrossOrigin
@AllArgsConstructor 
public class PokemonController {

    PokemonService pokemonService;

    PokemonConverter pokemonConverter;

    PokemonStatsConverter pokemonStatsConverter;

    AbilityConverter abilityConverter;

    // ---------- Pokemon ----------

    @GetMapping
    public ResponseEntity<List<PokemonDto>> getAllPokemons() {
        return ResponseEntity.status(HttpStatus.OK).body(pokemonService.getAllPokemons().stream().map(pokemonConverter::convertToDto).collect(Collectors.toList()));
    }
    // ---------- Pokemon CRUD ----------
    @GetMapping ("/{pokemonId}")
    public ResponseEntity<PokemonDto> getPokemonById(@PathVariable Long pokemonId) {
        return ResponseEntity.status(HttpStatus.OK).body(pokemonConverter.convertToDto(pokemonService.getPokemonById(pokemonId)));
    }

    @PostMapping
    public ResponseEntity<PokemonDto> createPokemon(@RequestBody PokemonDto pokemonDto) {
        Pokemon createdPokemon = pokemonService.createPokemon(pokemonConverter.convertToEntity(pokemonDto));
        return ResponseEntity.status(HttpStatus.CREATED).body(pokemonConverter.convertToDto(createdPokemon));
    }

    @PutMapping ("/{pokemonId}")
    public ResponseEntity<PokemonDto> updatePokemon(@PathVariable Long pokemonId, @RequestBody PokemonDto pokemonDto) {
        Pokemon updatedPokemon = pokemonService.updatePokemon(pokemonId, pokemonConverter.convertToEntity(pokemonDto));
        return ResponseEntity.status(HttpStatus.OK).body(pokemonConverter.convertToDto(updatedPokemon));
    }

    @DeleteMapping ("/{pokemonId}")
    public ResponseEntity<Void> deletePokemon(@PathVariable Long pokemonId) {
        pokemonService.deletePokemon(pokemonId);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    // ---------- Estadisticas (1:1) ----------

    @PostMapping ("/{pokemonId}/stats")
    public ResponseEntity<PokemonStatsDto> createPokemonStat(@PathVariable Long pokemonId, @RequestBody PokemonStatsDto pokemonStatsDto) {
        PokemonStats pokemonStats = pokemonStatsConverter.convertToEntity(pokemonStatsDto);
        PokemonStats createdPokemonStats = pokemonService.createPokemonStat(pokemonId, pokemonStats);
        PokemonStatsDto createdPokemonStatsDto = pokemonStatsConverter.convertToDto(createdPokemonStats);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdPokemonStatsDto);
    }
    @GetMapping ("/{pokemonId}/stats")
    public ResponseEntity<PokemonStatsDto> getPokemonStatById(@PathVariable Long pokemonId) {
        return ResponseEntity.status(HttpStatus.OK).body(pokemonStatsConverter.convertToDto(pokemonService.getPokemonStatById(pokemonId)));
    }
    @PutMapping ("/{pokemonId}/stats")
    public ResponseEntity<PokemonStatsDto> updatePokemonStat(@PathVariable Long pokemonId, @RequestBody PokemonStatsDto pokemonStatsDto) {
        PokemonStats pokemonStats = pokemonStatsConverter.convertToEntity(pokemonStatsDto);
        PokemonStatsDto updatedPokemonStatsDto = pokemonStatsConverter.convertToDto(pokemonService.updatePokemonStat(pokemonId, pokemonStats));
        return ResponseEntity.status(HttpStatus.OK).body(updatedPokemonStatsDto);
    }

    // ---------- Habilidades (n:m) ----------

    @PostMapping ("/{pokemonId}/abilities/{abilityId}")
    public ResponseEntity<PokemonDto> addAbilityToPokemon(@PathVariable Long pokemonId, @PathVariable Long abilityId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(pokemonConverter.convertToDto(pokemonService.addAbilityToPokemon(pokemonId, abilityId)));
    }

    @DeleteMapping ("/{pokemonId}/abilities/{abilityId}")
    public ResponseEntity<Void> removeAbilityFromPokemon(@PathVariable Long pokemonId, @PathVariable Long abilityId) {
        pokemonService.removeAbilityFromPokemon(pokemonId, abilityId);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    @GetMapping ("/{pokemonId}/abilities")
    public ResponseEntity<Set<AbilityDto>> getAbilitiesByPokemonId(@PathVariable Long pokemonId) {
        return ResponseEntity.status(HttpStatus.OK).body(pokemonService.getAbilitiesByPokemonId(pokemonId).stream().map(abilityConverter::convertToDto).collect(Collectors.toSet()));
    }
}
