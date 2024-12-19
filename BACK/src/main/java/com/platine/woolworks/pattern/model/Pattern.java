package com.platine.woolworks.pattern.model;

import com.fasterxml.jackson.annotation.JsonTypeInfo;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.platine.woolworks.authentication.domain.MyUserAuthentication;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import jakarta.persistence.ManyToMany;
import jakarta.validation.constraints.NotNull;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;

@Getter
@Setter
@Builder
@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Pattern {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String description;
    @ManyToOne
    private MyUserAuthentication user;
    @NotNull
    @Enumerated(EnumType.STRING)
    private TypePattern type; 
    @NotNull
    @Enumerated(EnumType.STRING)
    private Difficulty difficulty;
    @JsonProperty("image")
    private String imageUrl;
    @NotNull
    @JsonProperty("pdf")
    private String pdfUrl;     
    private List<Long> comments;
    private double rating;
}
