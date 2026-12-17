package com.vedruna.pokeAPI.controller.converter;

import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

import com.vedruna.pokeAPI.controller.dto.AbilityDto;
import com.vedruna.pokeAPI.controller.dto.PokemonDto;
import com.vedruna.pokeAPI.persistence.model.Ability;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.Trainer;

import lombok.AllArgsConstructor;

@Component 
@AllArgsConstructor 
public class PokemonConverter {

    AbilityConverter abilityConverter;

    public PokemonDto convertToDto(Pokemon pokemon) {
        PokemonDto dto = new PokemonDto();
        dto.setId(pokemon.getId());
        dto.setName(pokemon.getName());
        dto.setImagenUrl(pokemon.getImagenUrl());
        dto.setType(pokemon.getType());
        // Un pokemon salvaje no tiene entrenador
        if (pokemon.getTrainer() != null) {
            dto.setTrainerId(pokemon.getTrainer().getId());
        }
        Set <AbilityDto> abilityDtos = new HashSet<>();
        for (Ability ability : pokemon.getAbilities()) {
            abilityDtos.add(abilityConverter.convertToDto(ability));
        }
        dto.setAbilities(abilityDtos);
        return dto;
    }

    public Pokemon convertToEntity(PokemonDto dto) {
        Pokemon pokemon = new Pokemon();
        pokemon.setId(dto.getId());
        pokemon.setName(dto.getName());
        pokemon.setImagenUrl(dto.getImagenUrl());
        pokemon.setType(dto.getType());
        if (dto.getTrainerId() != null) {
            // Solo referencia por id: el entrenador ya existe en la BD
            Trainer trainer = new Trainer();
            trainer.setId(dto.getTrainerId());
            pokemon.setTrainer(trainer);
        }
        if (dto.getAbilities() != null) {
            Set <Ability> abilities = new HashSet<>();
            for (AbilityDto abilityDto : dto.getAbilities()) {
                abilities.add(abilityConverter.convertToEntity(abilityDto));
            }
            pokemon.setAbilities(abilities);
        }
        return pokemon;
    }
}
