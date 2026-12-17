package com.vedruna.pokeAPI.persistence.model;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Entity 
@NoArgsConstructor 
@Table (name = "trainers")
public class Trainer {

    @Id
    @Column (name = "trainer_id")
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    Long id;

    @Column (name = "name")
    String name;

    @Column (name = "hometown")
    String hometown;

    @OneToMany(mappedBy = "trainer", fetch = FetchType.LAZY)
    List<Pokemon> pokemons = new ArrayList<>();

}
