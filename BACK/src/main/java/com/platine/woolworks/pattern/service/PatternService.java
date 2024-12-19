package com.platine.woolworks.pattern.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.platine.woolworks.Utils;
import com.platine.woolworks.pattern.model.CreatePattern;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.UpdatePattern;
import com.platine.woolworks.pattern.repository.PatternRepository;

@Service
public class PatternService {
    
    @Autowired
    private PatternRepository patternRepository;

    /**
     * Get patterns from the database
     * @param id 
     * @return the pattern
     */
    public Pattern getPattern(Long id) {
        Pattern pattern = patternRepository.findById(id).orElse(null);
        if (pattern == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pattern does not exist");
        }
        return pattern;
    }

    /**
     * Get all patterns from the database
     * @return the list of patterns
     */
    public Page<Pattern> getPatterns(Pageable pageable, String name, String type, String difficulty) {
        return patternRepository.findAllByName(name, pageable, Utils.toTypePattern(type), Utils.toDifficulty(difficulty));
    }
    

    /**
     * Get patterns from the database by user
     * @param idUser 
     * @return the list of patterns
     */
    public Page<Pattern> getPatternsByUser(Long idUser, Pageable pageable, String search,  String type, String difficulty) {
        return patternRepository.findByUser_IdAndName(idUser, search, pageable, Utils.toTypePattern(type), Utils.toDifficulty(difficulty));
    }

    /**
     * Create a pattern in the database
     * @param createPattern 
     * @return the created pattern
     */
    public Pattern createPattern(CreatePattern createPattern) {
        if (createPattern == null) {
            throw new IllegalArgumentException("createPattern cannot be null");
        }
        Pattern pattern = Pattern.builder()
            .name(createPattern.getName())
            .description(createPattern.getDescription())
            .user(createPattern.getUser())
            .type(createPattern.getType())
            .difficulty(createPattern.getDifficulty())
            .imageUrl(createPattern.getImageUrl())
            .pdfUrl(createPattern.getPdfUrl())
            .build();
        return patternRepository.save(pattern);
    }

    /**
     * Update a pattern in the database
     * @param id 
     * @param createPattern 
     * @return the updated pattern
     */
    public Pattern updatePattern(UpdatePattern updatePattern) {
        if (updatePattern == null) {
            throw new IllegalArgumentException("updatePattern cannot be null");
        }
        Pattern pattern = getPattern(updatePattern.getId());
        pattern = UpdatePattern.toPattern(updatePattern, pattern);
        return patternRepository.save(pattern);
    }    

    /**
     * Delete a pattern in the database
     * @param id 
     */
    public Pattern deletePattern(Long id) {
        Pattern pattern = getPattern(id);
        patternRepository.deleteById(id);
        return pattern;
    }

    public Pattern addComment(Long id, Long idCommment, double rating) {
        Pattern pattern = this.getPattern(id);
        List<Long> listIdComment = pattern.getComments();
        if (listIdComment == null) {
            listIdComment = new ArrayList<>();
        }
        listIdComment.add(idCommment);
        pattern.setComments(listIdComment);
        pattern.setRating((pattern.getRating() + rating) / 2);
        this.patternRepository.save(pattern);
        return pattern;
    }
}
