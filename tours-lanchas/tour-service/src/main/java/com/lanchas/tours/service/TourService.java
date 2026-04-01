package com.lanchas.tours.service;

import com.lanchas.tours.dto.TourRequest;
import com.lanchas.tours.model.Tour;
import com.lanchas.tours.repository.TourRepository;
import jakarta.inject.Singleton;
import java.util.List;

@Singleton
public class TourService {

    private final TourRepository tourRepository;

    public TourService(TourRepository tourRepository) {
        this.tourRepository = tourRepository;
    }

    public List<Tour> listarToursActivos() {
        return tourRepository.findByActivoTrue();
    }

    public Tour obtenerTour(Long id) {
        return tourRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Tour no encontrado con ID: " + id));
    }

    public Tour crearTour(TourRequest request) {
        if (request.getPrecio() <= 0) {
            throw new IllegalArgumentException("El precio debe ser mayor a 0.");
        }
        if (request.getCapacidad() <= 0) {
            throw new IllegalArgumentException("La capacidad debe ser mayor a 0.");
        }
        if (request.getDuracionHoras() <= 0) {
            throw new IllegalArgumentException("La duracion debe ser mayor a 0 horas.");
        }

        Tour tour = new Tour();
        tour.setNombre(request.getNombre());
        tour.setDescripcion(request.getDescripcion());
        tour.setUbicacion(request.getUbicacion());
        tour.setPrecio(request.getPrecio());
        tour.setDuracionHoras(request.getDuracionHoras());
        tour.setCapacidad(request.getCapacidad());
        tour.setGuiaId(request.getGuiaId());
        return tourRepository.save(tour);
    }

    public Tour actualizarTour(Long id, TourRequest request) {
        Tour tour = obtenerTour(id);
        tour.setNombre(request.getNombre());
        tour.setDescripcion(request.getDescripcion());
        tour.setUbicacion(request.getUbicacion());
        tour.setPrecio(request.getPrecio());
        tour.setDuracionHoras(request.getDuracionHoras());
        tour.setCapacidad(request.getCapacidad());
        tour.setGuiaId(request.getGuiaId());
        return tourRepository.update(tour);
    }

    public void desactivarTour(Long id) {
        Tour tour = obtenerTour(id);
        tour.setActivo(false);
        tourRepository.update(tour);
    }
}
