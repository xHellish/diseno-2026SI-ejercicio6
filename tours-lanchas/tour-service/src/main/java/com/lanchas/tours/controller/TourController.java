package com.lanchas.tours.controller;

import com.lanchas.tours.dto.TourRequest;
import com.lanchas.tours.model.Tour;
import com.lanchas.tours.service.TourService;
import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.*;
import jakarta.inject.Inject;
import java.util.List;

@Controller("/tours")
public class TourController {

    @Inject
    private TourService tourService;

    @Get
    public List<Tour> listar() {
        return tourService.listarToursActivos();
    }

    @Get("/{id}")
    public Tour obtener(Long id) {
        return tourService.obtenerTour(id);
    }

    @Post
    public HttpResponse<Tour> crear(@Body TourRequest request) {
        Tour tour = tourService.crearTour(request);
        return HttpResponse.created(tour);
    }

    @Put("/{id}")
    public Tour actualizar(Long id, @Body TourRequest request) {
        return tourService.actualizarTour(id, request);
    }

    @Delete("/{id}")
    public HttpResponse<?> eliminar(Long id) {
        tourService.desactivarTour(id);
        return HttpResponse.noContent();
    }
}
