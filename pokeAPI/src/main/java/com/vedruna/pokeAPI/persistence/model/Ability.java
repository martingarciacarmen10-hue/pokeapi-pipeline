package com.vedruna.pokeAPI.persistence.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@Entity 
@Table (name = "abilities")
@NoArgsConstructor 
public class Ability {

    @Id
    @Column (name = "ability_id")
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    Long id;
    
    @Column (name = "name")
    String name;
    
    @Column (name = "description")
    String description;
}
