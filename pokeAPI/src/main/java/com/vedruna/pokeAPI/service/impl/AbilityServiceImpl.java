package com.vedruna.pokeAPI.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.vedruna.pokeAPI.exception.NotFoundException;
import com.vedruna.pokeAPI.persistence.model.Ability;
import com.vedruna.pokeAPI.persistence.model.Pokemon;
import com.vedruna.pokeAPI.persistence.repository.AbilityRepository;
import com.vedruna.pokeAPI.persistence.repository.PokemonRepository;
import com.vedruna.pokeAPI.service.AbilityService;

import lombok.AllArgsConstructor;

@Service 
@AllArgsConstructor 
public class AbilityServiceImpl implements AbilityService {

    AbilityRepository abilityRepository;

    PokemonRepository pokemonRepository;

    @Override
    public Ability createAbility(Ability ability) {
        ability.setId(null);
        return abilityRepository.save(ability);
    }

    @Override
    public List<Ability> getAllAbilities() {
        return abilityRepository.findAll();
    }

    @Override
    public List<Pokemon> getPokemonsByAbilityId(Long abilityId) {
        if (!abilityRepository.existsById(abilityId)) {
            throw new NotFoundException("Ability not found with id: " + abilityId);
        }
        return pokemonRepository.findByAbilitiesId(abilityId);
    }

}
