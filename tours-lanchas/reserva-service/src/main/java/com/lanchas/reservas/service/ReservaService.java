package com.lanchas.reservas.service;

import com.lanchas.reservas.dto.ReservaRequest;
import com.lanchas.reservas.model.Reserva;
import com.lanchas.reservas.repository.ReservaRepository;
import jakarta.inject.Singleton;
import java.util.List;

@Singleton
public class ReservaService {

    private final ReservaRepository reservaRepository;

    public ReservaService(ReservaRepository reservaRepository) {
        this.reservaRepository = reservaRepository;
    }

    public List<Reserva> listarReservas() {
        return reservaRepository.findAll();
    }

    public Reserva obtenerReserva(Long id) {
        return reservaRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Reserva no encontrada con ID: " + id));
    }

    public List<Reserva> listarReservasPorTour(Long tourId) {
        return reservaRepository.findByTourId(tourId);
    }

    public Reserva crearReserva(ReservaRequest request) {
        if (request.getNombreCliente() == null || request.getNombreCliente().isBlank()) {
            throw new IllegalArgumentException("El nombre del cliente es requerido.");
        }
        if (request.getEmailCliente() == null || request.getEmailCliente().isBlank()) {
            throw new IllegalArgumentException("El email del cliente es requerido.");
        }
        if (request.getCantidadPersonas() == null || request.getCantidadPersonas() <= 0) {
            throw new IllegalArgumentException("La cantidad de personas debe ser mayor a 0.");
        }
        if (request.getFechaTour() == null) {
            throw new IllegalArgumentException("La fecha del tour es requerida.");
        }

        Reserva reserva = new Reserva();
        reserva.setTourId(request.getTourId());
        reserva.setNombreCliente(request.getNombreCliente());
        reserva.setEmailCliente(request.getEmailCliente());
        reserva.setCantidadPersonas(request.getCantidadPersonas());
        reserva.setFechaTour(request.getFechaTour());
        return reservaRepository.save(reserva);
    }

    public Reserva confirmarReserva(Long id) {
        Reserva reserva = obtenerReserva(id);
        if (!"PENDIENTE".equals(reserva.getEstado())) {
            throw new IllegalArgumentException("Solo se pueden confirmar reservas en estado PENDIENTE.");
        }
        reserva.setEstado("CONFIRMADA");
        return reservaRepository.update(reserva);
    }

    public Reserva cancelarReserva(Long id) {
        Reserva reserva = obtenerReserva(id);
        if ("CANCELADA".equals(reserva.getEstado())) {
            throw new IllegalArgumentException("La reserva ya esta cancelada.");
        }
        reserva.setEstado("CANCELADA");
        return reservaRepository.update(reserva);
    }
}
