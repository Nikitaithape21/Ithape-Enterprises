
package com.example.ithape_enterprises.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.ithape_enterprises.entity.Address;

public interface AddressRepository extends JpaRepository<Address, Long> {

    List<Address> findAllByUser_IdOrderByCreatedAtDesc(Long userId);

    Optional<Address> findByIdAndUser_Id(Long id, Long userId);
}
