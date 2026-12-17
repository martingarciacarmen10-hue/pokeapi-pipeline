package com.vedruna.pokeAPI.controller.dto;

import lombok.Data;

@Data 
public class PokemonStatsDto {

    Long id;
    Integer hp;
    Integer attack;
    Integer defense;
    Integer speed;
    Double height;
    Double weight;
    Long pokemonId;
}
