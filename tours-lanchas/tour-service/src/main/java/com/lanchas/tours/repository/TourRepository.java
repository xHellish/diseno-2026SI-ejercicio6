package com.lanchas.tours.repository;

import com.lanchas.tours.model.Tour;
import io.micronaut.data.annotation.Repository;
import io.micronaut.data.jpa.repository.JpaRepository;
import java.util.List;

@Repository
public interface TourRepository extends JpaRepository<Tour, Long> {

    List<Tour> findByActivoTrue();

    List<Tour> findByGuiaId(Long guiaId);

    List<Tour> findByUbicacionContains(String ubicacion);
}
