
package com.example.ithape_enterprises.repository;

import com.example.ithape_enterprises.entity.Order;
import com.example.ithape_enterprises.entity.Order.OrderStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    Optional<Order> findByIdAndDeletedFalse(Long id);

    Optional<Order> findByOrderNumberAndDeletedFalse(String orderNumber);

    List<Order> findByUser_IdAndDeletedFalseOrderByOrderDateDesc(Long userId);

    List<Order> findByDeletedFalseOrderByOrderDateDesc();

    List<Order> findByOrderStatusAndDeletedFalseOrderByOrderDateDesc(
            OrderStatus orderStatus);

    long countByDeletedFalse();

    long countByOrderStatusAndDeletedFalse(OrderStatus orderStatus);

    boolean existsByOrderNumber(String orderNumber);
}
