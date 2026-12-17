package com.vedruna.pokeAPI.controller.dto;

import java.util.List;

import lombok.Data;

@Data 
public class TrainerSummaryDto {
    Long id;
    String name;
    int totalPokemons;
    List<String> types;
}
