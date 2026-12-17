package com.vedruna.pokeAPI.controller.converter;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

import com.vedruna.pokeAPI.controller.dto.PokemonDto;
import com.vedruna.pokeAPI.controller.dto.TrainerDto;
import com.vedruna.pokeAPI.controller.dto.TrainerSummaryDto;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.model.Trainer;

import lombok.AllArgsConstructor;

@Component 
@AllArgsConstructor
public class TrainerConverter {

    PokemonConverter pokemonConverter;

    public TrainerDto convertToDto(Trainer trainer) {
        TrainerDto trainerDto = new TrainerDto();
        trainerDto.setId(trainer.getId());
        trainerDto.setName(trainer.getName());
        trainerDto.setHometown(trainer.getHometown());
        List <PokemonDto> pokemonDtos = new ArrayList<>();
        for (Pokemon pokemon : trainer.getPokemons()){
            pokemonDtos.add(pokemonConverter.convertToDto(pokemon));
        }
        trainerDto.setPokemons(pokemonDtos);
        return trainerDto;
    }

    // Los pokemons de un entrenador no se reciben aquí: se asignan con
    // PUT /trainers/{trainerId}/pokemons/{pokemonId}
    public Trainer convertToEntity(TrainerDto trainerDto) {
        Trainer trainer = new Trainer();
        trainer.setId(trainerDto.getId());
        trainer.setName(trainerDto.getName());
        trainer.setHometown(trainerDto.getHometown());
        return trainer;
    }

    public TrainerSummaryDto convertToSummaryDto(Trainer trainer, List<Pokemon> pokemons) {
        TrainerSummaryDto summary = new TrainerSummaryDto();
        summary.setId(trainer.getId());
        summary.setName(trainer.getName());
        summary.setTotalPokemons(pokemons.size());
        summary.setTypes(pokemons.stream()
                .map(Pokemon::getType)
                .filter(type -> type != null)
                .distinct()
                .toList());
        return summary;
    }
}
