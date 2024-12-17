package com.platine.woolworks.authentication.configuration;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;


/**
 * Repository for managing user data.
 *
 * This class provides methods for finding users by username, retrieving passwords,
 * and saving user authentication details. It interacts with the database to manage user data.
 */

public interface UserRepository extends JpaRepository<MyUserAuthentication, Long> {

 

    /**
     * Finds a user by username in the database.
     *
     * @param email The username of the user to find.
     * @return An Optional containing the user authentication details if found, or empty otherwise.
    */
    Optional<MyUserAuthentication> findByUsername(String username);

    /**
     * Finds a user by email in the database.
     *
     * @param email The email of the user to find.
     * @return An Optional containing the user authentication details if found, or empty otherwise.
    */
    Optional<MyUserAuthentication> findByEmail(String email);

    Optional<MyUserAuthentication> findByResetToken(String resetToken);

    /**
     * Deletes a user by email from the database.
     * @param email The email of the user to delete.
     */
    void deleteByEmail(String email);
}


