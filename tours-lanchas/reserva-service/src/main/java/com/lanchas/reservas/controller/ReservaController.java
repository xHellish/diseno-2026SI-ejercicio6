package com.lanchas.reservas.controller;

import com.lanchas.reservas.dto.ReservaRequest;
import com.lanchas.reservas.model.Reserva;
import com.lanchas.reservas.service.ReservaService;
import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.*;
import jakarta.inject.Inject;
import java.util.List;

@Controller("/reservas")
public class ReservaController {

    @Inject
    private ReservaService reservaService;

    @Get
    public List<Reserva> listar() {
        return reservaService.listarReservas();
    }

    @Get("/{id}")
    public Reserva obtener(Long id) {
        return reservaService.obtenerReserva(id);
    }

    @Post
    public HttpResponse<Reserva> crear(@Body ReservaRequest request) {
        Reserva reserva = reservaService.crearReserva(request);
        return HttpResponse.created(reserva);
    }

    @Put("/{id}/confirmar")
    public Reserva confirmar(Long id) {
        return reservaService.confirmarReserva(id);
    }

    @Put("/{id}/cancelar")
    public Reserva cancelar(Long id) {
        return reservaService.cancelarReserva(id);
    }

    @Get("/tour/{tourId}")
    public List<Reserva> listarPorTour(Long tourId) {
        return reservaService.listarReservasPorTour(tourId);
    }
}
