package com.vedruna.pokeAPI.persistence.model;
import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// @Getter y @Setter en vez de @Data: con relaciones en los dos sentidos
// (Pokemon <-> Trainer) el hashCode/toString de @Data entra en bucle infinito
@Getter
@Setter
@Entity
@Table(name = "pokemon")
@NoArgsConstructor 
public class Pokemon {
    @Id
    @Column (name = "pokemon_id")
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    Long id;

    @Column (name = "name")
    String name;

    @Column (name = "imagen_url")
    String imagenUrl;

    @Column (name = "type")
    String type;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trainer_id" ,referencedColumnName = "trainer_id")
    Trainer trainer;

    @ManyToMany (fetch = FetchType.LAZY)
    @JoinTable (
        name = "pokemon_abilities",
        joinColumns = {@JoinColumn(name = "pokemon_id",referencedColumnName = "pokemon_id") },
        inverseJoinColumns = {@JoinColumn(name = "ability_id",referencedColumnName = "ability_id") }
    )
    Set<Ability> abilities = new HashSet<>();
}
