package com.vedruna.pokeAPI.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vedruna.pokeAPI.controller.converter.AbilityConverter;
import com.vedruna.pokeAPI.controller.converter.PokemonConverter;
import com.vedruna.pokeAPI.controller.dto.AbilityDto;
import com.vedruna.pokeAPI.controller.dto.PokemonDto;
import com.vedruna.pokeAPI.persistence.model.Ability;
import com.vedruna.pokeAPI.service.AbilityService;

import lombok.AllArgsConstructor;

@RestController 
@RequestMapping ("/api/v1/abilities")
@CrossOrigin
@AllArgsConstructor 
public class AbilityController {

    AbilityService abilityService;

    AbilityConverter abilityConverter;

    PokemonConverter pokemonConverter;

    @PostMapping
    public ResponseEntity<AbilityDto> createAbility(@RequestBody AbilityDto abilityDto) {
        Ability createdAbility = abilityService.createAbility(abilityConverter.convertToEntity(abilityDto));
        return ResponseEntity.status(HttpStatus.CREATED).body(abilityConverter.convertToDto(createdAbility));
    }

    @GetMapping
    public ResponseEntity<List<AbilityDto>> getAllAbilities() {
        return ResponseEntity.status(HttpStatus.OK).body(abilityService.getAllAbilities().stream().map(abilityConverter::convertToDto).collect(Collectors.toList()));
    }

    @GetMapping ("/{id}/pokemons")
    public ResponseEntity<List<PokemonDto>> getPokemonsByAbilityId(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.OK).body(abilityService.getPokemonsByAbilityId(id).stream().map(pokemonConverter::convertToDto).collect(Collectors.toList()));
    }
}
