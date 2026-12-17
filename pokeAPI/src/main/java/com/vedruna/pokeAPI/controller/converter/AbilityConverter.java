package com.vedruna.pokeAPI.controller.converter;

import org.springframework.stereotype.Component;

import com.vedruna.pokeAPI.controller.dto.AbilityDto;
import com.vedruna.pokeAPI.persistence.model.Ability;

@Component 
public class AbilityConverter {

    public AbilityDto convertToDto(Ability abilities) {
        AbilityDto abilityDto = new AbilityDto();
        abilityDto.setId(abilities.getId());
        abilityDto.setName(abilities.getName());
        abilityDto.setDescription(abilities.getDescription());
        return abilityDto;
    }

    public Ability convertToEntity(AbilityDto abilityDto) {
        Ability abilities = new Ability();
        abilities.setId(abilityDto.getId());
        abilities.setName(abilityDto.getName());
        abilities.setDescription(abilityDto.getDescription());
        return abilities;
    }

}
