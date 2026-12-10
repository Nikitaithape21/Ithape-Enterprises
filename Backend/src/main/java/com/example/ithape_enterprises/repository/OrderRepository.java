
package com.example.ithape_enterprises.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.ithape_enterprises.entity.Order;
import com.example.ithape_enterprises.entity.Order.OrderStatus;
import com.example.ithape_enterprises.entity.Order.PaymentStatus;

import jakarta.persistence.LockModeType;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    Optional<Order> findByIdAndDeletedFalse(Long id);

    // Lock the order row during status updates and cancellation.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            SELECT o
            FROM Order o
            WHERE o.id = :orderId
              AND o.deleted = false
            """)
    Optional<Order> findByIdAndDeletedFalseForUpdate(
            @Param("orderId") Long orderId);

    Optional<Order> findByOrderNumberAndDeletedFalse(String orderNumber);

    List<Order> findByUser_IdAndDeletedFalseOrderByOrderDateDesc(Long userId);

    List<Order> findByDeletedFalseOrderByOrderDateDesc();

    List<Order> findByOrderStatusAndDeletedFalseOrderByOrderDateDesc(
            OrderStatus orderStatus);

    long countByDeletedFalse();

    long countByOrderStatusAndDeletedFalse(OrderStatus orderStatus);

    @Query("""
            SELECT COALESCE(SUM(o.totalAmount), 0)
            FROM Order o
            WHERE o.deleted = false
              AND o.paymentStatus = :paymentStatus
            """)
    BigDecimal calculateRevenue(
            @Param("paymentStatus") PaymentStatus paymentStatus);

    boolean existsByOrderNumber(String orderNumber);
}
