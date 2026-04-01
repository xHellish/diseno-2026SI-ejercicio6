package com.lanchas.guias.repository;

import com.lanchas.guias.model.Guia;
import io.micronaut.data.annotation.Repository;
import io.micronaut.data.jpa.repository.JpaRepository;
import java.util.List;

@Repository
public interface GuiaRepository extends JpaRepository<Guia, Long> {

    List<Guia> findByActivoTrue();

    List<Guia> findByComunidad(String comunidad);
}
