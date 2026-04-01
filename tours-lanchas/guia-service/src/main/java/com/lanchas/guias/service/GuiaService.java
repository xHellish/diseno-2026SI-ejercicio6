package com.lanchas.guias.service;

import com.lanchas.guias.dto.GuiaRequest;
import com.lanchas.guias.model.Guia;
import com.lanchas.guias.repository.GuiaRepository;
import jakarta.inject.Singleton;
import java.util.List;

@Singleton
public class GuiaService {

    private final GuiaRepository guiaRepository;

    public GuiaService(GuiaRepository guiaRepository) {
        this.guiaRepository = guiaRepository;
    }

    public List<Guia> listarGuiasActivos() {
        return guiaRepository.findByActivoTrue();
    }

    public Guia obtenerGuia(Long id) {
        return guiaRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Guia no encontrado con ID: " + id));
    }

    public Guia crearGuia(GuiaRequest request) {
        if (request.getNombre() == null || request.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre del guia es requerido.");
        }
        if (request.getTelefono() == null || request.getTelefono().isBlank()) {
            throw new IllegalArgumentException("El telefono del guia es requerido.");
        }
        if (request.getNombreLancha() == null || request.getNombreLancha().isBlank()) {
            throw new IllegalArgumentException("El nombre de la lancha es requerido.");
        }
        if (request.getCapacidadLancha() == null || request.getCapacidadLancha() <= 0) {
            throw new IllegalArgumentException("La capacidad de la lancha debe ser mayor a 0.");
        }

        Guia guia = new Guia();
        guia.setNombre(request.getNombre());
        guia.setTelefono(request.getTelefono());
        guia.setComunidad(request.getComunidad());
        guia.setExperiencia(request.getExperiencia());
        guia.setNombreLancha(request.getNombreLancha());
        guia.setCapacidadLancha(request.getCapacidadLancha());
        return guiaRepository.save(guia);
    }

    public Guia actualizarGuia(Long id, GuiaRequest request) {
        Guia guia = obtenerGuia(id);
        guia.setNombre(request.getNombre());
        guia.setTelefono(request.getTelefono());
        guia.setComunidad(request.getComunidad());
        guia.setExperiencia(request.getExperiencia());
        guia.setNombreLancha(request.getNombreLancha());
        guia.setCapacidadLancha(request.getCapacidadLancha());
        return guiaRepository.update(guia);
    }
}
