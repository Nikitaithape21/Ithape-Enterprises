
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.OrderItem;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByOrder_IdOrderByIdAsc(Long orderId);

    List<OrderItem> findByProduct_Id(Long productId);

    long countByOrder_Id(Long orderId);
}
