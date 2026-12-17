package com.vedruna.pokeAPI.controller.dto;

import java.util.List;

import lombok.Data;

@Data 
public class TrainerDto {
    Long id;
    String name;
    String hometown;
    List<PokemonDto> pokemons;
}

