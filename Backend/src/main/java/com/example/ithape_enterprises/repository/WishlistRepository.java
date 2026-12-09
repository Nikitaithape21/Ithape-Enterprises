
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WishlistRepository extends JpaRepository<Wishlist, Long> {

    // Find wishlist using registered user's ID
    Optional<Wishlist> findByUser_Id(Long userId);

    // Check whether the user already has a wishlist
    boolean existsByUser_Id(Long userId);
}
