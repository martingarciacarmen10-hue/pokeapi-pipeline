package com.vedruna.pokeAPI.persistence.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor 
@Table (name = "pokemon_stats")
@Entity 
public class PokemonStats {

    @Id 
    @Column (name = "stat_id")
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    Long id;
    @Column (name = "hp")
    Integer hp;
    @Column (name = "attack")
    Integer attack;
    @Column (name = "defense")
    Integer defense;
    @Column (name = "speed")
    Integer speed;
    @Column (name = "height")
    Double height;
    @Column (name = "weight")
    Double weight;
    @OneToOne (fetch = FetchType.LAZY)
    @JoinColumn (name = "pokemon_id", referencedColumnName = "pokemon_id" ,unique = true)
    Pokemon pokemon;
}
