package com.platine.woolworks.pattern.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.TypePattern;

import jakarta.transaction.Transactional;

public interface PatternRepository extends JpaRepository<Pattern, Long> {
    
    @Transactional
    @Query("""
        SELECT p FROM Pattern p 
        WHERE (:name IS NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%')))
        AND (:type IS NULL OR p.type = :type)
        AND (:difficulty IS NULL OR p.difficulty = :difficulty)
        ORDER BY p.id DESC
        """)
    Page<Pattern> findAllByName(@Param("name") String name, Pageable pageable, @Param("type") TypePattern type, @Param("difficulty") Difficulty difficulty);
    
    @Transactional
    @Query("""
        SELECT p FROM Pattern p 
        WHERE (p.user.id = :idUser)
        AND (:name IS NOT NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%')))
        AND (:type IS NULL OR p.type = :type)
        AND (:difficulty IS NULL OR p.difficulty = :difficulty)
        ORDER BY p.id DESC
        """)
    Page<Pattern> findByUser_IdAndName(@Param("idUser") Long idUser, @Param("name") String name, Pageable pageable,  @Param("type") TypePattern type, @Param("difficulty") Difficulty difficulty);
}
