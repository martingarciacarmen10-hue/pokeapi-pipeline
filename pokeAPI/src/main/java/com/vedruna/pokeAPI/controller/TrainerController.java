package com.vedruna.pokeAPI.controller;

import java.util.List;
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

import com.vedruna.pokeAPI.controller.converter.PokemonConverter;
import com.vedruna.pokeAPI.controller.converter.TrainerConverter;
import com.vedruna.pokeAPI.controller.dto.PokemonDto;
import com.vedruna.pokeAPI.controller.dto.TrainerDto;
import com.vedruna.pokeAPI.controller.dto.TrainerSummaryDto;
import com.vedruna.pokeAPI.persistence.model.Trainer;
import com.vedruna.pokeAPI.service.TrainerService;

import lombok.AllArgsConstructor;

@RestController 
@RequestMapping ("/api/v1/trainers")
@CrossOrigin
@AllArgsConstructor 
public class TrainerController {
    TrainerService trainerService;
    TrainerConverter trainerConverter;
    PokemonConverter pokemonConverter;

    @GetMapping
    public ResponseEntity<List<TrainerDto>> getAllTrainers() {
        return ResponseEntity.status(HttpStatus.OK).body(trainerService.getAllTrainers().stream().map(trainerConverter::convertToDto).collect(Collectors.toList()));
    }

    @GetMapping ("/{id}")
    public ResponseEntity<TrainerDto> getTrainerById(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.OK).body(trainerConverter.convertToDto(trainerService.getTrainerById(id)));
    }

    @PostMapping
    public ResponseEntity<TrainerDto> createTrainer(@RequestBody TrainerDto trainerDto) {
        Trainer createdTrainer = trainerService.createTrainer(trainerConverter.convertToEntity(trainerDto));
        return ResponseEntity.status(HttpStatus.CREATED).body(trainerConverter.convertToDto(createdTrainer));
    }

    @DeleteMapping ("/{id}")
    public ResponseEntity<Void> deleteTrainer(@PathVariable Long id) {
        trainerService.deleteTrainer(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    @PutMapping ("/{trainerId}/pokemons/{pokemonId}")
    public ResponseEntity<PokemonDto> catchPokemonByTrainer(@PathVariable Long trainerId, @PathVariable Long pokemonId) {
        return ResponseEntity.status(HttpStatus.OK).body(pokemonConverter.convertToDto(trainerService.catchPokemonByTrainer(trainerId, pokemonId)));
    }

    @GetMapping ("/{id}/pokemons")
    public ResponseEntity<List<PokemonDto>> showPokemonByTrainer(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.OK).body(trainerService.showPokemonByTrainer(id).stream().map(pokemonConverter::convertToDto).collect(Collectors.toList()));
    }

    @GetMapping ("/{id}/summary")
    public ResponseEntity<TrainerSummaryDto> getTrainerSummary(@PathVariable Long id) {
        Trainer trainer = trainerService.getTrainerById(id);
        TrainerSummaryDto summary = trainerConverter.convertToSummaryDto(trainer, trainerService.showPokemonByTrainer(id));
        return ResponseEntity.status(HttpStatus.OK).body(summary);
    }

}
