package com.vedruna.pokeAPI.controller.dto;

import java.util.Set;

import lombok.Data;

@Data 
public class PokemonDto {

    Long id;
    String name;
    String imagenUrl;
    String type;
    Long trainerId;
    Set<AbilityDto> abilities;
}
