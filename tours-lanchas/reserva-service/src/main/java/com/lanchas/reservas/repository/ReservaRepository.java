package com.lanchas.reservas.repository;

import com.lanchas.reservas.model.Reserva;
import io.micronaut.data.annotation.Repository;
import io.micronaut.data.jpa.repository.JpaRepository;
import java.util.List;

@Repository
public interface ReservaRepository extends JpaRepository<Reserva, Long> {

    List<Reserva> findByTourId(Long tourId);

    List<Reserva> findByEstado(String estado);
}
