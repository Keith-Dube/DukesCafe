package com.dukescafe.repository;

import com.dukescafe.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findBySessionId(String sessionId);
    Optional<Cart> findByUserId(Long userId);
    void deleteBySessionId(String sessionId);
    boolean existsBySessionId(String sessionId);
}