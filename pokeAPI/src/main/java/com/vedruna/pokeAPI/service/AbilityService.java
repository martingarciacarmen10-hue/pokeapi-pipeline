package com.vedruna.pokeAPI.service;

import java.util.List;

import com.vedruna.pokeAPI.persistence.model.Ability;
import com.vedruna.pokeAPI.persistence.model.Pokemon;

public interface AbilityService {

    public Ability createAbility(Ability ability);

    public List<Ability> getAllAbilities();

    public List<Pokemon> getPokemonsByAbilityId(Long abilityId);

}
