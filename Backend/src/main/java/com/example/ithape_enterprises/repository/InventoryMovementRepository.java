
package com.example.ithape_enterprises.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ithape_enterprises.entity.InventoryMovement;

@Repository
public interface InventoryMovementRepository
        extends JpaRepository<InventoryMovement, Long> {

    List<InventoryMovement> findAllByOrderByCreatedAtDesc();

    List<InventoryMovement> findByProduct_IdOrderByCreatedAtDesc(
            Long productId);
}
